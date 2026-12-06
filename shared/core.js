/* LangMaster core: tiện ích, lưu trữ, adaptive, SRS, giọng nói */
(function () {
  'use strict';
  const LM = (window.LM = {
    cfg: null,
    data: { grammar: [], cards: [], listening: [], reading: [], writing: [], speaking: [], shadow: [], placement: [] },
    views: {}, actions: {},
  });
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  LM.$ = $; LM.$$ = $$;
  LM.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  LM.dstr = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  LM.today = () => LM.dstr(new Date());
  LM.addDays = (str, n) => { const d = new Date(str + 'T00:00:00'); d.setDate(d.getDate() + n); return LM.dstr(d); };
  LM.dayDiff = (a, b) => Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5);
  LM.rng = (seed) => { seed = String(seed); let h = 1779033703 ^ seed.length; for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } let a = h >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  LM.withSeed = (seed, fn) => { const old = Math.random; Math.random = LM.rng(seed); try { return fn(); } finally { Math.random = old; } };
  LM.shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  LM.pick = (a, n) => LM.shuffle(a).slice(0, n);
  LM.hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 'h' + (h >>> 0).toString(36); };
  LM.fmtTime = (sec) => { sec = Math.max(0, Math.round(sec)); return pad(Math.floor(sec / 60)) + ':' + pad(sec % 60); };
  LM.pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  LM.toast = (msg, ms = 2400) => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), ms); };

  /* ---------- Q helpers ---------- */
  LM.Q = {
    mcq: (q, opts, a, why, extra) => Object.assign({ type: 'mcq', q, opts, a, why }, extra),
    fill: (q, a, why) => ({ type: 'fill', q, a: Array.isArray(a) ? a : [a], why }),
    ord: (words, a, why, q) => ({ type: 'ord', q: q || 'Sắp xếp các từ thành câu đúng', words, a, why }),
    err: (parts, wrong, fix, why) => ({ type: 'mcq', kind: 'err', fix: 1, _e: { parts, w: wrong }, q: 'Tìm phần <b>SAI</b> trong câu: ' + parts.map((p, i) => '<b>[' + 'ABCD'[i] + ']</b> ' + p).join(' '), opts: parts.map((p, i) => '[' + 'ABCD'[i] + '] ' + p), a: wrong, why: '✏️ Sửa: <b>' + fix + '</b>' + (why ? '<br>' + why : '') }),
    tr: (vi, opts, a, why) => ({ type: 'mcq', kind: 'tr', q: 'Chọn câu đúng với nghĩa: <i>' + vi + '</i>', opts, a, why }),
    tfng: (q, a, why) => ({ type: 'mcq', q, opts: ['True', 'False', 'Not Given'], a, why, fix: 1 }),
  };
  const normAns = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?。、,]+$/g, '').replace(/\s+/g, ' ').trim();
  LM.checkAnswer = (item, val) => {
    if (item.type === 'mcq') return Number(val) === item.a;
    if (item.type === 'fill') return val != null && item.a.some((x) => normAns(x) === normAns(val));
    if (item.type === 'ord') return normAns(val) === normAns(item.a) || (LM.bank && LM.bank.andAlts ? [item.a].concat(item.alts || []).some((s) => LM.bank.andAlts(s).some((x) => normAns(x) === normAns(val))) : false) || (item.alts || []).some((x) => normAns(x) === normAns(val)) || (LM.bank && LM.bank.swapAlt && ((al) => al && normAns(al) === normAns(val))(LM.bank.swapAlt(String(item.a).replace(/[.!?]+$/, ''))));
    return false;
  };
  LM.answerText = (item) => (item.type === 'mcq' ? item.opts[item.a] : item.type === 'fill' ? item.a[0] : item.a);

  /* ---------- Store ---------- */
  const Store = (LM.Store = {
    s: null, key: '', id: '', serverOk: false, _t: null,
    fresh() {
      return {
        v: 1, created: Date.now(), updated: 0, startDate: LM.today(), startLevel: 1, placed: false,
        lv: {}, adapt: {}, levelLog: [], attempts: [], done: {}, srs: {}, newSeen: {}, mistakes: {},
        writing: [], speaking: [], mocks: [], daily: {}, settings: { rate: 0.9, newPerDay: 10, theme: 'light' },
      };
    },
    async init(id) {
      this.id = id; this.key = 'lm.' + id + '.v1';
      let local = null, remote = null;
      try { local = JSON.parse(localStorage.getItem(this.key) || 'null'); } catch (e) {}
      try {
        const r = await fetch('/api/state/' + id, { cache: 'no-store' });
        if (r.status < 500 && r.status !== 404 && r.url.indexOf('/api/state/') > -1) { this.serverOk = true; if (r.status === 200) remote = await r.json(); }
      } catch (e) {}
      let s = local;
      if (remote && (!local || (remote.updated || 0) > (local.updated || 0))) s = remote;
      this.s = Object.assign(this.fresh(), s || {});
      this.s.settings = Object.assign(this.fresh().settings, this.s.settings || {});
      if (!s) this.save(true);
    },
    save(now) {
      this.s.updated = Date.now();
      try { localStorage.setItem(this.key, JSON.stringify(this.s)); } catch (e) {}
      clearTimeout(this._t);
      const push = () => { if (!this.serverOk) return; fetch('/api/state/' + this.id, { method: 'PUT', body: JSON.stringify(this.s) }).catch(() => {}); };
      if (now) push(); else this._t = setTimeout(push, 700);
    },
    exportJSON() { return JSON.stringify(this.s, null, 1); },
    importJSON(txt) { const o = JSON.parse(txt); if (!o || typeof o !== 'object' || !o.attempts) throw new Error('File không đúng định dạng'); this.s = Object.assign(this.fresh(), o); this.save(true); },
    reset() { this.s = this.fresh(); this.save(true); },
  });
  const S = () => Store.s;
  LM.S = S;

  /* ---------- Daily activity ---------- */
  LM.day = () => { const d = S().daily; const t = LM.today(); return (d[t] = d[t] || { sec: 0, n: 0, sk: {} }); };
  LM.markDay = (skill) => { const d = LM.day(); d.n++; if (skill) d.sk[skill] = (d.sk[skill] || 0) + 1; Store.save(); };
  LM.doneToday = (skill) => !!(S().daily[LM.today()] && S().daily[LM.today()].sk[skill]);
  LM.streak = () => {
    const d = S().daily; let n = 0; let t = LM.today();
    const act = (k) => d[k] && (d[k].n > 0 || d[k].sec >= 120);
    if (!act(t)) t = LM.addDays(t, -1);
    while (act(t)) { n++; t = LM.addDays(t, -1); }
    return n;
  };
  let lastAct = Date.now();
  ['click', 'keydown', 'mousemove', 'touchstart', 'scroll'].forEach((e) => addEventListener(e, () => (lastAct = Date.now()), { passive: true }));
  setInterval(() => { if (!Store.s || document.hidden || Date.now() - lastAct > 90000) return; LM.day().sec += 10; if (Math.random() < 0.3) Store.save(); }, 10000);
  addEventListener('beforeunload', () => { if (Store.s) Store.save(true); });

  /* ---------- Level / adaptive ---------- */
  LM.maxLv = () => LM.cfg.levels.length;
  LM.level = (skill) => S().lv[skill] || S().startLevel || 1;
  LM.avgLevel = () => { const sk = LM.cfg.skills.map((k) => LM.level(k)); return sk.reduce((a, b) => a + b, 0) / sk.length; };
  LM.lvLabel = (l) => (LM.cfg.levels[l - 1] || LM.cfg.levels[0]).short;
  LM.record = ({ skill, ref, title, level, score, total, tags }) => {
    const s = S(); const pct = total ? score / total : 0;
    s.attempts.push({ t: Date.now(), skill, ref, title, level, score, total, tags: tags || {} });
    if (s.attempts.length > 3000) s.attempts.splice(0, 500);
    const dk = (s.done[skill] = s.done[skill] || {});
    const o = dk[ref] || { best: 0, last: 0, n: 0 };
    o.best = Math.max(o.best, pct); o.last = pct; o.n++; dk[ref] = o;
    let msg = null;
    const lv = LM.level(skill); const ad = (s.adapt[skill] = s.adapt[skill] || { good: 0, bad: 0 });
    if (pct >= 0.8 && level >= lv) { ad.good++; ad.bad = 0; } else if (pct < 0.5) { ad.bad++; ad.good = 0; } else { ad.bad = 0; }
    if (ad.good >= 2 && lv < LM.maxLv()) { s.lv[skill] = lv + 1; ad.good = 0; s.levelLog.push({ t: Date.now(), skill, from: lv, to: lv + 1 }); msg = '🎉 Chúc mừng! Kỹ năng "' + LM.cfg.skillNames[skill] + '" lên cấp ' + LM.lvLabel(lv + 1); }
    else if (ad.bad >= 2 && lv > 1) { s.lv[skill] = lv - 1; ad.bad = 0; s.levelLog.push({ t: Date.now(), skill, from: lv, to: lv - 1 }); msg = 'Mình hạ nhẹ "' + LM.cfg.skillNames[skill] + '" xuống ' + LM.lvLabel(lv - 1) + ' để củng cố nền, chưa vội nhé 💪'; }
    else s.lv[skill] = lv;
    LM.markDay(skill); Store.save();
    if (msg) setTimeout(() => LM.toast(msg, 5000), 400);
    return msg;
  };
  LM.addMistake = (item, ok, tag, title) => {
    const m = S().mistakes; const k = LM.hash(item.type + item.q + (item.ctx || '') + (item.words || []).join(''));
    if (ok) { if (m[k]) { m[k].right = (m[k].right || 0) + 1; if (m[k].right >= 2) delete m[k]; } }
    else m[k] = Object.assign(m[k] || { right: 0, wrong: 0 }, { item, tag, title, last: Date.now(), wrong: ((m[k] && m[k].wrong) || 0) + 1, right: 0 });
  };
  // gợi ý bài tiếp theo cho 1 kỹ năng
  LM.recommend = (skill) => {
    const items = (LM.data[skill] || []).filter((x) => !x.mine); if (!items.length) return null;
    const L = LM.level(skill); const done = S().done[skill] || {};
    const ok = (it) => done[it.id] && done[it.id].best >= 0.7;
    const score = (it) => { const lvlGap = it.level - L; let sc = Math.abs(lvlGap) * 10 + (lvlGap > 0 ? 3 : 0); return sc; };
    const pending = items.filter((it) => !ok(it)).sort((a, b) => score(a) - score(b));
    if (pending.length) return pending[0];
    return items.slice().sort((a, b) => ((done[a.id] || {}).last || 0) - ((done[b.id] || {}).last || 0))[0];
  };
  LM.weakTags = (minN = 3) => {
    const t = {};
    S().attempts.slice(-300).forEach((a) => Object.entries(a.tags || {}).forEach(([k, v]) => { t[k] = t[k] || [0, 0]; t[k][0] += v[0]; t[k][1] += v[1]; }));
    return Object.entries(t).filter(([, v]) => v[1] >= minN).map(([k, v]) => ({ tag: k, ok: v[0], n: v[1], pct: v[0] / v[1] })).sort((a, b) => a.pct - b.pct);
  };

  /* ---------- SRS ---------- */
  LM.srs = {
    get: (id) => S().srs[id],
    due: (ids) => ids.filter((id) => S().srs[id] && S().srs[id].due <= LM.today()),
    isNew: (id) => !S().srs[id],
    rate(id, q) {
      const c = S().srs[id] || { ease: 2.5, int: 0, reps: 0, lapses: 0 };
      if (q === 0) { c.reps = 0; c.lapses++; c.int = 0; c.due = LM.today(); c.ease = Math.max(1.3, c.ease - 0.2); }
      else {
        c.reps++;
        if (c.reps === 1) c.int = q === 3 ? 3 : 1;
        else if (c.reps === 2) c.int = q === 1 ? 3 : q === 3 ? 8 : 6;
        else c.int = Math.max(c.int + 1, Math.round(c.int * c.ease * (q === 1 ? 0.8 : q === 3 ? 1.35 : 1)));
        c.ease = Math.min(3, Math.max(1.3, c.ease + (q === 3 ? 0.15 : q === 1 ? -0.15 : 0)));
        c.due = LM.addDays(LM.today(), c.int);
      }
      S().srs[id] = c; Store.save();
    },
  };

  /* ---------- Text diff (shadowing / dictation) ---------- */
  LM.tokens = (s, chars) => {
    s = String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?;:。、！？「」『』（）()"“”…・\-—]/g, ' ');
    return chars ? [...s.replace(/\s+/g, '')] : s.split(/\s+/).filter(Boolean);
  };
  LM.diff = (target, said, chars) => {
    const a = LM.tokens(target, chars), b = LM.tokens(said, chars);
    const n = a.length, m = b.length; const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    let i = 0, j = 0; const out = []; let ok = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { out.push('<span class="dw ok">' + LM.esc(a[i]) + '</span>'); ok++; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push('<span class="dw miss">' + LM.esc(a[i]) + '</span>'); i++; }
      else { out.push('<span class="dw extra">' + LM.esc(b[j]) + '</span>'); j++; }
    }
    while (i < n) out.push('<span class="dw miss">' + LM.esc(a[i++]) + '</span>');
    while (j < m) out.push('<span class="dw extra">' + LM.esc(b[j++]) + '</span>');
    return { score: n ? ok / n : 0, html: out.join(chars ? '' : ' ') };
  };

  /* ---------- TTS ---------- */
  const tts = (LM.tts = {
    voices: [], tok: 0,
    load() { if (!('speechSynthesis' in window)) return; const f = () => (this.voices = speechSynthesis.getVoices()); f(); speechSynthesis.onvoiceschanged = f; },
    list(lang) { const p = lang.split('-')[0].toLowerCase(); return this.voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith(p)); },
    pick(lang, k = 0) {
      const l = this.list(lang); if (!l.length) return null;
      const exact = l.filter((v) => v.lang.toLowerCase().replace('_', '-') === lang.toLowerCase());
      let arr = exact.length ? exact : l;
      const nat = arr.filter((v) => /natural|online|neural/i.test(v.name));
      if (nat.length >= 2) arr = nat;
      return arr[k % arr.length];
    },
    split(text) { return String(text).split(/(?<=[.!?。！？])\s*/).map((x) => x.trim()).filter(Boolean).flatMap((x) => (x.length > 180 ? x.split(/(?<=[,、;])\s*/) : [x])); },
    _say(text, o, tok) {
      return new Promise((res) => {
        const parts = this.split(text); let i = 0;
        const next = () => {
          if (this.tok !== tok || i >= parts.length) return res();
          const u = new SpeechSynthesisUtterance(parts[i++]);
          u.lang = o.lang || LM.cfg.lang;
          const v = this.pick(u.lang, o.voice || 0); if (v) u.voice = v;
          u.rate = o.rate || S().settings.rate || 0.9; u.pitch = o.pitch || 1;
          u.onend = next; u.onerror = next;
          speechSynthesis.speak(u);
        };
        next();
      });
    },
    speak(text, o = {}) {
      if (!('speechSynthesis' in window)) { LM.toast('Trình duyệt không hỗ trợ đọc giọng nói'); return Promise.resolve(); }
      const tok = ++this.tok; speechSynthesis.cancel();
      if (!this.list(o.lang || LM.cfg.lang).length && this.voices.length) LM.toast('⚠️ Máy chưa có giọng đọc cho ngôn ngữ này – hãy cài thêm gói giọng trong Cài đặt Windows (Time & Language → Speech).', 6000);
      return this._say(text, o, tok);
    },
    async dialog(lines, o = {}) {
      if (!('speechSynthesis' in window)) return false;
      const tok = ++this.tok; speechSynthesis.cancel();
      const lang = o.lang || LM.cfg.lang; const spk = [...new Set(lines.map((l) => l[0]))]; const many = this.list(lang).length >= 2;
      for (let i = o.from || 0; i < lines.length; i++) {
        if (this.tok !== tok) return false;
        o.onLine && o.onLine(i);
        const si = spk.indexOf(lines[i][0]);
        await this._say(lines[i][1], { lang, voice: si, pitch: !many && si % 2 ? 1.28 : 1, rate: o.rate }, tok);
        if (this.tok === tok && o.gap) await new Promise((r) => setTimeout(r, o.gap));
      }
      o.onLine && o.onLine(-1);
      return this.tok === tok;
    },
    stop() { this.tok++; try { speechSynthesis.cancel(); } catch (e) {} },
  });
  tts.load();

  /* ---------- Speech recognition ---------- */
  LM.rec = {
    ok: () => !!(window.SpeechRecognition || window.webkitSpeechRecognition),
    start({ lang, onText, onEnd, onError }) {
      const R = window.SpeechRecognition || window.webkitSpeechRecognition;
      const r = new R(); r.lang = lang; r.interimResults = true; r.continuous = true; let fin = '';
      r.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += t + ' '; else interim += t; }
        onText && onText(fin.trim(), interim);
      };
      r.onerror = (e) => onError && onError(e.error);
      r.onend = () => onEnd && onEnd(fin.trim());
      try { r.start(); } catch (e) { onError && onError(String(e)); }
      return { stop() { try { r.stop(); } catch (e) {} } };
    },
  };

  /* ---------- Band / score helpers ---------- */
  LM.bandFromPct = (p) => {
    const pts = [[0, 2], [0.15, 3], [0.3, 4], [0.45, 5], [0.6, 6], [0.75, 7], [0.88, 8], [1, 9]];
    for (let i = 1; i < pts.length; i++) if (p <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return Math.round((y0 + ((p - x0) / (x1 - x0)) * (y1 - y0)) * 2) / 2; }
    return 9;
  };
  LM.skillAcc = (skill, n = 8) => { const a = S().attempts.filter((x) => x.skill === skill).slice(-n); const t = a.reduce((s, x) => s + x.total, 0); return t ? a.reduce((s, x) => s + x.score, 0) / t : null; };
})();
