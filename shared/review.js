/* LangMaster – ⭐ Câu đánh dấu & 🧭 Đề ôn tổng hợp (theo tiến độ đã học) */
(function () {
  'use strict';
  const LM = window.LM; const { $, $$, esc } = LM; const S = LM.S;
  const JP = () => LM.cfg.jp;
  const strip = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  LM.data.wqs = LM.data.wqs || [{ id: 'wq', title: 'Kỹ năng viết', gen: [] }];
  const SKN = { grammar: 'Ngữ pháp', vocab: 'Từ vựng', reading: 'Đọc', listening: 'Nghe', writing: 'Viết', mock: 'Thi thử', starred: 'Đã lưu' };
  const needsCtx = (x) => x.skill === 'reading' || x.skill === 'listening';

  /* ================= ⭐ CÂU ĐÁNH DẤU ================= */
  LM._starFlt = LM._starFlt || 'all';
  function starRun(root, mode) {
    const all = LM.stars.list().filter((x) => !needsCtx(x));
    if (!all.length) { root.innerHTML = '<a href="#/starred">← Câu đánh dấu</a><div class="card center mt"><h3>Chưa có câu nào để làm lại</h3><p class="muted">Bấm ☆ ở góc câu hỏi (hoặc nhấn phím <b>S</b>) để lưu câu bạn muốn luyện lại.</p></div>'; return; }
    const lim = mode === 'all' ? 60 : 20;
    const sorted = all.map((x) => ({ x, k: (x.streak || 0) * 2 - Math.min(5, x.bad || 0) + Math.random() * 2.2 })).sort((a, b) => a.k - b.k).slice(0, lim).map((o) => o.x);
    const items = LM.shuffle(sorted).map((x) => Object.assign({}, x.item, { _star: 1 }));
    root.innerHTML = '<a href="#/starred">← Câu đánh dấu</a><h1 class="mt">⭐ Làm lại câu đã đánh dấu</h1><p class="muted">' + items.length + ' câu · ưu tiên câu bạn hay sai hoặc lâu chưa làm đúng. Bấm ★ để bỏ đánh dấu câu đã thuộc.</p><div id="qz"></div>';
    LM.quiz($('#qz'), { items, mode: 'step', skill: 'starred', ref: 'starred', title: 'Câu đánh dấu', noRecord: true, level: LM.level(LM.cfg.skills ? LM.cfg.skills[0] : 'grammar'),
      footer: '<a class="btn pri" href="#/starred/run/' + mode + '" onclick="setTimeout(LM.route,0)">↻ Làm tiếp</a><button class="btn" data-act="star-clean">☑ Bỏ sao câu đã đúng 2 lần liền</button><a class="btn" href="#/starred">Danh sách</a>',
      onDone(res) { res.details.forEach((d) => LM.stars.result(d.item, d.ok)); LM.Store.save(); } });
  }
  LM.actions['star-clean'] = () => { const all = LM.stars.all(); let n = 0; Object.keys(all).forEach((h) => { if ((all[h].streak || 0) >= 2) { delete all[h]; n++; } }); LM.Store.save(); LM.toast(n ? 'Đã bỏ sao ' + n + ' câu bạn đã thuộc' : 'Chưa có câu nào đúng 2 lần liền'); };
  LM.actions['star-flt'] = (el) => { LM._starFlt = el.dataset.f; LM.route(); };
  LM.actions['star-del'] = (el) => { delete LM.stars.all()[el.dataset.h]; LM.Store.save(); LM.route(); };
  LM.actions['star-show'] = (el) => { const b = el.closest('.sq').querySelector('.sa'); b.hidden = !b.hidden; el.textContent = b.hidden ? '👁 Xem đáp án' : '🙈 Ẩn'; };
  LM.views.starred = (p, root) => {
    if (p[0] === 'run') return starRun(root, p[1] || 'mix');
    const list = LM.stars.list(); const flt = LM._starFlt; const skills = [...new Set(list.map((x) => x.skill || 'grammar'))];
    const show = list.filter((x) => flt === 'all' || (x.skill || 'grammar') === flt);
    const tabs = '<div class="tabs"><button class="' + (flt === 'all' ? 'on' : '') + '" data-act="star-flt" data-f="all">Tất cả (' + list.length + ')</button>' + skills.map((k) => '<button class="' + (flt === k ? 'on' : '') + '" data-act="star-flt" data-f="' + k + '">' + (SKN[k] || k) + ' (' + list.filter((x) => (x.skill || 'grammar') === k).length + ')</button>').join('') + '</div>';
    const doable = list.filter((x) => !needsCtx(x)).length;
    const head = '<div class="hero"><h1>⭐ Câu đánh dấu</h1><p>Những câu bạn muốn luyện lại. Bấm ☆ ở góc phải mỗi câu hỏi (hoặc phím <b>S</b>) để lưu.</p><div class="row mt"><a class="btn pri" href="#/starred/run/mix">▶ Làm lại 20 câu</a><a class="btn" href="#/starred/run/all">Làm tất cả (tối đa 60)</a></div></div>';
    if (!list.length) { root.innerHTML = head + '<div class="card center mt"><h3>Chưa có câu nào được đánh dấu</h3><p class="muted">Khi làm bài, thấy câu khó hoặc câu muốn nhớ → bấm ☆. Chúng sẽ xuất hiện ở đây để bạn làm lại bất cứ lúc nào.</p></div>'; return; }
    root.innerHTML = head + '<div class="card mt"><div class="row between"><b>' + list.length + ' câu đã lưu</b><span class="muted small">' + doable + ' câu làm lại được trực tiếp' + (list.length - doable ? ' · ' + (list.length - doable) + ' câu đọc/nghe cần mở lại bài gốc' : '') + '</span></div></div><div class="mt">' + tabs + '</div>' +
      show.map((x) => { const it = x.item; const ans = esc(LM.answerText(it)); const link = x.href && x.href !== location.hash ? x.href : ''; return '<div class="card sq mt"><div class="row between"><span class="chip gray">' + esc(SKN[x.skill] || x.skill || '') + ' · ' + esc(x.title || it._title || '') + '</span><span class="muted small">✔ ' + (x.ok || 0) + ' · ✘ ' + (x.bad || 0) + (x.streak ? ' · 🔥' + x.streak : '') + '</span></div><div class="qt mt ' + (JP() ? 'jp-text' : '') + '">' + it.q + '</div>' + (it.ctx ? '<div class="callout">' + it.ctx + '</div>' : '') + (it.type === 'mcq' ? '<div class="small muted ' + (JP() ? 'jp-text' : '') + '">' + it.opts.map((o) => esc(o)).join(' · ') + '</div>' : '') + '<div class="sa mt" hidden><div class="why ok">Đáp án: <b class="' + (JP() ? 'jp-text' : '') + '">' + ans + '</b>' + (it.why ? '<br>' + it.why : '') + '</div></div><div class="row mt"><button class="btn sm" data-act="star-show">👁 Xem đáp án</button>' + (needsCtx(x) && link ? '<a class="btn sm" href="' + link + '">📖 Mở bài gốc</a>' : '') + '<button class="btn sm ghost" data-act="star-del" data-h="' + x.h + '">★ Bỏ đánh dấu</button></div></div>'; }).join('');
  };

  /* ================= 🧭 ĐỀ ÔN TỔNG HỢP ================= */
  LM._rvScope = LM._rvScope || 'learned';
  const base = (r) => String(r || '').split('#')[0];
  function learned(scope) {
    const s = S(); const att = s.attempts || []; const D = LM.data; const lv = (k) => LM.level(k);
    const doneRef = (skill) => new Set(att.filter((a) => a.skill === skill).map((a) => base(a.ref)).concat(Object.keys((s.done || {})[skill] || {}).map(base)));
    const gd = doneRef('grammar'), rd = doneRef('reading'), ld = doneRef('listening'), vd = doneRef('vocab');
    const L = { grammar: [], decks: [], reading: [], listening: [], writing: false };
    if (scope === 'all') { L.grammar = D.grammar.slice(); L.decks = D.cards.filter((d) => !d.mine); L.reading = D.reading.slice(); L.listening = D.listening.slice(); L.writing = true; return L; }
    if (scope === 'level') { L.grammar = D.grammar.filter((g) => g.level <= lv('grammar')); L.decks = D.cards.filter((d) => !d.mine && d.level <= lv('vocab')); L.reading = D.reading.filter((x) => x.level <= lv('reading')); L.listening = D.listening.filter((x) => x.level <= lv('listening')); L.writing = true; return L; }
    L.grammar = D.grammar.filter((g) => gd.has(g.id) || g.level < lv('grammar'));
    L.decks = D.cards.filter((d) => !d.mine && (vd.has(d.id) || d.cards.some((c, i) => s.srs[LM.cid(d, i)]) || (d.level < lv('vocab') && d.kind !== 'kana')));
    L.reading = D.reading.filter((x) => rd.has(x.id)); L.listening = D.listening.filter((x) => ld.has(x.id));
    L.writing = (s.writing || []).length > 0 || att.some((a) => a.skill === 'writing');
    if (!L.grammar.length) L.grammar = D.grammar.filter((g) => g.level === 1);
    if (!L.decks.length) L.decks = D.cards.filter((d) => !d.mine && d.level === 1).slice(0, 2);
    return L;
  }
  const allQ = (g) => (g.quiz || []).concat(g.more || [], g.gen || []);
  const wqPool = () => (LM.data.wqs[0].gen || []).map((q) => Object.assign({ tag: 'wq', _title: 'Kỹ năng viết', _sec: 'writing' }, q));
  function compose(L, N) {
    const hasR = L.reading.length && N >= 30, hasL = L.listening.length && N >= 30;
    const pick = (arr, key) => { const dn = (S().done[key] || {}); return arr.slice().sort((a, b) => ((dn[a.id] || { best: 0.5 }).best - (dn[b.id] || { best: 0.5 }).best) + (Math.random() - 0.5) * 0.4)[0]; };
    const rp = hasR ? pick(L.reading, 'reading') : null, lp = hasL ? pick(L.listening, 'listening') : null;
    const nR = rp ? Math.min(rp.qs.length, 6) : 0, nL = lp ? Math.min(lp.qs.length, 6) : 0; const A = Math.max(12, N - nR - nL);
    const wq = L.writing ? wqPool() : []; const nW = wq.length ? Math.round(A * 0.12) : 0; const nV = L.decks.length ? Math.round((A - nW) * 0.36) : 0; const nG = A - nW - nV;
    let gp = []; L.grammar.forEach((g) => allQ(g).forEach((q) => gp.push(Object.assign({ tag: g.id, _title: g.title, _sec: 'grammar' }, q))));
    const items = [].concat(LM.bank.sample(gp, nG, { weak: true }), nV ? LM.drill.sample(L.decks, nV) : [], nW ? LM.bank.sample(wq, nW) : []).map((q) => Object.assign({}, q));
    return { A: LM.shuffle(items), rp, lp, nR, nL, counts: { grammar: nG, vocab: nV, writing: nW, reading: nR, listening: nL } };
  }
  function secOf(it) { return it._sec || (it._cid ? 'vocab' : 'grammar'); }
  function runReview(root, scope, N) {
    const L = learned(scope); const C = compose(L, N); const results = []; const t0 = Date.now();
    const parts = [{ k: 'A', t: 'Phần A · Ngữ pháp, từ vựng' + (C.counts.writing ? ', kỹ năng viết' : '') }];
    if (C.rp) parts.push({ k: 'R', t: 'Phần B · Đọc hiểu' }); if (C.lp) parts.push({ k: 'L', t: 'Phần C · Nghe hiểu' });
    let at = 0;
    const nextBtn = () => (at < parts.length - 1 ? '<button class="btn pri" data-act="rv-next">Tiếp tục: ' + esc(parts[at + 1].t) + ' →</button>' : '<button class="btn pri" data-act="rv-next">📊 Xem kết quả tổng hợp</button>');
    const head = (i) => '<a href="#/review">← Đề ôn tổng hợp</a><div class="row between mt"><h1>🧭 ' + esc(parts[i].t) + '</h1><span class="chip">Phần ' + (i + 1) + '/' + parts.length + '</span></div>';
    function start(i) {
      LM.tts.stop(); const p = parts[i]; root.innerHTML = '<div id="rvbox"></div>'; const box = $('#rvbox');
      if (p.k === 'A') {
        box.innerHTML = head(i) + '<p class="muted small">' + C.A.length + ' câu trộn từ những gì bạn đã học · Enter = kiểm tra / câu tiếp · S = đánh dấu ⭐</p><div id="qz"></div>';
        LM.quiz($('#qz'), { items: C.A, mode: 'step', skill: 'grammar', ref: 'review', title: 'Đề ôn tổng hợp', noRecord: true, footer: nextBtn(), onDone: (res) => results.push(res) });
      } else if (p.k === 'R') {
        box.innerHTML = head(i) + '<div id="rp"></div>'; const it = Object.assign({}, C.rp, { qs: C.rp.qs.slice(0, C.nR) });
        LM.readingPlayer($('#rp'), it, { noHead: true, noRecord: true, minutes: 0, footer: nextBtn(), onDone: (res) => results.push(res) });
      } else {
        box.innerHTML = head(i) + '<div id="lp"></div>'; const it = Object.assign({}, C.lp, { qs: C.lp.qs.slice(0, C.nL) });
        LM.listeningPlayer($('#lp'), it, { noHead: true, noRecord: true, footer: nextBtn(), onDone: (res) => results.push(res) });
      }
      window.scrollTo(0, 0);
    }
    LM.actions['rv-next'] = () => { at++; if (at < parts.length) start(at); else finish(); };
    function finish() {
      LM.tts.stop(); if (LM.cleanup) { try { LM.cleanup(); } catch (e) {} LM.cleanup = null; }
      const sec = {}, tags = {}; let score = 0, total = 0; const seen = [];
      results.forEach((r, pi) => r.details.forEach((d) => { const k = parts[pi].k === 'R' ? 'reading' : parts[pi].k === 'L' ? 'listening' : secOf(d.item); sec[k] = sec[k] || [0, 0]; sec[k][1]++; total++; if (d.ok) { sec[k][0]++; score++; } const t = d.item.tag; if (t) { tags[t] = tags[t] || [0, 0, d.item._title]; tags[t][1]++; if (d.ok) tags[t][0]++; } seen.push(d.item); }));
      const gi = seen.filter((x) => x.type && !x._cid); LM.markSeen(gi);
      seen.forEach((it) => { if (it._cid) { LM.srs.rate(it._cid, results.some((r) => r.details.some((d) => d.item === it && d.ok)) ? 2 : 0); } });
      const rec = { ts: Date.now(), scope, score, total, sec, secs: Math.round((Date.now() - t0) / 1000) }; const rv = (S().reviews = S().reviews || []); rv.push(rec); if (rv.length > 40) rv.shift(); LM.Store.save();
      const p = total ? Math.round((score / total) * 100) : 0; const col = p >= 80 ? 'var(--ok)' : p >= 50 ? 'var(--warn)' : 'var(--bad)';
      const weak = Object.keys(tags).map((k) => ({ k, t: tags[k][2], r: tags[k][0] / tags[k][1], n: tags[k][1] })).filter((x) => x.r < 0.7 && x.n >= 2).sort((a, b) => a.r - b.r).slice(0, 5);
      root.innerHTML = '<a href="#/review">← Đề ôn tổng hợp</a><h1 class="mt">🧭 Kết quả đề ôn tổng hợp</h1><div class="card"><div class="row" style="gap:24px"><div class="score-ring" style="--p:' + p + ';--c:' + col + '"><b>' + score + '/' + total + '</b></div><div style="flex:1;min-width:220px"><h2>' + p + '%</h2><p>' + (p >= 85 ? 'Rất vững! Kiến thức bạn đã học đang bám chắc.' : p >= 60 ? 'Khá ổn. Xem lại các phần yếu bên dưới rồi ôn thêm.' : 'Có nhiều chỗ còn lỏng – đừng lo, quay lại bài học các phần yếu rồi làm đề ôn lần nữa.') + '</p><p class="muted small">Thời gian ' + LM.fmtTime(rec.secs) + '</p></div></div></div>' +
        '<div class="card mt"><h3>Theo từng phần</h3>' + Object.keys(sec).map((k) => { const r = sec[k]; const pc = Math.round((r[0] / r[1]) * 100); return '<div class="bar-row"><span>' + (SKN[k] || k) + '</span><div class="prog"><i style="width:' + pc + '%"></i></div><b>' + r[0] + '/' + r[1] + '</b></div>'; }).join('') + '</div>' +
        (weak.length ? '<div class="card mt"><h3>🎯 Cần ôn lại</h3>' + weak.map((w) => '<div class="row between" style="padding:6px 0"><span>' + esc(w.t || w.k) + '</span><span class="chip bad">' + Math.round(w.r * 100) + '%</span></div>').join('') + '</div>' : '') +
        '<div class="row mt"><a class="btn pri" href="#/review/run/' + scope + '/' + N + '" onclick="setTimeout(LM.route,0)">↻ Đề ôn mới</a><a class="btn" href="#/starred">⭐ Câu đánh dấu</a><a class="btn" href="#/mistakes">🧯 Sổ lỗi sai</a></div>';
    }
    start(0);
  }
  LM.actions['rv-scope'] = (el) => { LM._rvScope = el.dataset.s; LM.route(); };
  LM.views.review = (p, root) => {
    if (p[0] === 'run') return runReview(root, p[1] || 'learned', +p[2] || 40);
    const scope = LM._rvScope; const L = learned(scope); const hist = (S().reviews || []).slice(-6).reverse();
    const chips = '<span class="chip">📘 ' + L.grammar.length + ' bài ngữ pháp</span><span class="chip">🗂 ' + L.decks.length + ' bộ từ</span><span class="chip">📖 ' + L.reading.length + ' bài đọc</span><span class="chip">🎧 ' + L.listening.length + ' bài nghe</span><span class="chip ' + (L.writing ? '' : 'gray') + '">✍️ ' + (L.writing ? 'kỹ năng viết' : 'chưa viết bài nào') + '</span>';
    const sc = (k, t) => '<button class="' + (scope === k ? 'on' : '') + '" data-act="rv-scope" data-s="' + k + '">' + t + '</button>';
    const nq = L.grammar.reduce((a, g) => a + LM.bank.prep(allQ(g)).length, 0);
    root.innerHTML = '<div class="hero"><h1>🧭 Đề ôn tổng hợp</h1><p>Một đề duy nhất gồm <b>mọi dạng bạn đã học</b>: ngữ pháp, từ vựng, kỹ năng viết, đọc hiểu và nghe hiểu. Học đến đâu, đề ôn tự mở rộng đến đó – mỗi lần làm là một đề mới, ưu tiên câu bạn chưa gặp và chỗ hay sai.</p></div>' +
      '<div class="card mt"><h3>Phạm vi ôn</h3><div class="tabs">' + sc('learned', '✅ Những gì tôi đã học') + sc('level', '📈 Đến cấp hiện tại') + sc('all', '🌐 Toàn bộ') + '</div><div class="row">' + chips + '</div><p class="muted small mt">Ngân hàng ngữ pháp trong phạm vi này: <b>' + nq + '</b> câu khác nhau.' + (scope === 'learned' ? ' Học thêm bài nào, bài đó tự vào đề ôn.' : '') + '</p>' +
      '<div class="row mt"><a class="btn pri" href="#/review/run/' + scope + '/40">▶ Đề ôn đầy đủ (40 câu)</a><a class="btn" href="#/review/run/' + scope + '/20">⚡ Đề nhanh (20 câu)</a><a class="btn" href="#/review/run/' + scope + '/60">🏋️ Đề dài (60 câu)</a></div></div>' +
      '<div class="card mt"><h3>📋 Cấu trúc đề</h3><ul><li><b>Phần A</b> – ngữ pháp (nhiều dạng), từ vựng (gõ · sắp xếp · trắc nghiệm)' + (L.writing ? ', kỹ năng viết' : '') + '</li>' + (L.reading.length ? '<li><b>Phần B</b> – 1 bài đọc bạn đã học + câu hỏi</li>' : '') + (L.listening.length ? '<li><b>Phần C</b> – 1 bài nghe bạn đã học + câu hỏi</li>' : '') + '</ul>' + (L.reading.length || L.listening.length ? '' : '<p class="muted small">Làm vài bài Đọc/Nghe để phần B, C xuất hiện trong đề.</p>') + '</div>' +
      (hist.length ? '<div class="card mt"><h3>Lịch sử đề ôn</h3>' + hist.map((h) => '<div class="row between" style="padding:6px 0;border-bottom:1px dashed var(--line)"><span>' + new Date(h.ts).toLocaleDateString('vi-VN') + ' · ' + h.total + ' câu</span><span class="chip ' + (h.score / h.total >= 0.8 ? 'ok' : h.score / h.total >= 0.5 ? 'warn' : 'bad') + '">' + Math.round((h.score / h.total) * 100) + '%</span></div>').join('') + '</div>' : '');
  };
})();
