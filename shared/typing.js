/* Học gõ: gõ từ, gõ câu, nghe & gõ, gõ đoạn (có đổi romaji → kana cho tiếng Nhật) */
(function () {
  'use strict';
  const LM = window.LM; const { $, esc } = LM; const S = LM.S;
  const jp = () => LM.cfg.jp;

  /* ---------- romaji → hiragana ---------- */
  const RM = {};
  ('a あ i い u う e え o お ka か ki き ku く ke け ko こ sa さ shi し su す se せ so そ ta た chi ち tsu つ te て to と na な ni に nu ぬ ne ね no の ha は hi ひ fu ふ he へ ho ほ ma ま mi み mu む me め mo も ya や yu ゆ yo よ ra ら ri り ru る re れ ro ろ wa わ wo を ga が gi ぎ gu ぐ ge げ go ご za ざ ji じ zu ず ze ぜ zo ぞ da だ di ぢ du づ de で do ど ba ば bi び bu ぶ be べ bo ぼ pa ぱ pi ぴ pu ぷ pe ぺ po ぽ si し ti ち tu つ hu ふ zi じ ' +
    'kya きゃ kyu きゅ kyo きょ sha しゃ shu しゅ sho しょ cha ちゃ chu ちゅ cho ちょ nya にゃ nyu にゅ nyo にょ hya ひゃ hyu ひゅ hyo ひょ mya みゃ myu みゅ myo みょ rya りゃ ryu りゅ ryo りょ gya ぎゃ gyu ぎゅ gyo ぎょ ja じゃ ju じゅ jo じょ bya びゃ byu びゅ byo びょ pya ぴゃ pyu ぴゅ pyo ぴょ sya しゃ syu しゅ syo しょ tya ちゃ tyu ちゅ tyo ちょ jya じゃ jyu じゅ jyo じょ fa ふぁ fi ふぃ fe ふぇ fo ふぉ xtu っ ltu っ xa ぁ xi ぃ xu ぅ xe ぇ xo ぉ xya ゃ xyu ゅ xyo ょ').split(' ').forEach((x, i, a) => { if (i % 2 === 0) RM[x] = a[i + 1]; });
  LM.romajiToKana = (s, final) => {
    s = String(s); let out = ''; let i = 0; const V = 'aiueo';
    while (i < s.length) {
      const c = s[i].toLowerCase(); if (!/[a-z\-]/.test(c)) { out += s[i]; i++; continue; }
      if (c === '-') { out += 'ー'; i++; continue; }
      let hit = null;
      for (const L of [4, 3, 2, 1]) { const seg = s.substr(i, L).toLowerCase(); if (seg.length === L && RM[seg]) { hit = [seg, RM[seg]]; break; } }
      if (hit) { out += hit[1]; i += hit[0].length; continue; }
      const n = (s[i + 1] || '').toLowerCase();
      if (c === n && c !== 'n' && !V.includes(c)) { out += 'っ'; i++; continue; }
      if (c === 'n') { const n2 = (s[i + 2] || '').toLowerCase(); if (n === 'n') { if (n2 && 'aiueoy'.includes(n2)) { out += 'ん'; i++; continue; } out += 'ん'; i += 2; continue; } if (n && !V.includes(n) && n !== 'y') { out += 'ん'; i++; continue; } if (!n && final) { out += 'ん'; i++; continue; } }
      out += s[i]; i++;
    }
    return out;
  };

  /* ---------- nguồn dữ liệu ---------- */
  const lvOK = (l) => l <= LM.level('vocab') + 1;
  function wordPool() {
    const out = [];
    LM.data.cards.forEach((d) => {
      if (d.kind === 'kana' || (!d.mine && !lvOK(d.level))) return;
      d.cards.forEach((c, i) => {
        const tgt = jp() ? (/^[ぁ-んー]+$/.test(c.r || '') ? c.r : null) : /^[A-Za-z' -]+$/.test(c.f) && c.f.length <= 24 ? c.f : null; if (!tgt) return;
        out.push({ id: LM.cid(d, i), c, tgt, d });
      });
    });
    return out;
  }
  function sentencePool(listen) {
    const out = []; const lenOK = (t) => (jp() ? t.length >= 6 && t.length <= 42 : t.length >= 18 && t.length <= 110);
    if (!listen) LM.data.cards.forEach((d) => { if (d.kind === 'kana' || d.kind === 'kanji' || (!d.mine && !lvOK(d.level))) return; d.cards.forEach((c) => { if (c.ex && lenOK(c.ex.replace(/（.*?）/g, ''))) out.push({ text: c.ex.replace(/（.*?）/g, ''), hint: c.b, src: 'Từ vựng' }); }); });
    LM.data.grammar.forEach((g) => { if (g.level > LM.level('grammar') + 1) return; (g.ex || []).forEach((e) => { const t = e[0].replace(/<[^>]+>/g, ''); if (lenOK(t)) out.push({ text: t, hint: e[1], read: e[2] || '', src: g.title }); }); });
    LM.data.listening.forEach((l) => { if (l.level > LM.level('listening') + 1) return; l.script.forEach((ln, k) => { if (lenOK(ln[1])) out.push({ text: ln[1], hint: (l.vi && l.vi[k]) || '', src: l.title }); }); });
    const seen = new Set(); return out.filter((x) => (seen.has(x.text) ? false : seen.add(x.text)));
  }
  function paraPool() {
    const out = []; LM.data.reading.forEach((r) => { if (r.level > LM.level('reading') + 1) return; r.text.forEach((t) => { const x = t.replace(/<[^>]+>/g, ''); if (x.length >= (jp() ? 30 : 80) && x.length <= (jp() ? 160 : 330)) out.push({ text: x, hint: r.title, src: r.title }); }); }); return out;
  }
  const MODES = {
    words: { name: '⌨️ Gõ từ vựng', desc: () => (jp() ? 'Nhìn kanji + nghĩa, gõ cách đọc hiragana (gõ romaji tự đổi sang kana)' : 'Nhìn nghĩa, gõ từ tiếng Anh – đúng thì tự qua từ kế'), n: 20 },
    sentences: { name: '📝 Gõ câu', desc: () => 'Chép lại câu ví dụ thật nhanh và đúng – rèn tốc độ & chính tả', n: 8 },
    dictation: { name: '🎧 Nghe & gõ câu', desc: () => 'Nghe câu, gõ lại không nhìn – vừa luyện tai vừa luyện tay', n: 8 },
    paragraph: { name: '📖 Gõ đoạn văn', desc: () => 'Chép đoạn văn từ bài đọc – luyện bền tay & văn phong', n: 3 },
  };

  const colorize = (t, u, ci) => t.map((ch, i) => { const cls = i < u.length ? ((ci ? u[i].toLowerCase() === ch.toLowerCase() : u[i] === ch) ? 'ok' : 'bad') : i === u.length ? 'cur' : ''; return '<span class="' + cls + '">' + esc(ch === ' ' ? ' ' : ch) + '</span>'; }).join('');
  const stats = () => { const s = S(); s.typing = s.typing || { sessions: [], best: {} }; return s.typing; };

  /* ---------- trang chính ---------- */
  LM.views.typing = (p, root) => {
    if (p[0] && MODES[p[0]]) return session(root, p[0]);
    const st = stats(); const last = st.sessions.slice(-12); const unit = jp() ? 'chữ/phút' : 'WPM';
    const today = st.sessions.filter((x) => LM.dstr(new Date(x.t)) === LM.today()).length;
    root.innerHTML = '<h1>⌨️ Học gõ</h1><p class="muted">Gõ nhiều thì nhớ chính tả và từ vựng lâu hơn. Mỗi lượt vài phút – tốc độ tự tính, sai chỗ nào tô đỏ chỗ đó.' + (jp() ? ' Bật IME tiếng Nhật, hoặc chỉ cần gõ <b>romaji</b> ở mục gõ từ: web tự đổi sang hiragana.' : '') + '</p>' +
      '<div class="grid g4 mb"><div class="card stat"><b>' + today + '</b><span>lượt gõ hôm nay</span></div><div class="card stat"><b>' + (Math.max(0, ...Object.values(st.best).map((x) => x.speed || 0)) | 0) + '</b><span>' + unit + ' cao nhất</span></div><div class="card stat"><b>' + (last.length ? Math.round((last.reduce((a, b) => a + b.acc, 0) / last.length) * 100) + '%' : '–') + '</b><span>độ chính xác TB (12 lượt)</span></div><div class="card stat"><b>' + st.sessions.length + '</b><span>tổng số lượt</span></div></div>' +
      '<div class="grid g2">' + Object.entries(MODES).map(([k, m]) => '<a class="card item" style="display:block" href="#/typing/' + k + '"><h2>' + m.name + '</h2><p class="muted">' + m.desc() + '</p><div class="row between"><span class="chip">' + m.n + (k === 'words' ? ' từ' : ' mục') + '</span>' + (st.best[k] ? '<span class="chip ok">Kỷ lục ' + Math.round(st.best[k].speed || 0) + ' ' + unit + ' · ' + Math.round((st.best[k].acc || 0) * 100) + '%</span>' : '<span class="chip gray">chưa có kỷ lục</span>') + '</div></a>').join('') + '</div>' +
      (last.length ? '<div class="card mt"><h3>📈 12 lượt gần nhất (độ chính xác)</h3><div class="row" style="align-items:flex-end;gap:6px;height:90px">' + last.map((x) => '<div title="' + MODES[x.mode].name + ' · ' + Math.round(x.acc * 100) + '% · ' + Math.round(x.speed || 0) + ' ' + unit + '" style="flex:1;max-width:40px;background:linear-gradient(var(--acc2),var(--acc));border-radius:6px 6px 0 0;height:' + Math.max(6, x.acc * 100) + '%"></div>').join('') + '</div></div>' : '') +
      '<div class="callout mt"><b>Mẹo:</b> Enter = nộp từ/câu, Enter lần nữa = tiếp, Tab = bỏ qua. Gõ không nhìn bàn phím, tay đặt đúng hàng phím cơ sở.</div>';
  };

  /* ---------- phiên gõ ---------- */
  function session(root, mode) {
    const M = MODES[mode]; let pool;
    if (mode === 'words') { pool = wordPool().map((e) => [(S().srs[e.id] ? (S().srs[e.id].due <= LM.today() ? 3 : 0.3) : 1.2) + Math.random(), e]).sort((a, b) => b[0] - a[0]).map((x) => x[1]).slice(0, M.n); }
    else pool = LM.shuffle(mode === 'paragraph' ? paraPool() : sentencePool(mode === 'dictation')).slice(0, M.n);
    if (!pool.length) { root.innerHTML = '<a href="#/typing">← Học gõ</a><div class="card center mt"><h3>Chưa có đủ dữ liệu cho dạng này</h3><p class="muted">Hãy học thêm bài/bộ từ ở cấp hiện tại.</p></div>'; return; }
    const ci = mode === 'words'; const unit = jp() ? 'chữ/phút' : 'WPM'; const results = []; let idx = 0, t0 = 0, state = 'type';
    const targetOf = (it) => (mode === 'words' ? it.tgt : it.text);
    const kana = mode === 'words' && jp();
    const typed = () => { const raw = $('#tin').value; return kana ? LM.romajiToKana(raw, state !== 'type') : raw; };

    function draw() {
      const it = pool[idx]; const tgt = targetOf(it); state = 'type'; t0 = 0;
      const head = '<a href="#/typing">← Học gõ</a><div class="row between mt"><h1>' + M.name + '</h1><span class="chip">' + (idx + 1) + '/' + pool.length + '</span></div><div class="prog mb"><i style="width:' + (idx / pool.length) * 100 + '%"></i></div>';
      let prompt;
      if (mode === 'words') prompt = jp() ? '<div class="muted small">Gõ cách đọc (hiragana) của</div><div class="jp-text" style="font-size:2.2rem;font-weight:800">' + esc(it.c.f) + '</div><div>' + esc(it.c.b) + '</div>' : '<div class="muted small">Gõ từ tiếng Anh có nghĩa</div><div style="font-size:1.6rem;font-weight:800">' + esc(it.c.b) + '</div>' + (it.c.r ? '<span class="chip gray">' + esc(it.c.r) + '</span>' : '');
      else if (mode === 'dictation') prompt = '<div class="row"><button class="btn pri" data-act="t-say">🔊 Nghe</button><button class="btn" data-act="t-slow">🐢 Nghe chậm</button></div><div class="muted small mt">Nghe và gõ lại chính xác câu bạn nghe.' + (it.hint ? ' Gợi ý nghĩa: ' + esc(it.hint) : '') + '</div>';
      else prompt = '<div class="muted small">' + (mode === 'paragraph' ? 'Chép đoạn văn' : 'Chép câu') + ' · nguồn: ' + esc(it.src) + (it.hint && mode !== 'paragraph' ? ' · ' + esc(it.hint) : '') + '</div>';
      const show = mode === 'dictation' ? '' : '<div id="tg" class="tt ' + (jp() ? 'jp-text' : '') + '">' + colorize(Array.from(tgt), [], ci) + '</div>' + (jp() && it.read ? '<div class="muted small jp-text">' + esc(it.read) + '</div>' : '');
      root.innerHTML = head + '<div class="card">' + prompt + show + (kana ? '<div id="tk" class="jp-text tt" style="min-height:2.2rem;color:var(--acc)"></div>' : '') + '<textarea id="tin" class="fillin ' + (jp() ? 'jp-text' : '') + '" rows="' + (mode === 'paragraph' ? 4 : 1) + '" style="width:100%;max-width:100%;font-size:1.2rem;margin-top:12px;resize:none" placeholder="' + (kana ? 'gõ romaji, ví dụ: gakusei' : 'gõ ở đây…') + '" autocomplete="off" spellcheck="false" autocapitalize="off"></textarea><div class="row mt between"><div class="row"><span class="chip" id="tsp">0 ' + unit + '</span><span class="chip" id="tac">100%</span></div><div class="row"><button class="btn sm" data-act="t-skip">Bỏ qua (Tab)</button><button class="btn sm pri" data-act="t-ok">Xong (Enter)</button></div></div><div id="tres"></div></div>';
      const inp = $('#tin'); inp.focus();
      if (mode === 'words' && !jp() && S().settings.autoSpeak !== false) LM.tts.speak(tgt);
      inp.oninput = () => { if (!t0) t0 = Date.now(); const u = Array.from(typed()); const t = Array.from(tgt); if (mode !== 'dictation') $('#tg').innerHTML = colorize(t, u, ci); if (kana) $('#tk').textContent = typed(); live(u, t); if (mode === 'words' && u.length === t.length && u.every((c, i) => c.toLowerCase() === t[i].toLowerCase())) setTimeout(() => state === 'type' && submit(), 180); };
      inp.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); state === 'type' ? submit() : next(); } else if (e.key === 'Tab') { e.preventDefault(); state === 'type' ? submit(true) : next(); } };
    }
    function stat(u, t) { let ok = 0; t.forEach((ch, i) => { if (u[i] !== undefined && (ci ? u[i].toLowerCase() === ch.toLowerCase() : u[i] === ch)) ok++; }); const total = Math.max(t.length, u.length, 1); const mins = Math.max((Date.now() - (t0 || Date.now())) / 60000, 1 / 300); return { ok, acc: ok / total, speed: t0 ? (jp() ? ok : ok / 5) / mins : 0 }; }
    function live(u, t) { const s = stat(u, t.slice(0, Math.max(u.length, 1))); $('#tsp').textContent = Math.round(s.speed) + ' ' + unit; $('#tac').textContent = Math.round(s.acc * 100) + '%'; }
    function submit(skip) {
      if (state !== 'type') return; state = 'done'; const it = pool[idx]; const tgt = targetOf(it); const val = typed(); $('#tin').disabled = true;
      let acc, speed = 0, html;
      if (skip && !val) { acc = 0; html = '<div class="why bad">Bỏ qua. Đáp án: <b class="' + (jp() ? 'jp-text' : '') + '">' + esc(tgt) + '</b></div>'; }
      else if (mode === 'dictation') { const r = LM.diff(tgt, val, jp()); acc = r.score; html = '<div class="why ' + (acc >= 0.9 ? 'ok' : 'bad') + '"><b>' + Math.round(acc * 100) + '%</b> — ' + r.html + '<div class="small muted mt">Đáp án: ' + esc(tgt) + '</div></div>'; }
      else { const s = stat(Array.from(val), Array.from(tgt)); acc = s.acc; speed = s.speed; html = '<div class="why ' + (acc === 1 ? 'ok' : 'bad') + '">' + (acc === 1 ? '✅ <b>Chính xác!</b>' : '❌ <b>' + Math.round(acc * 100) + '%</b> — đáp án: <b class="' + (jp() ? 'jp-text' : '') + '">' + esc(tgt) + '</b>') + ' · ' + Math.round(speed) + ' ' + unit + (mode === 'words' ? '<br><i class="' + (jp() ? 'jp-text' : '') + '">' + esc(it.c.ex || '') + '</i>' : '') + '</div>'; }
      results.push({ tgt, val, acc, speed, id: it.id }); $('#tres').innerHTML = html + '<div class="muted small mt">Enter = tiếp tục</div>';
      if (mode === 'words') { const was = !S().srs[it.id]; LM.srs.rate(it.id, acc === 1 ? 2 : 0); if (was) { const t = LM.today(); S().newSeen[t] = (S().newSeen[t] || 0) + 1; } if (acc === 1 && jp() === false) {} }
      if (acc === 1 && mode === 'words') setTimeout(() => state === 'done' && next(), 450);
      setTimeout(() => { if (state === 'done') document.onkeydown = (e) => { if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); document.onkeydown = null; next(); } }; }, 80);
    }
    function next() { if (state !== 'done') return; document.onkeydown = null; idx++; idx >= pool.length ? end() : draw(); }
    function end() {
      document.onkeydown = null; const n = results.length; const acc = results.reduce((a, b) => a + b.acc, 0) / n; const sp = results.filter((r) => r.speed).map((r) => r.speed); const speed = sp.length ? sp.reduce((a, b) => a + b, 0) / sp.length : 0; const perfect = results.filter((r) => r.acc === 1).length;
      const st = stats(); st.sessions.push({ t: Date.now(), mode, acc, speed, n }); if (st.sessions.length > 200) st.sessions.shift(); const b = st.best[mode] || { speed: 0, acc: 0 }; const newRec = speed > b.speed && acc >= 0.9; if (newRec || !st.best[mode]) st.best[mode] = { speed: Math.max(b.speed, speed), acc: Math.max(b.acc, acc) };
      if (mode === 'words') LM.record({ skill: 'vocab', ref: 'typing-words', title: 'Gõ từ vựng', level: LM.level('vocab'), score: perfect, total: n, tags: { typing: [perfect, n] } }); else LM.markDay('typing'); LM.Store.save();
      const wrong = results.filter((r) => r.acc < 1);
      root.innerHTML = '<div class="card center"><h1>' + (newRec ? '🏆 Kỷ lục mới!' : '🎉 Xong lượt gõ!') + '</h1><div class="grid g3 mt"><div class="stat"><b>' + Math.round(acc * 100) + '%</b><span>chính xác</span></div><div class="stat"><b>' + Math.round(speed) + '</b><span>' + unit + '</span></div><div class="stat"><b>' + perfect + '/' + n + '</b><span>hoàn hảo</span></div></div><div class="row mt" style="justify-content:center"><a class="btn pri" href="#/typing/' + mode + '" onclick="setTimeout(LM.route,0)">↻ Lượt mới</a><a class="btn" href="#/typing">Học gõ</a></div></div>' + (wrong.length ? '<div class="card mt"><h3>Cần gõ lại (' + wrong.length + ')</h3>' + wrong.map((r) => '<div class="q"><div class="' + (jp() ? 'jp-text' : '') + '"><b>' + esc(r.tgt) + '</b></div><div class="muted small ' + (jp() ? 'jp-text' : '') + '">bạn gõ: ' + esc(r.val || '(trống)') + '</div></div>').join('') + '</div>' : '');
    }
    LM.actions['t-say'] = () => LM.tts.speak(targetOf(pool[idx])); LM.actions['t-slow'] = () => LM.tts.speak(targetOf(pool[idx]), { rate: 0.6 });
    LM.actions['t-skip'] = () => (state === 'type' ? submit(true) : next()); LM.actions['t-ok'] = () => (state === 'type' ? submit() : next());
    LM.cleanup = () => { document.onkeydown = null; };
    draw(); if (mode === 'dictation') setTimeout(() => LM.actions['t-say'](), 300);
  }
})();
