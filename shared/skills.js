/* LangMaster skills: thẻ từ (SRS), viết, nói, đề thi thử */
(function () {
  'use strict';
  const LM = window.LM; const { $, $$, esc } = LM; const S = LM.S;

  /* ================= CARDS / SRS ================= */
  LM.addDeck = (d) => { LM.data.cards.push(d); };
  const cid = (d, i) => d.id + ':' + (d.cards[i] && d.cards[i].key ? d.cards[i].key : i);
  LM.cid = cid;
  LM.cardQuiz = (deck, idxs, dir) => idxs.map((i) => {
    const c = deck.cards[i]; const others = LM.pick(deck.cards.filter((_, k) => k !== i), 12);
    const key = dir === 'f2r' ? 'r' : dir === 'b2f' || dir === 'listen' ? 'f' : 'b';
    const good = c[key]; const pool = []; others.forEach((o) => { if (o[key] && o[key] !== good && !pool.includes(o[key])) pool.push(o[key]); });
    const opts = [good].concat(pool.slice(0, 3)); const shuf = LM.shuffle(opts);
    const q = dir === 'f2b' ? 'Nghĩa của <b class="' + (LM.cfg.jp ? 'jp-text' : '') + '">' + esc(c.f) + '</b> là gì?' : dir === 'f2r' ? 'Cách đọc của <b class="jp-text" style="font-size:1.3em">' + esc(c.f) + '</b> là?' : dir === 'listen' ? LM.spk(c.f) + ' Nghe và chọn từ bạn nghe được' : 'Từ nào có nghĩa “<b>' + esc(c.b) + '</b>”?';
    return { type: 'mcq', q, opts: shuf, a: shuf.indexOf(good), why: '<b class="' + (LM.cfg.jp ? 'jp-text' : '') + '">' + esc(c.f) + '</b>' + (c.r ? ' (' + esc(c.r) + ')' : '') + ' = ' + esc(c.b) + (c.ex ? '<br><i>' + esc(c.ex) + '</i>' : ''), tag: deck.id, _title: deck.title, fix: 1 };
  });
  LM.poolCards = (lv, n, kinds, dir) => {
    const decks = LM.data.cards.filter((d) => !d.mine && d.level <= lv && (!kinds || kinds.includes(d.kind)) && d.cards.length >= 5); if (!decks.length) return [];
    const out = []; let guard = 0;
    while (out.length < n && guard++ < n * 4) { const d = decks[(Math.random() * decks.length) | 0]; const i = (Math.random() * d.cards.length) | 0; const dd = dir === 'f2r' && !d.cards[i].r ? 'f2b' : dir; out.push(LM.cardQuiz(d, [i], dd)[0]); }
    return out;
  };
  LM.poolGrammar = (lv, n) => {
    const qs = []; LM.data.grammar.filter((g) => g.level <= lv).forEach((g) => g.quiz.forEach((q) => qs.push(Object.assign({ tag: g.id, _title: g.title }, q))));
    return LM.pick(qs, n);
  };
  const deckStats = (d) => { let seen = 0, due = 0, mature = 0; d.cards.forEach((c, i) => { const x = S().srs[cid(d, i)]; if (x) { seen++; if (x.due <= LM.today()) due++; if (x.int >= 21) mature++; } }); return { seen, due, mature, n: d.cards.length }; };

  LM.views.cards = (p, root) => {
    const cfg = LM.cfg;
    if (!p[0]) {
      let due = 0; LM.data.cards.forEach((d) => (due += deckStats(d).due));
      const seen = S().newSeen[LM.today()] || 0; const room = Math.max(0, S().settings.newPerDay - seen);
      return LM.listView(root, { skill: 'vocab', route: 'cards', items: LM.data.cards, title: cfg.icons.vocab + ' ' + cfg.skillNames.vocab, intro: 'Học bằng thẻ lặp lại ngắt quãng (SRS): từ khó hiện nhiều, từ dễ giãn dần – cách nhớ từ lâu nhất. Mỗi ngày chỉ cần 15–20 phút đều đặn.',
        sub: (d) => { const s = deckStats(d); return d.sub + ' · ' + s.seen + '/' + s.n + ' đã học' + (s.due ? ' · <b style="color:var(--bad)">' + s.due + ' đến hạn</b>' : ''); },
        extra: '<div class="card mb row between" style="gap:14px"><div><b>Ôn tập hôm nay</b><div class="muted small">' + due + ' thẻ đến hạn · còn ' + room + ' thẻ mới trong hạn mức ngày</div></div><a class="btn pri" href="#/cards/review">▶ Bắt đầu ôn tập</a><a class="btn" href="#/cards/_due/type">⌨️ Gõ chữ</a><a class="btn" href="#/cards/_due/mix">🎲 Tổng hợp</a></div>' });
    }
    if (p[0] === '_due' && LM.drill) return LM.drill.run(root, LM.data.cards.filter((x) => x.kind !== 'kana'), p[1] || 'mix', 'Ôn nhanh toàn bộ', true);
    if (p[0] === 'review') return study(root, LM.data.cards.filter((d) => d.level <= Math.max(LM.level('vocab'), 1)), 'Ôn tập hôm nay', 'review');
    const d = LM.data.cards.find((x) => x.id === p[0]); if (!d) return;
    if (p[1] === 'study') return study(root, [d], d.title, d.id, d.level);
    if (p[1] === 'test' && LM.drill) return LM.drill.exam(root, d, +p[2] || 1);
    if (LM.drill && LM.drill.modes[p[1]]) return LM.drill.run(root, [d], p[1], d.title);
    if ((p[1] === 'quiz' || p[1] === 'listen') && d.cards.length < 4) { root.innerHTML = '<a href="#/cards/' + d.id + '">← ' + esc(d.title) + '</a><div class="card center mt"><h3>Cần ít nhất 4 từ để làm trắc nghiệm</h3><p class="muted">Hiện có ' + d.cards.length + ' từ. Hãy lưu thêm từ khi học nhé.</p></div>'; return; }
    if (p[1] === 'quiz' || p[1] === 'listen') {
      const dir = p[1] === 'listen' ? 'listen' : Math.random() < 0.5 ? 'f2b' : 'b2f'; const seenIdx = d.cards.map((_, i) => i);
      const idx = LM.pick(seenIdx, Math.min(12, seenIdx.length));
      root.innerHTML = '<a href="#/cards/' + d.id + '">← ' + esc(d.title) + '</a><h1 class="mt">' + (p[1] === 'listen' ? '🎧 Nghe & chọn' : '📝 Trắc nghiệm') + '</h1><div id="qz"></div>';
      let items = LM.cardQuiz(d, idx, dir); if (p[1] === 'quiz') items = items.map((it, k) => (k % 2 ? LM.cardQuiz(d, [idx[k]], cfg.jp && d.cards[idx[k]].r ? 'f2r' : 'b2f')[0] : it));
      LM.quiz($('#qz'), { items, mode: 'step', skill: 'vocab', ref: d.id + '#' + p[1], title: d.title, level: d.level, tag: d.id, footer: '<a class="btn" href="#/cards/' + d.id + '/' + p[1] + '" onclick="setTimeout(LM.route,0)">↻ Làm lại</a><a class="btn pri" href="#/cards/' + d.id + '/study">Học thẻ</a>' });
      return;
    }
    if (p[1] === 'list') {
      root.innerHTML = '<a href="#/cards/' + d.id + '">← ' + esc(d.title) + '</a><h1 class="mt">' + esc(d.title) + ' – danh sách</h1><div class="card"><table class="tbl">' + d.cards.map((c) => '<tr><td>' + LM.spk(c.f) + '<b class="' + (cfg.jp ? 'jp-text' : '') + '" style="font-size:1.15em">' + esc(c.f) + '</b></td><td class="jp-text">' + esc(c.r || '') + '</td><td>' + esc(c.b) + '</td><td class="muted small">' + esc(c.ex || '') + '</td></tr>').join('') + '</table></div>';
      return;
    }
    const s = deckStats(d);
    root.innerHTML = '<a href="#/cards">← Tất cả bộ thẻ</a><div class="row between mt"><h1>' + esc(d.title) + '</h1>' + LM.lvBadge(d.level) + '</div><p class="muted">' + esc(d.sub) + '</p><div class="grid g4"><div class="card stat"><b>' + s.n + '</b><span>tổng số thẻ</span></div><div class="card stat"><b>' + s.seen + '</b><span>đã học</span></div><div class="card stat"><b>' + s.due + '</b><span>đến hạn ôn</span></div><div class="card stat"><b>' + s.mature + '</b><span>đã thuộc lâu (≥21 ngày)</span></div></div><div class="grid g3 mt"><a class="card item" href="#/cards/' + d.id + '/study" style="display:block"><h3>🃏 Học thẻ (SRS)</h3><div class="muted small">Lật thẻ, tự chấm mức nhớ</div></a><a class="card item" href="#/cards/' + d.id + '/quiz" style="display:block"><h3>📝 Trắc nghiệm</h3><div class="muted small">12 câu, ghi vào phân tích</div></a><a class="card item" href="#/cards/' + d.id + '/listen" style="display:block"><h3>🎧 Nghe & chọn</h3><div class="muted small">Luyện tai với từng từ</div></a><a class="card item" href="#/cards/' + d.id + '/list" style="display:block"><h3>📋 Xem danh sách</h3><div class="muted small">Bảng tra nhanh</div></a></div>';
    if (LM.deckTiles) LM.deckTiles(d, root);
  };

  function study(root, decks, title, ref, level) {
    const today = LM.today(); const due = [], fresh = [];
    decks.forEach((d) => d.cards.forEach((c, i) => { const id = cid(d, i); const x = S().srs[id]; const o = { id, c, d }; if (x) { if (x.due <= today) due.push(o); } else fresh.push(o); }));
    const seenToday = S().newSeen[today] || 0; let room = Math.max(0, S().settings.newPerDay - seenToday); if (ref !== 'review' && !due.length && !room) room = 10;
    let q = LM.shuffle(due).slice(0, 60).concat(fresh.slice(0, room));
    if (!q.length) { root.innerHTML = '<div class="card center"><h2>🎉 Hôm nay đã xong!</h2><p class="muted">Không còn thẻ đến hạn và đã hết hạn mức thẻ mới trong ngày (' + S().settings.newPerDay + ').</p><div class="row" style="justify-content:center"><a class="btn pri" href="#/cards">Về danh sách</a>' + (fresh.length ? '<button class="btn" data-act="more-new">+ Học thêm 10 thẻ mới</button>' : '') + '</div></div>'; LM.actions['more-new'] = () => { S().newSeen[today] = Math.max(0, (S().newSeen[today] || 0) - 10); LM.route(); }; return; }
    const ss = { i: 0, flip: false, uniq: new Set(), good: new Set(), tot: q.length }; const jp = LM.cfg.jp; const dir = () => S().settings.cardDir || 'f2b';
    const isNewFirst = new Set(q.filter((o) => !S().srs[o.id]).map((o) => o.id));
    function draw() {
      if (ss.i >= q.length) return end();
      const o = q[ss.i]; const c = o.c; const rev = dir() === 'b2f';
      const f = rev ? '<div class="back">' + esc(c.b) + '</div>' : '<div class="front ' + (jp ? 'jp-text' : '') + '">' + esc(c.f) + '</div>' + (c.r && !jp ? '<div class="read">' + esc(c.r) + '</div>' : '');
      const back = ss.flip ? (rev ? '<div class="front ' + (jp ? 'jp-text' : '') + '">' + esc(c.f) + '</div>' + (c.r ? '<div class="read">' + esc(c.r) + '</div>' : '') : (c.r && jp ? '<div class="read jp-text">' + esc(c.r) + '</div>' : '') + '<div class="back">' + esc(c.b) + '</div>') + (c.ex ? '<div class="exs ' + (jp ? 'jp-text' : '') + '">' + esc(c.ex) + (c.exb ? '<br><span class="small">' + esc(c.exb) + '</span>' : '') + '</div>' : '') : '<div class="muted small mt">Bấm vào thẻ (hoặc phím Space) để lật</div>';
      root.innerHTML = '<a href="#/cards">← Bộ thẻ</a><div class="row between mt mb"><h2>' + esc(title) + '</h2><div class="row"><span class="chip">' + (ss.i + 1) + '/' + q.length + '</span><button class="btn sm" data-act="c-dir">⇄ ' + (rev ? 'Nghĩa → Từ' : 'Từ → Nghĩa') + '</button><button class="btn sm" data-act="c-say">🔊</button></div></div><div class="prog mb"><i style="width:' + (ss.i / q.length) * 100 + '%"></i></div><div class="fc"><div class="fc-in" data-act="c-flip">' + (isNewFirst.has(o.id) && !S().srs[o.id] ? '<span class="chip warn">thẻ mới</span>' : '') + f + (ss.flip ? '<hr style="width:60%;border:0;border-top:1px dashed var(--line)">' : '') + back + '</div></div>' + (ss.flip ? '<div class="rate"><button class="r0" data-act="c-rate" data-q="0">Quên<small>học lại ngay</small></button><button class="r1" data-act="c-rate" data-q="1">Khó<small>ngày mai/3 ngày</small></button><button class="r2" data-act="c-rate" data-q="2">Nhớ<small>giãn dần</small></button><button class="r3" data-act="c-rate" data-q="3">Dễ<small>giãn xa</small></button></div>' : '');
      if (!ss.flip && !rev && S().settings.autoSpeak !== false) LM.tts.speak(c.f, { lang: d_lang(o.d) });
    }
    const d_lang = () => LM.cfg.lang;
    LM.actions['c-flip'] = () => { if (!ss.flip) { ss.flip = true; draw(); if (dir() === 'b2f') LM.tts.speak(q[ss.i].c.f); } };
    LM.actions['c-say'] = () => LM.tts.speak(q[ss.i].c.f);
    LM.actions['c-dir'] = () => { S().settings.cardDir = dir() === 'f2b' ? 'b2f' : 'f2b'; ss.flip = false; draw(); };
    LM.actions['c-rate'] = (el) => {
      const r = +el.dataset.q; const o = q[ss.i]; const wasNew = !S().srs[o.id];
      LM.srs.rate(o.id, r); if (wasNew) S().newSeen[today] = (S().newSeen[today] || 0) + 1;
      if (!ss.uniq.has(o.id)) { ss.uniq.add(o.id); if (r >= 2) ss.good.add(o.id); }
      if (r === 0 && q.filter((x) => x.id === o.id).length < 3) q.push(o);
      ss.i++; ss.flip = false; draw();
    };
    const key = (e) => { if (e.target.tagName === 'INPUT') return; if (e.code === 'Space') { e.preventDefault(); if (!ss.flip) LM.actions['c-flip'](); } else if (ss.flip && '1234'.includes(e.key)) LM.actions['c-rate']({ dataset: { q: String(+e.key - 1) } }); };
    document.addEventListener('keydown', key); LM.cleanup = () => document.removeEventListener('keydown', key);
    function end() {
      const total = ss.uniq.size; const good = ss.good.size;
      LM.record({ skill: 'vocab', ref: ref === 'review' ? 'review-' + today : ref, title, level: level || LM.level('vocab'), score: good, total: Math.max(total, 1), tags: { [ref]: [good, Math.max(total, 1)] } });
      root.innerHTML = '<div class="card center"><h1>🎉 Xong phiên học!</h1><div class="score-ring" style="--p:' + LM.pct(good, total) + ';margin:16px auto"><b>' + good + '/' + total + '</b></div><p>Nhớ tốt <b>' + good + '</b>/' + total + ' thẻ. Thẻ quên sẽ hiện lại sớm hơn; thẻ dễ giãn cách xa dần.</p><div class="row" style="justify-content:center"><a class="btn pri" href="#/cards">Về danh sách</a><a class="btn" href="#/dashboard">Tổng quan</a></div></div>';
    }
    draw();
  }

  /* ================= WRITING ================= */
  LM.views.writing = (p, root) => {
    if (!p[0]) return LM.listView(root, { skill: 'writing', items: LM.data.writing, title: '✍️ Luyện viết', intro: 'Mỗi bài có đề, gợi ý cấu trúc và checklist tự động. Sau khi nộp mình phân tích độ dài, từ nối, lỗi thường gặp, cấu trúc câu… rồi lưu lại để theo dõi tiến bộ.', sub: (it) => esc(it.type) + ' · ≥' + it.minWords + (LM.cfg.jp ? ' chữ' : ' từ'), extra: '<div class="card mb row between"><div><b>Viết tự do</b><div class="muted small">Tự chọn chủ đề (nhật ký, email…) và nhận phân tích ngay</div></div><a class="btn" href="#/writing/free">Viết tự do</a></div>' });
    const task = p[0] === 'free' ? { id: 'free', level: LM.level('writing'), title: 'Viết tự do', type: 'Tự do', minWords: 0, minutes: 0, prompt: LM.cfg.freePrompt, tips: [], must: [], sample: '' } : LM.data.writing.find((x) => x.id === p[0]);
    if (task) LM.writingEditor(root, task, {});
  };
  LM.writingEditor = (root, task, o = {}) => {
    const cfg = LM.cfg; const drafts = (S().drafts = S().drafts || {}); const unit = cfg.jp ? 'chữ' : 'từ';
    const mins = o.minutes != null ? o.minutes : task.minutes; let secs = mins ? mins * 60 : 0; let up = 0; let tmr, submitted = false;
    const hist = S().writing.filter((x) => x.id === task.id).slice(-4).reverse();
    root.innerHTML = (o.noHead ? '' : '<a href="#/writing">← Danh sách</a>') + '<div class="row between mt"><h1>' + esc(task.title) + '</h1>' + LM.lvBadge(task.level) + '</div><div class="card"><div class="muted small">' + esc(task.type) + (task.minWords ? ' · tối thiểu ' + task.minWords + ' ' + unit : '') + (mins ? ' · gợi ý ' + mins + ' phút' : '') + '</div><div class="mt ' + (cfg.jp ? 'jp-text' : '') + '" style="font-size:1.05rem">' + task.prompt + '</div></div>' + (task.tips && task.tips.length ? '<details class="card mt"><summary><b>💡 Gợi ý & cấu trúc bài viết</b></summary><ul>' + task.tips.map((t) => '<li>' + t + '</li>').join('') + '</ul></details>' : '') + '<div class="row between mt mb"><span class="timer" id="wtm">' + (mins ? LM.fmtTime(secs) : '00:00') + '</span><span class="chip" id="wc">0 ' + unit + '</span></div><textarea class="big ' + (cfg.jp ? 'jp-text' : '') + '" id="wtx" placeholder="' + (cfg.jp ? 'ここに書いてください…' : 'Write your answer here…') + '" spellcheck="' + (cfg.jp ? 'false' : 'true') + '">' + esc(drafts[task.id] || '') + '</textarea><div class="row mt"><button class="btn pri" data-act="w-submit">✔ Nộp & phân tích</button><button class="btn" data-act="w-clear">Xoá nháp</button></div><div id="wres"></div>' + (hist.length && !o.noHead ? '<div class="card mt"><h3>🕘 Các lần viết trước</h3>' + hist.map((h) => '<details><summary>' + new Date(h.t).toLocaleString('vi-VN') + ' · ' + (h.stats.words || h.stats.chars) + ' ' + unit + (h.est ? ' · ước lượng ' + h.est : '') + '</summary><p style="white-space:pre-wrap" class="' + (cfg.jp ? 'jp-text' : '') + '">' + esc(h.text) + '</p></details>').join('') + '</div>' : '');
    const ta = $('#wtx'); const upd = () => { $('#wc').textContent = cfg.count(ta.value) + ' ' + unit; drafts[task.id] = ta.value; LM.Store.save(); };
    ta.oninput = upd; upd();
    tmr = setInterval(() => { up++; const el = $('#wtm'); if (!el) return clearInterval(tmr); if (mins) { secs--; el.textContent = LM.fmtTime(secs); el.classList.toggle('low', secs < 120); if (secs <= 0) { clearInterval(tmr); if (!submitted) LM.actions['w-submit'](); } } else el.textContent = LM.fmtTime(up); }, 1000);
    LM.cleanup = () => clearInterval(tmr);
    LM.actions['w-clear'] = () => { ta.value = ''; upd(); };
    LM.actions['w-submit'] = () => {
      const text = ta.value.trim(); if (cfg.count(text) < 5) { LM.toast('Bài viết quá ngắn để phân tích'); return; }
      if (submitted) return; submitted = true; clearInterval(tmr);
      const r = cfg.analyzeWriting(text, task);
      const checks = [];
      if (task.minWords) checks.push({ label: 'Đủ độ dài tối thiểu (' + task.minWords + ' ' + unit + ')', ok: r.stats[cfg.jp ? 'chars' : 'words'] >= task.minWords });
      (task.must || []).forEach((m) => { const re = new RegExp(m.re, 'gi'); const n = (text.match(re) || []).length; checks.push({ label: m.label, ok: n >= (m.min || 1), hint: m.hint }); });
      r.checks.forEach((c) => checks.push(c));
      const ok = checks.filter((c) => c.ok).length;
      S().writing.push({ t: Date.now(), id: task.id, title: task.title, text: text.slice(0, 6000), stats: r.stats, est: r.est, score: ok + '/' + checks.length });
      if (S().writing.length > 150) S().writing.shift();
      if (task.id !== 'free') LM.record({ skill: 'writing', ref: task.id, title: task.title, level: task.level, score: ok, total: checks.length, tags: { [task.id]: [ok, checks.length] } });
      else { LM.markDay('writing'); }
      delete drafts[task.id]; LM.Store.save();
      const stat = Object.entries(r.statLabels).map(([k, v]) => '<div class="card stat"><b>' + v + '</b><span>' + k + '</span></div>').join('');
      $('#wres').innerHTML = '<div class="card mt"><h2>📋 Kết quả phân tích' + (r.est ? ' · ước lượng ' + r.est : '') + '</h2><div class="grid g4">' + stat + '</div><h3 class="mt">Checklist</h3>' + checks.map((c) => '<div class="fb ' + (c.ok ? 'good' : 'warn') + '"><div>' + (c.ok ? '✅' : '⚠️') + '</div><div>' + c.label + (!c.ok && c.hint ? '<div class="small muted">' + c.hint + '</div>' : '') + '</div></div>').join('') + '<h3 class="mt">Nhận xét chi tiết</h3>' + r.fb.map((f) => '<div class="fb ' + f[0] + '"><div>' + ({ good: '👍', warn: '⚠️', bad: '❌', info: 'ℹ️' }[f[0]]) + '</div><div>' + f[1] + '</div></div>').join('') + '<div class="callout mt small">⚠️ Đây là phân tích tự động bằng quy tắc, chỉ để tham khảo. Hãy đối chiếu với bài mẫu, và nếu có thể nhờ giáo viên/người bản ngữ chấm thêm.</div>' + (task.sample ? '<details class="mt"><summary><b>📄 Xem bài mẫu</b>' + (task.minWords && cfg.count(task.sample) < task.minWords ? ' <span class="muted small">(bản rút gọn ~' + cfg.count(task.sample) + ' ' + unit + ' – bài thi thật cần ≥ ' + task.minWords + ')</span>' : '') + '</summary><div class="card flat mt ' + (cfg.jp ? 'jp-text' : '') + '" style="white-space:pre-wrap">' + task.sample + '</div></details>' : '') + (o.footer != null ? '<div class="row mt">' + o.footer + '</div>' : '<div class="row mt"><a class="btn pri" href="#/writing/' + task.id + '" onclick="setTimeout(LM.route,0)">↻ Viết lại</a>' + LM.nextLink('writing', task.id) + '</div>') + '</div>';
      $('#wres').scrollIntoView({ behavior: 'smooth' }); LM._wres = { ok, total: checks.length, est: r.est, estNum: r.estNum };
      o.onDone && o.onDone(LM._wres);
    };
  };

  /* ================= SPEAKING ================= */
  LM.views.speaking = (p, root) => {
    if (p[0] === 'shadow') return shadow(root, p[1]);
    if (!p[0]) {
      const sh = LM.data.shadow;
      return LM.listView(root, { skill: 'speaking', items: LM.data.speaking, title: '🎤 Luyện nói', intro: LM.cfg.speakIntro, sub: (it) => esc(it.part) + ' · ' + it.qs.length + ' câu',
        extra: '<div class="card mb"><h3>🗣️ Shadowing – nghe rồi nhại lại</h3><p class="muted small">Cách tốt nhất để sửa phát âm, ngữ điệu và nối âm. Hệ thống chấm độ khớp với câu mẫu.</p><div class="row">' + sh.map((x) => '<a class="btn sm" href="#/speaking/shadow/' + x.id + '">' + esc(x.title) + ' <span class="chip">' + LM.lvLabel(x.level) + '</span></a>').join('') + '</div></div>' + (LM.rec.ok() ? '' : '<div class="callout warn">Trình duyệt này không hỗ trợ nhận diện giọng nói. Hãy dùng Chrome/Edge để được chấm tự động.</div>') });
    }
    const t = LM.data.speaking.find((x) => x.id === p[0]); if (t) LM.speakingRunner(root, t, {});
  };
  function shadow(root, id) {
    const set = LM.data.shadow.find((x) => x.id === id); if (!set) return; const jp = LM.cfg.jp; const best = []; let ctl = null, cur = -1;
    root.innerHTML = '<a href="#/speaking">← Luyện nói</a><div class="row between mt"><h1>' + esc(set.title) + '</h1>' + LM.lvBadge(set.level) + '</div><div class="callout">Quy trình: <b>1) Nghe</b> → <b>2) Nghe chậm</b> → <b>3) Bấm 🎤 đọc theo</b> (bấm lần nữa để dừng). Chữ <span class="dw ok">xanh</span> = đúng, <span class="dw miss">đỏ</span> = thiếu/sai.' + (LM.rec.ok() ? '' : ' <b>(Trình duyệt không có nhận diện giọng → tự chấm bằng nút 😐/🙂)</b>') + '</div><div class="card">' + set.lines.map((l, i) => '<div class="q" data-s="' + i + '"><div class="row"><span class="qn">' + (i + 1) + '</span><span class="' + (jp ? 'jp-text' : '') + '" style="font-weight:650;font-size:1.05rem;flex:1">' + esc(l[0]) + '</span></div><div class="muted small">' + esc(l[1]) + '</div><div class="row mt"><button class="btn sm" data-act="sh-play" data-i="' + i + '" data-r="0.9">🔊 Nghe</button><button class="btn sm" data-act="sh-play" data-i="' + i + '" data-r="0.6">🐢 Chậm</button><button class="btn sm pri" data-act="sh-mic" data-i="' + i + '" id="shm' + i + '">🎤 Đọc theo</button></div><div class="slot"></div></div>').join('') + '</div><div id="shres"></div>';
    LM.actions['sh-play'] = (el) => LM.tts.speak(set.lines[+el.dataset.i][0], { rate: +el.dataset.r });
    const grade = (i, said) => {
      const r = LM.diff(set.lines[i][0], said, jp); best[i] = Math.max(best[i] || 0, r.score);
      $('.q[data-s="' + i + '"] .slot').innerHTML = '<div class="why ' + (r.score >= 0.8 ? 'ok' : r.score >= 0.5 ? '' : 'bad') + '"><b>' + Math.round(r.score * 100) + '%</b> — ' + r.html + '<div class="small muted mt">Bạn nói: ' + esc(said || '(không nghe thấy)') + '</div></div>';
      const n = best.filter((x) => x != null).length;
      if (n === set.lines.length) { const good = best.filter((x) => x >= 0.7).length; if (!set._rec) { set._rec = 1; LM.record({ skill: 'speaking', ref: 'sh-' + set.id, title: 'Shadowing: ' + set.title, level: set.level, score: good, total: set.lines.length, tags: { ['shadow-' + set.id]: [good, set.lines.length] } }); S().speaking.push({ t: Date.now(), label: 'Shadow ' + Math.round((best.reduce((a, b) => a + b, 0) / best.length) * 100) + '%' }); LM.Store.save(); } $('#shres').innerHTML = '<div class="card mt"><h2>Hoàn thành! Độ khớp trung bình ' + Math.round((best.reduce((a, b) => a + b, 0) / best.length) * 100) + '%</h2><p class="muted">' + good + '/' + set.lines.length + ' câu đạt ≥70%. Đã lưu vào phân tích.</p></div>'; }
    };
    LM.actions['sh-mic'] = (el) => {
      const i = +el.dataset.i;
      if (!LM.rec.ok()) { const sc = prompt('Tự chấm (0–100%): bạn đọc giống mẫu đến đâu?', '70'); if (sc != null) { best[i] = Math.min(1, Math.max(0, +sc / 100)); $('.q[data-s="' + i + '"] .slot').innerHTML = '<div class="why">Tự chấm: ' + Math.round(best[i] * 100) + '%</div>'; if (best.filter((x) => x != null).length === set.lines.length) grade(i, set.lines[i][0]); } return; }
      if (ctl && cur === i) { ctl.stop(); return; }
      if (ctl) ctl.stop(); LM.tts.stop(); cur = i; el.textContent = '⏹ Dừng'; el.classList.add('bad');
      ctl = LM.rec.start({ lang: LM.cfg.recLang, onEnd: (t) => { el.textContent = '🎤 Đọc theo'; el.classList.remove('bad'); ctl = null; cur = -1; grade(i, t); }, onError: (e) => { LM.toast('Mic lỗi: ' + e + ' (hãy cho phép dùng micro)'); } });
    };
    LM.cleanup = () => { if (ctl) ctl.stop(); };
  }
  LM.speakingRunner = (root, task, o = {}) => {
    const cfg = LM.cfg; const qs = task.qs; let qi = 0; const res = []; let ctl = null, t0 = 0, listening = false; const isP2 = task.part === 'Part 2';
    function draw() {
      const q = qs[qi]; const hasRec = LM.rec.ok();
      root.innerHTML = (o.noHead ? '' : '<a href="#/speaking">← Luyện nói</a>') + '<div class="row between mt"><h1>' + esc(task.title) + '</h1><div class="row"><span class="chip">' + esc(task.part) + '</span>' + LM.lvBadge(task.level) + '</div></div><div class="card"><div class="row between"><span class="chip">Câu ' + (qi + 1) + '/' + qs.length + '</span><button class="btn sm" data-act="sp-ask">🔊 Nghe giám khảo hỏi</button></div><h2 class="mt ' + (cfg.jp ? 'jp-text' : '') + '">' + q.q + '</h2>' + (q.cue ? '<ul class="' + (cfg.jp ? 'jp-text' : '') + '">' + q.cue.map((c) => '<li>' + c + '</li>').join('') + '</ul>' : '') + (task.tips && !qi ? '<details><summary>💡 Gợi ý</summary><ul>' + task.tips.map((t) => '<li>' + t + '</li>').join('') + '</ul></details>' : '') + '</div><div class="card mt center">' + (isP2 ? '<div class="row" style="justify-content:center"><button class="btn" data-act="sp-prep">⏳ 1 phút chuẩn bị</button><span class="timer" id="spprep">01:00</span></div><hr style="border:0;border-top:1px dashed var(--line);margin:14px 0">' : '') + '<button class="mic" id="spmic" data-act="sp-mic">🎤</button><div class="muted small mt" id="sphint">' + (hasRec ? 'Bấm mic để bắt đầu nói, bấm lần nữa để dừng' : 'Trình duyệt không có nhận diện giọng – bấm để bấm giờ, nói to, rồi gõ lại ý chính bên dưới') + '</div><div class="timer mt" id="sptm">00:00</div></div><div class="card mt"><b>Nội dung bạn nói</b> <span class="muted small">(sửa lại cho đúng nếu máy nghe nhầm)</span><textarea class="big ' + (cfg.jp ? 'jp-text' : '') + '" id="sptx" style="min-height:140px" placeholder="Transcript sẽ hiện ở đây…"></textarea><div class="row mt"><button class="btn pri" data-act="sp-analyze">📊 Phân tích câu trả lời</button></div></div><div id="spres"></div>';
    }
    let tm = null; const startTimer = () => { t0 = Date.now(); clearInterval(tm); tm = setInterval(() => { const e = $('#sptm'); if (!e) return clearInterval(tm); e.textContent = LM.fmtTime((Date.now() - t0) / 1000); }, 500); };
    LM.actions['sp-ask'] = () => LM.tts.speak(qs[qi].ask || qs[qi].q.replace(/<[^>]+>/g, ''), { voice: 1 });
    LM.actions['sp-prep'] = () => { let s = 60; const e = $('#spprep'); const iv = setInterval(() => { s--; if (!$('#spprep')) return clearInterval(iv); e.textContent = LM.fmtTime(s); if (s <= 0) { clearInterval(iv); LM.toast('Hết giờ chuẩn bị – bắt đầu nói!'); } }, 1000); };
    LM.actions['sp-mic'] = () => {
      const b = $('#spmic');
      if (listening) { listening = false; clearInterval(tm); b.classList.remove('on'); if (ctl) ctl.stop(); return; }
      listening = true; b.classList.add('on'); startTimer(); LM.tts.stop();
      if (LM.rec.ok()) ctl = LM.rec.start({ lang: cfg.recLang, onText: (f, i) => { $('#sptx').value = (f + ' ' + i).trim(); }, onEnd: (t) => { listening = false; clearInterval(tm); const bb = $('#spmic'); if (bb) bb.classList.remove('on'); if (t && $('#sptx')) $('#sptx').value = t; }, onError: (e) => { LM.toast('Lỗi mic: ' + e + '. Hãy cho phép dùng micro.'); listening = false; b.classList.remove('on'); } });
    };
    LM.actions['sp-analyze'] = () => {
      const text = $('#sptx').value.trim(); const secs = Math.max(1, (Date.now() - t0) / 1000); if (cfg.count(text) < 3) { LM.toast('Chưa có nội dung để phân tích'); return; }
      const dur = t0 ? secs : 0; const q = qs[qi]; const r = cfg.analyzeSpeech(text, dur, Object.assign({ target: task.target }, q));
      const ok = r.checks.filter((c) => c.ok).length; res.push({ ok, total: r.checks.length, label: r.label });
      $('#spres').innerHTML = '<div class="card mt"><h2>Kết quả câu ' + (qi + 1) + ' · ' + esc(r.label) + '</h2><div class="grid g4">' + Object.entries(r.statLabels).map(([k, v]) => '<div class="card stat"><b>' + v + '</b><span>' + k + '</span></div>').join('') + '</div>' + r.checks.map((c) => '<div class="fb ' + (c.ok ? 'good' : 'warn') + '"><div>' + (c.ok ? '✅' : '⚠️') + '</div><div>' + c.label + '</div></div>').join('') + r.fb.map((f) => '<div class="fb ' + f[0] + '"><div>ℹ️</div><div>' + f[1] + '</div></div>').join('') + (q.sample ? '<details class="mt"><summary><b>📄 Câu trả lời mẫu (nghe & học theo)</b></summary><div class="card flat mt ' + (cfg.jp ? 'jp-text' : '') + '">' + LM.spk(q.sample) + esc(q.sample) + '</div></details>' : '') + '<div class="row mt">' + (qi < qs.length - 1 ? '<button class="btn pri" data-act="sp-next">Câu tiếp theo →</button>' : '<button class="btn pri" data-act="sp-end">Hoàn thành ✔</button>') + '</div></div>';
      $('#spres').scrollIntoView({ behavior: 'smooth' });
    };
    LM.actions['sp-next'] = () => { qi++; t0 = 0; listening = false; draw(); window.scrollTo(0, 0); };
    LM.actions['sp-end'] = () => {
      const ok = res.reduce((a, b) => a + b.ok, 0), total = res.reduce((a, b) => a + b.total, 0);
      if (!o.noRecord) LM.record({ skill: 'speaking', ref: task.id, title: task.title, level: task.level, score: ok, total, tags: { [task.id]: [ok, total] } });
      S().speaking.push({ t: Date.now(), label: task.part + ' ' + Math.round((ok / total) * 100) + '%' }); LM.Store.save();
      LM._sres = { ok, total, pct: total ? ok / total : 0 };
      if (o.onDone) return o.onDone(LM._sres);
      root.innerHTML = '<div class="card center"><h1>🎉 Hoàn thành!</h1><div class="score-ring" style="--p:' + LM.pct(ok, total) + ';margin:14px auto"><b>' + LM.pct(ok, total) + '%</b></div><p class="muted">Đạt ' + ok + '/' + total + ' tiêu chí tự động. Đã lưu vào phân tích.</p><div class="row" style="justify-content:center"><a class="btn" href="#/speaking/' + task.id + '" onclick="setTimeout(LM.route,0)">↻ Nói lại</a>' + LM.nextLink('speaking', task.id) + '</div></div>';
    };
    LM.cleanup = () => { clearInterval(tm); if (ctl) ctl.stop(); };
    draw();
  };
  LM.actions['lis-line'] = (el) => { const it = el.closest('.line'); const t = it.querySelector('.spk'); if (t) t.click(); };

  /* ================= MOCK ================= */
  LM.views.mock = (p, root) => {
    const cfg = LM.cfg;
    if (p[0] === 'run') return runMock(root, cfg.mocks.find((m) => m.id === p[1]), +p[2] || 1);
    const lv = Math.max(1, Math.round(LM.avgLevel()));
    root.innerHTML = '<h1>📝 Đề thi thử</h1><p class="muted">' + cfg.mockIntro + '</p><div class="card mb row"><label><b>Mức đề:</b> <select id="mlv">' + cfg.levels.map((l, i) => '<option value="' + (i + 1) + '" ' + (lv === i + 1 ? 'selected' : '') + '>' + l.short + ' – ' + l.name + '</option>').join('') + '</select></label><span class="muted small">Mặc định = cấp trung bình hiện tại của bạn. Đề được ghép ngẫu nhiên từ ngân hàng bài nên mỗi lần một khác.</span></div><div class="grid g2">' + cfg.mocks.map((m) => '<div class="card"><h2>' + m.name + '</h2><p class="muted">' + m.desc + '</p><div class="row between"><span class="chip">⏱ ~' + m.minutes + ' phút</span><button class="btn pri" data-act="mock-go" data-id="' + m.id + '">▶ Làm đề</button></div></div>').join('') + '</div>';
    LM.actions['mock-go'] = (el) => LM.go('#/mock/run/' + el.dataset.id + '/' + $('#mlv').value);
  };
  function runMock(root, def, lv) {
    if (!def) return; const steps = def.build(lv); const results = []; let i = 0;
    const adv = () => { if (LM.cleanup) { try { LM.cleanup(); } catch (e) {} LM.cleanup = null; } LM.tts.stop(); i++; window.scrollTo(0, 0); show(); };
    LM.actions['mock-next'] = adv; LM.actions['mock-skip'] = () => { results.push({ skill: steps[i].skill, label: steps[i].title, pct: 0, skipped: true }); adv(); };
    function show() {
      if (i >= steps.length) return end();
      const st = steps[i]; const stepper = '<div class="card flat mb"><div class="row between"><b>' + esc(def.name) + '</b><span class="chip">Phần ' + (i + 1) + '/' + steps.length + ': ' + esc(st.title) + '</span><button class="btn sm" data-act="mock-skip">Bỏ qua phần này</button></div><div class="prog mt"><i style="width:' + (i / steps.length) * 100 + '%"></i></div></div>';
      root.innerHTML = stepper + '<div id="mstep"></div>'; const r = $('#mstep'); const nxt = '<button class="btn pri" data-act="mock-next">Tiếp tục →</button>';
      const push = (x) => results.push(Object.assign({ skill: st.skill, label: st.title }, x));
      if (st.kind === 'pool') LM.quiz(r, { items: st.items, mode: 'all', minutes: st.minutes, skill: st.skill, ref: 'mock-' + st.skill, title: st.title, level: lv, footer: nxt, noMistake: false, onDone: (x) => push({ pct: x.pct, score: x.score, total: x.total }) });
      else if (st.kind === 'listening') LM.listeningPlayer(r, st.item, { noHead: true, maxPlays: st.maxPlays || 2, footer: nxt, minutes: st.minutes, hint: 'Đề thi: chỉ được nghe ' + (st.maxPlays || 2) + ' lần.', onDone: (x) => push({ pct: x.pct, score: x.score, total: x.total }) });
      else if (st.kind === 'reading') LM.readingPlayer(r, st.item, { noHead: true, footer: nxt, minutes: st.minutes, onDone: (x) => push({ pct: x.pct, score: x.score, total: x.total }) });
      else if (st.kind === 'writing') LM.writingEditor(r, st.task, { noHead: true, minutes: st.minutes, footer: nxt, onDone: (x) => push({ pct: x.ok / x.total, est: x.est, estNum: x.estNum }) });
      else if (st.kind === 'speaking') LM.speakingRunner(r, st.task, { noHead: true, noRecord: false, onDone: (x) => { push({ pct: x.pct }); adv(); } });
    }
    function end() {
      const sum = def.summary(results, lv); const s = S();
      s.mocks.push({ t: Date.now(), name: def.name, level: lv, summary: sum.text, results: results.map((r) => ({ skill: r.skill, pct: r.pct })) }); LM.markDay('mock'); LM.Store.save(true);
      root.innerHTML = '<div class="card"><h1>🏁 Kết quả: ' + esc(def.name) + '</h1>' + sum.html + '<div class="row mt"><a class="btn pri" href="#/analysis">📊 Xem phân tích</a><a class="btn" href="#/mock">Làm đề khác</a><a class="btn" href="#/dashboard">Tổng quan</a></div></div>';
    }
    show();
  }
})();
