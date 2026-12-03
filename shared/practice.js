/* LangMaster practice: bộ làm bài (quiz), danh sách bài, ngữ pháp, nghe, đọc */
(function () {
  'use strict';
  const LM = window.LM; const { $, $$, esc } = LM; const S = LM.S;

  /* ================= QUIZ ENGINE ================= */
  const joinStr = (it) => (it.join !== undefined ? it.join : LM.cfg.jp ? '' : ' ');
  LM.quiz = function (root, o) {
    const items = o.items.map((it) => Object.assign({}, it));
    LM.bank.arrange(items, o.noShuffle);
    const st = { i: 0, vals: items.map((it) => (it.type === 'ord' ? [] : null)), checked: items.map(() => false), done: false, left: o.minutes ? o.minutes * 60 : 0 };
    let tmr = null;
    let keyH = null;
    const ctl = { destroy() { clearInterval(tmr); if (keyH) document.removeEventListener('keydown', keyH); }, submit: () => finish() };
    LM.cleanup = ctl.destroy;
    const val = (i) => { const it = items[i]; return it.type === 'ord' ? st.vals[i].map((k) => it.words[k]).join(joinStr(it)) : st.vals[i]; };
    const okOf = (i) => { const v = val(i); if (v == null || v === '' || (items[i].type === 'ord' && !st.vals[i].length)) return false; return LM.checkAnswer(items[i], v); };

    function qBlock(i) {
      const it = items[i]; let body = '';
      if (it.type === 'mcq') body = it._ord.map((k) => '<label class="opt" data-k="' + k + '"><input type="radio" name="q' + i + '" value="' + k + '"' + (st.vals[i] === k ? ' checked' : '') + '><span>' + it.opts[k] + '</span></label>').join('');
      else if (it.type === 'fill') body = '<input class="fillin ' + (LM.cfg.jp ? 'jp-text' : '') + '" data-i="' + i + '" value="' + esc(st.vals[i] || '') + '" placeholder="Nhập đáp án…" autocomplete="off" autocapitalize="off" spellcheck="false">';
      else body = '<div class="ordzone" data-z="' + i + '"></div><div class="row" data-b="' + i + '">' + it._bank.map((k) => '<span class="wchip ' + (st.vals[i].includes(k) ? 'used' : '') + '" data-bank="' + i + ':' + k + '">' + esc(it.words[k]) + '</span>').join('') + '</div>';
      return '<div class="q" data-i="' + i + '">' + (o.noStar ? '' : '<button type="button" class="star' + (LM.stars.has(it) ? ' on' : '') + '" data-star="' + i + '" title="Đánh dấu ⭐ để làm lại (phím S)" aria-label="Đánh dấu câu hỏi">' + (LM.stars.has(it) ? '★' : '☆') + '</button>') + '<div class="qt ' + (LM.cfg.jp ? 'jp-text' : '') + '"><span class="qn">' + (i + 1) + '</span>' + it.q + '</div>' + (it.ctx ? '<div class="callout">' + it.ctx + '</div>' : '') + '<div class="' + (LM.cfg.jp ? 'jp-text' : '') + '">' + body + '</div><div class="slot"></div></div>';
    }
    function drawOrd(i) {
      const box = root.querySelector('[data-z="' + i + '"]'); if (!box) return; const it = items[i];
      box.innerHTML = st.vals[i].map((k, p) => '<span class="wchip" data-zone="' + i + ':' + p + '">' + esc(it.words[k]) + '</span>').join('') || '<span class="muted small">Bấm vào các từ bên dưới để ghép câu</span>';
      $$('[data-bank^="' + i + ':"]', root).forEach((c) => c.classList.toggle('used', st.vals[i].includes(+c.dataset.bank.split(':')[1])));
    }
    function mark(i) {
      const it = items[i]; const q = root.querySelector('.q[data-i="' + i + '"]'); if (!q) return; const ok = okOf(i);
      if (it.type === 'mcq') $$('.opt', q).forEach((l) => { l.classList.add('lock'); const k = +l.dataset.k; if (k === it.a) l.classList.add('right'); else if (k === st.vals[i]) l.classList.add('wrong'); });
      else if (it.type === 'fill') { const f = $('.fillin', q); f.classList.add(ok ? 'right' : 'wrong'); f.disabled = true; }
      else $$('.wchip', q).forEach((c) => (c.style.pointerEvents = 'none'));
      $('.slot', q).innerHTML = '<div class="why ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✅ <b>Chính xác!</b>' : '❌ <b>Đáp án đúng:</b> <span class="' + (LM.cfg.jp ? 'jp-text' : '') + '">' + LM.answerText(it) + '</span>') + (it.why ? '<br>' + it.why : '') + '</div>';
    }
    function timerHTML() { return o.minutes ? '<span class="timer" id="qtm">' + LM.fmtTime(st.left) + '</span>' : ''; }

    function render() {
      if (o.mode === 'all') {
        root.innerHTML = (o.top || '') + '<div class="row between mb"><div class="muted small">' + items.length + ' câu' + (o.minutes ? ' · ' + o.minutes + ' phút' : '') + '</div>' + timerHTML() + '</div><div class="card" id="qbox">' + items.map((_, i) => qBlock(i)).join('') + '</div><div class="row mt"><button class="btn pri" data-act="qz-submit">✔ Nộp bài</button></div><div id="qres"></div>';
        items.forEach((it, i) => it.type === 'ord' && drawOrd(i));
      } else step();
    }
    function step() {
      const i = st.i; const n = items.length;
      root.innerHTML = (o.top || '') + '<div class="card"><div class="row between mb"><span class="chip">Câu ' + (i + 1) + '/' + n + '</span><div class="prog" style="flex:1;min-width:120px"><i style="width:' + (i / n) * 100 + '%"></i></div></div><div id="qbox">' + qBlock(i) + '</div><div class="row mt"><button class="btn pri" data-act="qz-check" id="qbtn">Kiểm tra</button></div></div>';
      if (items[i].type === 'ord') drawOrd(i);
      const f = $('.fillin', root); if (f) f.focus();
    }
    function finish() {
      if (st.done) return; st.done = true; clearInterval(tmr);
      const details = items.map((it, i) => ({ item: it, ok: okOf(i), val: val(i) }));
      const score = details.filter((d) => d.ok).length; const total = items.length; const tags = {};
      details.forEach((d) => { const t = d.item.tag || o.tag || o.ref; tags[t] = tags[t] || [0, 0]; tags[t][1]++; if (d.ok) tags[t][0]++; if (!o.noMistake) LM.addMistake(d.item, d.ok, t, d.item._title || o.title); });
      const res = { score, total, details, tags, pct: total ? score / total : 0, secs: Math.round((Date.now() - st.t0) / 1000) };
      if (!o.noRecord) LM.record({ skill: o.skill, ref: o.ref, title: o.title, level: o.level || LM.level(o.skill), score, total, tags });
      else LM.Store.save();
      let html = '';
      const p = Math.round(res.pct * 100); const col = p >= 80 ? 'var(--ok)' : p >= 50 ? 'var(--warn)' : 'var(--bad)';
      const msg = p >= 90 ? 'Xuất sắc! Bạn nắm rất chắc phần này 🌟' : p >= 80 ? 'Rất tốt! Sắp được nâng cấp rồi 💪' : p >= 60 ? 'Khá ổn. Xem lại các câu sai bên dưới rồi làm lại để chắc hơn.' : p >= 40 ? 'Cần ôn lại bài học trước khi làm tiếp – đừng nản, sai là cách học nhanh nhất!' : 'Phần này còn mới với bạn. Đọc lại bài học thật kỹ và nghe lại ví dụ, rồi thử lần nữa nhé.';
      html += '<div class="card mt" id="qsum"><div class="row" style="gap:24px"><div class="score-ring" style="--p:' + p + ';--c:' + col + '"><b>' + score + '/' + total + '</b></div><div style="flex:1;min-width:220px"><h2>Kết quả: ' + p + '%</h2><p>' + msg + '</p><p class="muted small">Thời gian: ' + LM.fmtTime(res.secs) + (o.noRecord ? '' : ' · Đã lưu vào lịch sử & phân tích') + '</p></div></div>' + (o.footer ? '<div class="row mt">' + o.footer + '</div>' : '') + '</div>';
      if (o.mode === 'all') {
        items.forEach((_, i) => mark(i));
        $('#qres', root).innerHTML = html; $('#qsum', root).scrollIntoView({ behavior: 'smooth', block: 'center' });
        const sb = $('[data-act="qz-submit"]', root); if (sb) sb.disabled = true;
      } else {
        const wrong = details.filter((d) => !d.ok);
        html += wrong.length ? '<div class="card mt"><h3>Các câu cần xem lại (' + wrong.length + ')</h3>' + wrong.map((d) => '<div class="q"><div class="qt ' + (LM.cfg.jp ? 'jp-text' : '') + '">' + d.item.q + '</div><div class="why bad">Đáp án: <b>' + LM.answerText(d.item) + '</b>' + (d.item.why ? '<br>' + d.item.why : '') + '</div></div>').join('') + '</div>' : '';
        root.innerHTML = (o.top || '') + html;
      }
      LM._qres = res;
      o.onDone && o.onDone(res, root);
    }
    // events
    LM._qz = { st, items, check, next, finish };
    function check() {
      const i = st.i; const it = items[i];
      if (it.type === 'fill') { const f = $('.fillin', root); st.vals[i] = f ? f.value : ''; }
      if (st.vals[i] == null || st.vals[i] === '' || (it.type === 'ord' && !st.vals[i].length)) { LM.toast('Hãy chọn/nhập đáp án trước nhé'); return; }
      st.checked[i] = true; mark(i);
      const b = $('#qbtn', root); b.textContent = i === items.length - 1 ? 'Xem kết quả' : 'Câu tiếp →'; b.dataset.act = 'qz-next';
      if (it.tts) LM.tts.speak(it.tts);
    }
    function next() { if (st.i >= items.length - 1) return finish(); st.i++; step(); }
    LM.actions['qz-check'] = check; LM.actions['qz-next'] = next; LM.actions['qz-submit'] = () => finish();
    root.onchange = (e) => { const t = e.target; if (t.type === 'radio') { const i = +t.name.slice(1); st.vals[i] = +t.value; $$('.opt', t.closest('.q')).forEach((l) => l.classList.toggle('sel', +l.dataset.k === +t.value)); } };
    root.oninput = (e) => { const t = e.target; if (t.classList.contains('fillin')) st.vals[+t.dataset.i] = t.value; };
    if (o.mode !== 'all') {
      keyH = (e) => {
        if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; if (document.querySelector('.modal-bg')) return;
        const tag = (e.target.tagName || '').toLowerCase(); if (tag === 'button' || tag === 'a' || tag === 'textarea' || (tag === 'input' && !e.target.classList.contains('fillin'))) return;
        if (!root.isConnected) return;
        if ((e.key === 's' || e.key === 'S') && tag !== 'input') { const sb = root.querySelector('.q[data-i="' + st.i + '"] .star'); if (sb) sb.click(); return; }
        if (e.key === 'Enter') { const b = $('#qbtn', root); if (b) { e.preventDefault(); b.click(); } }
        else if (/^[1-9]$/.test(e.key) && tag !== 'input') { const it = items[st.i]; if (it && it.type === 'mcq' && !st.checked[st.i]) { const k = it._ord[+e.key - 1]; if (k != null) { const r = root.querySelector('input[name="q' + st.i + '"][value="' + k + '"]'); if (r) { r.click(); } } } }
      };
      document.addEventListener('keydown', keyH);
    }
    root.onclick = (e) => {
      const sb = e.target.closest('[data-star]'); if (sb) { const on = LM.stars.toggle(items[+sb.dataset.star], { skill: o.skill, ref: o.ref, title: o.title, href: o.starHref }); sb.classList.toggle('on', on); sb.textContent = on ? '★' : '☆'; return; }
      const b = e.target.closest('[data-bank]'); const z = e.target.closest('[data-zone]');
      if (b && !st.done) { const [i, k] = b.dataset.bank.split(':').map(Number); if (st.checked[i]) return; st.vals[i].push(k); drawOrd(i); }
      if (z && !st.done) { const [i, p] = z.dataset.zone.split(':').map(Number); if (st.checked[i]) return; st.vals[i].splice(p, 1); drawOrd(i); }
    };
    if (o.minutes) tmr = setInterval(() => { st.left--; const el = $('#qtm'); if (el) { el.textContent = LM.fmtTime(st.left); el.classList.toggle('low', st.left < 60); } if (st.left <= 0) finish(); }, 1000);
    st.t0 = Date.now(); render();
    return ctl;
  };

  /* ================= LIST VIEW ================= */
  LM._flt = LM._flt || {};
  LM.listView = (root, o) => {
    const { skill, items } = o; const done = S().done[skill] || {}; const rec = LM.recommend(skill); const L = LM.level(skill);
    const f = LM._flt[skill] || 0; const lvls = LM.cfg.levels;
    const tabs = '<div class="tabs"><button class="' + (!f ? 'on' : '') + '" data-act="flt" data-s="' + skill + '" data-l="0">Tất cả</button>' + lvls.map((l, i) => '<button class="' + (f === i + 1 ? 'on' : '') + '" data-act="flt" data-s="' + skill + '" data-l="' + (i + 1) + '">' + l.short + (L === i + 1 ? ' ⭐' : '') + '</button>').join('') + '</div>';
    let body = '';
    lvls.forEach((l, i) => {
      const li = items.filter((x) => x.level === i + 1); if (!li.length || (f && f !== i + 1)) return;
      body += '<h3 class="mt2">Cấp ' + l.short + ' <span class="muted small" style="font-weight:500">— ' + l.name + '</span></h3><div class="grid g2" style="gap:10px">' + li.map((it, k) => {
        const d = done[it.id]; const isRec = rec && rec.id === it.id;
        return '<a class="item ' + (d && d.best >= 0.7 ? 'done' : '') + (isRec ? ' rec' : '') + '" href="#/' + (o.route || skill) + '/' + it.id + '"><div class="num">' + (d && d.best >= 0.7 ? '✓' : k + 1) + '</div><div style="flex:1;min-width:0"><div class="t">' + esc(it.title) + '</div><div class="s">' + (o.sub ? o.sub(it) : '') + (d ? ' · tốt nhất ' + Math.round(d.best * 100) + '%' : '') + '</div></div>' + (isRec ? '<span class="chip">Gợi ý cho bạn</span>' : '') + '</a>';
      }).join('') + '</div>';
    });
    root.innerHTML = '<h1>' + o.title + '</h1><p class="muted">' + o.intro + '</p><div class="callout"><b>Cấp hiện tại của bạn:</b> ' + LM.lvLabel(L) + ' – ' + esc(lvls[L - 1].name) + '. Bài ⭐ gợi ý sẽ khó dần khi bạn làm tốt.</div>' + (o.extra || '') + tabs + body;
  };
  LM.actions.flt = (el) => { LM._flt[el.dataset.s] = +el.dataset.l; LM.route(); };
  const nextLink = (skill, curId) => { const items = LM.data[skill]; const r = LM.recommend(skill); const to = r && r.id !== curId ? r : items[(items.findIndex((x) => x.id === curId) + 1) % items.length]; return to ? '<a class="btn pri" href="#/' + (skill === 'vocab' ? 'cards' : skill) + '/' + to.id + '">Bài tiếp theo: ' + esc(to.title) + ' →</a>' : ''; };
  LM.nextLink = nextLink;
  const tagged = (qs, id, title) => qs.map((q) => Object.assign({ tag: id, _title: title }, q));

  /* ================= GRAMMAR ================= */
  const allQ = (g) => (g.quiz || []).concat(g.more || [], g.gen || []);
  const qKey = (q) => q.type + '|' + q.q + '|' + (q.ctx || '') + '|' + (q.words || []).join('');
  // Dựng "Đề số n" (20 câu) từ ngân hàng câu hỏi: cố định theo seed, các đề khác nhau tối đa
  // ---- Lập kế hoạch 10 đề: đa dạng dạng câu, hạn chế lặp một khuôn, ưu tiên câu CHƯA gặp ----
  const qHash = (q) => LM.hash(qKey(q));
  const normWhy = (q) => String(q.why || '').replace(/<[^>]+>/g, '').replace(/\d+/g, '#').slice(0, 48);
  const kindOf = (q) => q.kind || (q.type === 'mcq' ? 'mcq' : q.type === 'fill' ? 'fill' : 'ord');
  LM.examVersion = (key) => ((S().examVer || {})[key]) || 0;
  LM.newExamVersion = (key) => { const s = S(); s.examVer = s.examVer || {}; s.examVer[key] = (s.examVer[key] || 0) + 1; LM.Store.save(); };
  LM.markSeen = (items) => { const s = S(); s.qSeen = s.qSeen || {}; items.forEach((it) => { const h = qHash(it); s.qSeen[h] = (s.qSeen[h] || 0) + 1; }); LM.Store.save(); };
  LM.freshRatio = (pool) => { const sn = S().qSeen || {}; return pool.filter((q) => !sn[qHash(q)]).length / Math.max(1, pool.length); };
  LM.examPlan = (pool, key) => {
    const s = S(); s.examPlan = s.examPlan || {}; s.qSeen = s.qSeen || {}; const pk = key + '@' + LM.examVersion(key) + '#' + pool.length;
    if (s.examPlan[pk]) return s.examPlan[pk];
    const used = {}; const plan = [];
    LM.withSeed(pk, () => {
      const items = pool.map((q) => ({ h: qHash(q), kind: kindOf(q), sig: q.gen ? q.type + '|' + normWhy(q) : null, g: q.gen ? 0.7 : 0, r: Math.random() }));
      const kinds = [...new Set(items.map((i) => i.kind))];
      const cnt = {}; items.forEach((i) => (cnt[i.kind] = (cnt[i.kind] || 0) + 1));
      const sq = kinds.reduce((a, k) => a + Math.sqrt(cnt[k]), 0); const quota = {}; kinds.forEach((k) => (quota[k] = Math.min(Math.max(1, Math.round((20 * Math.sqrt(cnt[k])) / sq)), Math.floor(cnt[k] / 7))));
      for (let n = 0; n < 10; n++) {
        const chosen = [], taken = new Set(), sig = {}, kc = {};
        const score = (it) => (s.qSeen[it.h] || 0) * 3 + (used[it.h] || 0) * 3 + (it.sig ? (sig[it.sig] || 0) * 1.2 : 0) + it.g + it.r * 2 + Math.random() * 0.8;
        let guard = 0;
        while (chosen.length < 20 && guard++ < 500) {
          const open = kinds.filter((k) => (kc[k] || 0) < quota[k]); const kord = (open.length ? open : kinds).slice().sort((a, b) => (kc[a] || 0) / quota[a] - (kc[b] || 0) / quota[b] || Math.random() - 0.5);
          let pick = null;
          for (const k of kord) { const c = items.filter((i) => i.kind === k && !taken.has(i.h) && (!i.sig || (sig[i.sig] || 0) < 3)).sort((a, b) => score(a) - score(b)); if (c.length) { pick = c[0]; break; } }
          if (!pick) { const c = items.filter((i) => !taken.has(i.h)).sort((a, b) => score(a) - score(b)); pick = c[0]; if (!pick) break; }
          chosen.push(pick.h); taken.add(pick.h); if (pick.sig) sig[pick.sig] = (sig[pick.sig] || 0) + 1; kc[pick.kind] = (kc[pick.kind] || 0) + 1; used[pick.h] = (used[pick.h] || 0) + 1;
        }
        plan.push(chosen);
      }
    });
    s.examPlan[pk] = plan; LM.Store.save(); return plan;
  };
  LM.examItems = (pool, key, n, size = 20) => {
    const plan = LM.examPlan(pool, key); const map = {}; pool.forEach((q) => (map[qHash(q)] = q));
    let out = (plan[n - 1] || []).map((h) => map[h]).filter(Boolean);
    if (out.length < size) { const have = new Set(out.map(qHash)); out = out.concat(LM.shuffle(pool.filter((q) => !have.has(qHash(q)))).slice(0, size - out.length)); }
    return LM.shuffle(out.slice(0, size));
  };
  const EXAMS = 10;
  const KIND = (q) => q.kind || (q.type === 'mcq' ? 'mcq' : q.type === 'fill' ? 'fill' : 'ord');
  const KIND_LABEL = { mcq: '🔘 Trắc nghiệm', fill: '✏️ Điền từ', ord: '🧩 Sắp xếp câu', err: '🔍 Tìm lỗi sai', tr: '🌐 Chọn câu đúng nghĩa', sent: '🧾 Chọn câu đúng' };
  function grammarPractice(root, mode) {
    const L = LM.level('grammar'); const lessons = LM.data.grammar.filter((g) => g.level <= L + 1);
    let pool = []; lessons.forEach((g) => allQ(g).forEach((q) => pool.push(Object.assign({ tag: g.id, _title: g.title }, q))));
    let title = '🎲 Luyện tổng hợp', note = 'Trộn câu hỏi từ các bài ngữ pháp ở cấp của bạn (và cấp kế tiếp).';
    if (mode === 'weak') {
      const w = LM.weakTags(2).filter((x) => x.pct < 0.8).slice(0, 4).map((x) => x.tag); title = '🎯 Luyện điểm yếu';
      if (w.length) { const sub = pool.filter((q) => w.includes(q.tag)); if (sub.length >= 5) pool = sub; note = 'Tập trung vào các bài bạn hay sai: ' + w.map((t) => esc((LM.data.grammar.find((g) => g.id === t) || {}).title || t)).join(', ') + '.'; } else note = 'Chưa có điểm yếu rõ ràng – mình trộn ngẫu nhiên.';
    } else if (KIND_LABEL[mode]) { pool = pool.filter((q) => KIND(q) === mode); title = KIND_LABEL[mode]; note = 'Chỉ gồm dạng bài này, lấy từ mọi bài bạn đã mở khoá.'; }
    const items = LM.bank.sample(pool, 20).map((q) => Object.assign({}, q));
    if (!items.length) { root.innerHTML = '<a href="#/grammar">← Danh sách</a><div class="card center mt"><h3>Chưa có câu hỏi dạng này</h3></div>'; return; }
    root.innerHTML = '<a href="#/grammar">← Danh sách</a><h1 class="mt">' + title + '</h1><p class="muted">' + note + ' (' + items.length + ' câu)</p><div id="qz"></div>';
    LM.quiz($('#qz'), { items, mode: 'step', skill: 'grammar', ref: 'practice-' + mode, title: 'Ngữ pháp: ' + title.replace(/^\S+\s/, ''), level: L, footer: '<a class="btn pri" href="#/grammar/practice/' + mode + '" onclick="setTimeout(LM.route,0)">↻ Bộ câu mới</a><a class="btn" href="#/grammar">Danh sách bài</a>' });
  }
  LM.views.grammar = (p, root) => {
    if (!p[0]) {
      const total = LM.data.grammar.reduce((a, g) => a + LM.bank.prep(allQ(g)).length, 0);
      const btn = (m, t) => '<a class="btn sm" href="#/grammar/practice/' + m + '">' + t + '</a>';
      return LM.listView(root, { skill: 'grammar', items: LM.data.grammar, title: '📘 Ngữ pháp', intro: 'Mỗi bài có giải thích bằng tiếng Việt, ví dụ có phát âm và nhiều bộ bài tập (tổng cộng ' + total + ' câu). Câu sai tự vào Sổ lỗi sai để luyện lại.', sub: (it) => (it.sub || '') + ' · ' + LM.bank.prep(allQ(it)).length + ' câu',
        extra: '<div class="card mb"><h3>🏋️ Luyện tập tổng hợp</h3><p class="muted small">Trộn câu từ nhiều bài, mỗi lần 20 câu mới. Chọn dạng bạn muốn rèn:</p><div class="row">' + btn('mix', '🎲 Tổng hợp') + btn('weak', '🎯 Điểm yếu') + Object.keys(KIND_LABEL).map((k) => btn(k, KIND_LABEL[k])).join('') + '</div></div>' });
    }
    if (p[0] === 'practice') return grammarPractice(root, p[1] || 'mix');
    const g = LM.data.grammar.find((x) => x.id === p[0]); if (!g) { root.innerHTML = '<div class="card">Không có bài này</div>'; return; }
    if (p[1] === 'test') {
      const n = Math.min(EXAMS, Math.max(1, +p[2] || 1)); const pool = allQ(g); const ex = LM.bank.exam(pool, g.id, n); const items = ex.items;
      const tabs = Array.from({ length: EXAMS }, (_, i) => '<button class="' + (i + 1 === n ? 'on' : '') + '" data-act="go" data-h="#/grammar/' + g.id + '/test/' + (i + 1) + '">Đề ' + (i + 1) + '</button>').join('');
      root.innerHTML = '<a href="#/grammar/' + g.id + '">← Quay lại bài học</a><h1 class="mt">' + esc(g.title) + ' · Đề ' + n + '/' + EXAMS + '</h1><div class="tabs">' + tabs + '</div><p class="muted small">' + items.length + ' câu · mọi câu trong 10 đề đều khác nhau · ngân hàng ' + ex.pool + ' câu (' + LM.bank.freshCount(pool) + '% chưa gặp) · phím <b>Enter</b> = kiểm tra / câu tiếp, <b>1–4</b> chọn đáp án.</p><div class="row mb"><button class="btn sm" data-act="new-exams" data-id="' + g.id + '">🔄 Làm mới bộ đề (ưu tiên câu chưa gặp)</button></div><div id="qz"></div>';
      LM.actions['new-exams'] = (el) => { LM.newExamVersion(el.dataset.id); LM.toast('Đã tạo bộ 10 đề mới'); LM.go('#/grammar/' + el.dataset.id + '/test/1'); setTimeout(LM.route, 0); };
      LM.actions.go = (el) => { LM.go(el.dataset.h); };
      LM.quiz($('#qz'), { items: tagged(items, g.id, g.title), mode: 'step', skill: 'grammar', ref: g.id + '#d' + n, title: g.title + ' (Đề ' + n + ')', level: g.level, tag: g.id,
        onDone(res) { LM.markSeen(res.details.map((d) => d.item)); const dn = S().done.grammar = S().done.grammar || {}; const o2 = dn[g.id] || { best: 0, last: 0, n: 0 }; o2.best = Math.max(o2.best, res.pct); o2.last = res.pct; o2.n++; dn[g.id] = o2; LM.Store.save(); },
        footer: (n < EXAMS ? '<a class="btn pri" href="#/grammar/' + g.id + '/test/' + (n + 1) + '">Đề ' + (n + 1) + ' →</a>' : '') + '<a class="btn" href="#/grammar/' + g.id + '/test/' + n + '" onclick="setTimeout(LM.route,0)">↻ Làm lại đề này</a><a class="btn" href="#/grammar/' + g.id + '">📖 Đọc lại bài</a>' + nextLink('grammar', g.id) });
      return;
    }
    if (p[1] === 'quiz') {
      const set = p[2] || 'a'; const base = '#/grammar/' + g.id + '/quiz/';
      let items, label;
      if (set === 'b' && g.more && g.more.length) { items = g.more; label = 'Bộ B'; } else if (set === 'mix') { items = LM.pick(allQ(g), Math.min(15, allQ(g).length)); label = 'Trộn'; } else { items = g.quiz; label = 'Bộ A'; }
      root.innerHTML = '<a href="#/grammar/' + g.id + '">← Quay lại bài học</a><h1 class="mt">' + esc(g.title) + ' · ' + label + '</h1><div class="tabs"><button class="' + (label === 'Bộ A' ? 'on' : '') + '" data-act="go" data-h="' + base + 'a">Bộ A (' + g.quiz.length + ')</button>' + (g.more && g.more.length ? '<button class="' + (label === 'Bộ B' ? 'on' : '') + '" data-act="go" data-h="' + base + 'b">Bộ B (' + g.more.length + ')</button><button class="' + (label === 'Trộn' ? 'on' : '') + '" data-act="go" data-h="' + base + 'mix">🎲 Trộn</button>' : '') + '</div><div id="qz"></div>';
      LM.actions.go = (el) => { LM.go(el.dataset.h); };
      LM.quiz($('#qz'), { items: tagged(items, g.id, g.title), mode: 'step', skill: 'grammar', ref: g.id, title: g.title + ' (' + label + ')', level: g.level, tag: g.id, footer: '<a class="btn" href="' + base + set + '" onclick="setTimeout(LM.route,0)">↻ Làm lại</a><a class="btn" href="#/grammar/' + g.id + '">📖 Đọc lại bài</a>' + nextLink('grammar', g.id) });
      return;
    }
    const d = (S().done.grammar || {})[g.id]; const nb = g.more ? g.more.length : 0;
    root.innerHTML = '<a href="#/grammar">← Danh sách</a><div class="row between mt"><h1>' + esc(g.title) + '</h1><div class="row">' + LM.lvBadge(g.level) + (d ? '<span class="chip ok">tốt nhất ' + Math.round(d.best * 100) + '%</span>' : '') + '</div></div><div class="card lesson">' + g.html + (g.ex && g.ex.length ? '<h3>🔊 Ví dụ (bấm loa để nghe)</h3>' + g.ex.map((e) => '<div class="ex"><div class="' + (LM.cfg.jp ? 'en jp-text' : 'en') + '">' + LM.spk(e[0]) + e[0] + '</div>' + (e[2] ? '<div class="small muted jp-text">' + e[2] + '</div>' : '') + '<div class="vi">' + e[1] + '</div></div>').join('') : '') + '</div><div class="card mt"><h3>📝 10 đề luyện tập (mỗi đề 20 câu)</h3><p class="muted small">Ngân hàng ' + LM.bank.prep(allQ(g)).length + ' câu khác nhau cho bài này; 10 đề không có câu nào trùng nhau. Mỗi đề cố định, làm lần lượt Đề 1 → 10 để nhớ chắc. Phím Enter = kiểm tra / câu tiếp.</p><div class="row">' + Array.from({ length: EXAMS }, (_, i) => { const dd = (S().done.grammar || {})[g.id + '#d' + (i + 1)]; return '<a class="btn ' + (dd ? 'ok' : 'pri') + '" href="#/grammar/' + g.id + '/test/' + (i + 1) + '">Đề ' + (i + 1) + (dd ? ' · ' + Math.round(dd.best * 100) + '%' : '') + '</a>'; }).join('') + '</div></div>';
  };

  /* ================= LISTENING ================= */
  LM.views.listening = (p, root) => {
    if (!p[0]) return LM.listView(root, { skill: 'listening', items: LM.data.listening, title: '🎧 Luyện nghe', intro: 'Nghe bằng giọng đọc của trình duyệt (2 giọng cho hội thoại). Làm câu hỏi trước, đọc transcript sau. Có thêm chế độ chép chính tả – cách nhanh nhất để "mở tai".', sub: (it) => esc(it.topic) + ' · ' + it.script.length + ' lượt nói' });
    const it = LM.data.listening.find((x) => x.id === p[0]); if (!it) return;
    LM.listeningPlayer(root, it, { mode: p[1] || 'quiz' });
  };
  LM.listeningPlayer = (root, it, o = {}) => {
    const mode = o.mode || 'quiz'; const L = { plays: 0, rate: o.rate || 0.9, playing: false };
    const head = '<a href="#/listening">← Danh sách</a><div class="row between mt"><h1>' + esc(it.title) + '</h1>' + LM.lvBadge(it.level) + '</div><div class="tabs"><button class="' + (mode === 'quiz' ? 'on' : '') + '" data-act="go" data-h="#/listening/' + it.id + '">📝 Làm bài</button><button class="' + (mode === 'dict' ? 'on' : '') + '" data-act="go" data-h="#/listening/' + it.id + '/dict">✍️ Chép chính tả</button></div>';
    LM.actions.go = (el) => LM.go(el.dataset.h);
    if (mode === 'dict') return dictation(root, it, head);
    const panel = '<div class="card mb"><div class="row between"><div><b>' + esc(it.topic) + '</b><div class="muted small">' + (o.hint || 'Bấm phát, nghe và trả lời. Transcript sẽ hiện sau khi nộp bài.') + '</div></div><div class="row"><select id="lrate"><option value="0.7">Chậm</option><option value="0.9" selected>Vừa</option><option value="1.05">Nhanh</option></select><button class="btn pri" data-act="lis-play" id="lplay">▶ Phát</button><button class="btn" data-act="lis-stop">⏹</button><span class="chip gray" id="lcnt">đã nghe 0 lần</span></div></div></div>';
    root.innerHTML = (o.noHead ? '' : head) + '<div id="qz"></div>';
    LM.actions['lis-play'] = () => {
      if (o.maxPlays && L.plays >= o.maxPlays) { LM.toast('Đề thi chỉ cho nghe ' + o.maxPlays + ' lần'); return; }
      L.plays++; $('#lcnt').textContent = 'đã nghe ' + L.plays + ' lần'; L.rate = +($('#lrate').value);
      LM.tts.dialog(it.script, { rate: L.rate, gap: 250, lang: LM.cfg.lang, onLine: (i) => $$('.line').forEach((e, k) => e.classList.toggle('now', k === i)) });
    };
    LM.actions['lis-stop'] = () => LM.tts.stop();
    const items = tagged(it.qs, it.id, it.title);
    LM.quiz($('#qz'), { items, mode: 'all', top: panel, skill: 'listening', ref: it.id, title: it.title, level: it.level, tag: it.id, minutes: o.minutes, noRecord: o.noRecord, noMistake: o.noMistake, footer: o.footer != null ? o.footer : o.noFooter ? '' : '<a class="btn" href="#/listening/' + it.id + '/dict">✍️ Chép chính tả bài này</a>' + LM.nextLink('listening', it.id),
      onDone(res) {
        const tr = '<div class="card mt"><h3>📜 Transcript</h3>' + it.script.map((l, i) => '<div class="line" data-act="lis-line" data-i="' + i + '"><b>' + esc(l[0]) + '</b><div>' + LM.spk(l[1]) + esc(l[1]) + (it.vi && it.vi[i] ? '<div class="muted small">' + esc(it.vi[i]) + '</div>' : '') + '</div></div>').join('') + '</div>';
        $('#qres').insertAdjacentHTML('beforeend', tr); o.onDone && o.onDone(res);
      } });
  };
  function dictation(root, it, head) {
    const lines = it.script; const sc = [];
    root.innerHTML = head + '<div class="callout">Nghe từng câu, gõ lại thật chính xác những gì bạn nghe. Bấm 🐢 để nghe chậm. Đừng lo nếu sai – chỗ sai sẽ được tô đỏ để bạn thấy mình "thủng" ở đâu.</div><div class="card">' + lines.map((l, i) => '<div class="q" data-d="' + i + '"><div class="row"><span class="qn">' + (i + 1) + '</span><button class="btn sm" data-act="d-play" data-i="' + i + '" data-r="0.9">🔊 Nghe</button><button class="btn sm" data-act="d-play" data-i="' + i + '" data-r="0.6">🐢 Chậm</button></div><input class="fillin mt ' + (LM.cfg.jp ? 'jp-text' : '') + '" style="max-width:100%" id="d' + i + '" placeholder="Gõ câu bạn nghe được…" autocomplete="off" spellcheck="false"><div class="row mt"><button class="btn sm pri" data-act="d-chk" data-i="' + i + '">Kiểm tra</button></div><div class="slot"></div></div>').join('') + '</div><div id="dres"></div>';
    LM.actions['d-play'] = (el) => LM.tts.speak(lines[+el.dataset.i][1], { rate: +el.dataset.r, voice: [...new Set(lines.map((l) => l[0]))].indexOf(lines[+el.dataset.i][0]) });
    LM.actions['d-chk'] = (el) => {
      const i = +el.dataset.i; const r = LM.diff(lines[i][1], $('#d' + i).value, LM.cfg.jp); sc[i] = r.score;
      $('.q[data-d="' + i + '"] .slot').innerHTML = '<div class="why ' + (r.score >= 0.8 ? 'ok' : 'bad') + '"><b>' + Math.round(r.score * 100) + '%</b> — ' + r.html + '<br><span class="small muted">Đáp án: ' + esc(lines[i][1]) + '</span></div>';
      const n = sc.filter((x) => x != null).length;
      if (n === lines.length && !L_done) { L_done = true; const good = sc.filter((x) => x >= 0.8).length; LM.record({ skill: 'listening', ref: it.id + '#dict', title: it.title + ' (chính tả)', level: it.level, score: good, total: lines.length, tags: { [it.id + '-dict']: [good, lines.length] } }); $('#dres').innerHTML = '<div class="card mt"><h2>Điểm chính tả: ' + Math.round((sc.reduce((a, b) => a + b, 0) / sc.length) * 100) + '%</h2><p class="muted">Đã lưu. ' + good + '/' + lines.length + ' câu đạt ≥80%.</p>' + LM.nextLink('listening', it.id) + '</div>'; }
    };
    let L_done = false;
  }

  /* ================= READING ================= */
  LM.views.reading = (p, root) => {
    if (!p[0]) return LM.listView(root, { skill: 'reading', items: LM.data.reading, title: '📖 Luyện đọc', intro: 'Đọc bài, trả lời câu hỏi có đồng hồ tính giờ. Sau khi nộp có giải thích từng câu, bảng từ vựng và tóm tắt tiếng Việt.', sub: (it) => esc(it.topic) + ' · ~' + it.minutes + ' phút' });
    const it = LM.data.reading.find((x) => x.id === p[0]); if (!it) return;
    LM.readingPlayer(root, it, {});
  };
  LM.readingPlayer = (root, it, o = {}) => {
    const mins = o.minutes != null ? o.minutes : it.minutes;
    const pass = '<div class="card pass ' + (LM.cfg.jp ? 'jp-text' : '') + '"><h2>' + esc(it.title) + '</h2>' + it.text.map((t) => '<p>' + t + '</p>').join('') + '</div>';
    root.innerHTML = (o.noHead ? '' : '<a href="#/reading">← Danh sách</a><div class="row between mt"><h1>' + esc(it.title) + '</h1>' + LM.lvBadge(it.level) + '</div>') + '<div class="split"><div>' + pass + '</div><div id="qz"></div></div>';
    LM.quiz($('#qz'), { items: tagged(it.qs, it.id, it.title), mode: 'all', skill: 'reading', ref: it.id, title: it.title, level: it.level, tag: it.id, minutes: mins, noRecord: o.noRecord, noMistake: o.noMistake, footer: o.footer != null ? o.footer : o.noFooter ? '' : LM.nextLink('reading', it.id),
      onDone(res) {
        const gl = it.gloss && it.gloss.length ? '<div class="card mt"><h3>📚 Từ vựng trong bài</h3><table class="tbl">' + it.gloss.map((g) => '<tr><td><b class="' + (LM.cfg.jp ? 'jp-text' : '') + '">' + esc(g[0]) + '</b> ' + (LM.cfg.jp ? '' : LM.spk(g[0])) + '</td><td>' + esc(g[1]) + '</td></tr>').join('') + '</table></div>' : '';
        const vi = it.vi ? '<div class="card mt"><h3>🇻🇳 Tóm tắt nội dung</h3><p>' + it.vi + '</p></div>' : '';
        $('#qres').insertAdjacentHTML('beforeend', gl + vi); o.onDone && o.onDone(res);
      } });
  };
})();
