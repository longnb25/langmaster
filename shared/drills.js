/* Luyện từ vựng nhiều dạng: gõ từ, điền vào câu, xếp chữ cái, nghe & gõ, tổng hợp */
(function () {
  'use strict';
  const LM = window.LM; const { $, esc } = LM; const S = LM.S;
  const isJp = () => LM.cfg.jp;
  const toHira = (s) => [...s].map((c) => { const k = c.charCodeAt(0); return k >= 0x30a1 && k <= 0x30f6 ? String.fromCharCode(k - 0x60) : c; }).join('');
  const JPS = 'jp-text';
  const why = (c) => '<b class="' + (isJp() ? JPS : '') + '">' + esc(c.f) + '</b>' + (c.r ? ' (' + esc(c.r) + ')' : '') + ' = ' + esc(c.b) + (c.ex ? '<br><i class="' + (isJp() ? JPS : '') + '">' + esc(c.ex) + '</i>' + (c.exb ? ' – ' + esc(c.exb) : '') : '');
  const hintEn = (f) => [...f].map((ch, i) => (i === 0 ? ch : /[A-Za-z]/.test(ch) ? '_' : ch)).join(' ');
  const base = (e, extra) => Object.assign({ tag: e.d.id, _title: e.d.title, _cid: e.id }, extra);

  const distract = (e, key, samePos) => { const g = e.c[key]; const pool = []; const cand = LM.shuffle(e.d.cards.filter((x, k) => k !== e.i && x[key] && x[key] !== g)); if (samePos && e.c.r) { cand.sort((a, b) => (b.r === e.c.r) - (a.r === e.c.r)); } cand.forEach((x) => { if (pool.length < 3 && !pool.includes(x[key])) pool.push(x[key]); }); return pool.length === 3 ? pool : null; };
  // các đáp án gõ chấp nhận được cho thẻ tiếng Nhật
  function jpAnswers(e) {
    const c = e.c; const k = e.d.kind;
    if (k === 'kana') return c.b.split(/[\s()]+/).filter(Boolean);
    if (!c.r) return null;
    if (k === 'kanji') { const out = []; c.r.split('・').forEach((p) => { out.push(p.replace(/[（(].*?[）)]/g, ''), p.replace(/[()（）]/g, '')); }); return [...new Set(out.concat(out.map(toHira)))].filter(Boolean); }
    return [...new Set([c.r, toHira(c.r), c.f])];
  }

  const makers = {
    type(e) {
      const c = e.c;
      if (!isJp()) return base(e, { type: 'fill', a: [c.f], q: 'Gõ từ/cụm tiếng Anh có nghĩa: <b>' + esc(c.b) + '</b> ' + (c.r ? '<span class="chip gray">' + esc(c.r) + '</span>' : '') + '<div class="muted small mt">Gợi ý: <code>' + esc(hintEn(c.f)) + '</code> (' + c.f.replace(/[^A-Za-z]/g, '').length + ' chữ cái)</div>', why: why(c), tts: c.f });
      const a = jpAnswers(e); if (!a) return null;
      if (e.d.kind === 'kana') return base(e, { type: 'fill', a, q: 'Gõ <b>romaji</b> của chữ <b class="jp-text" style="font-size:2em">' + esc(c.f) + '</b>', why: why(c), tts: c.f });
      return base(e, { type: 'fill', a, q: 'Gõ <b>cách đọc (hiragana)</b> của <b class="jp-text" style="font-size:1.5em">' + esc(c.f) + '</b><div class="muted small">Nghĩa: ' + esc(c.b) + '</div>', why: why(c), tts: c.f });
    },
    dictate(e) {
      const c = e.c;
      if (!isJp()) return base(e, { type: 'fill', a: [c.f], q: LM.spk(c.f) + ' <b>Nghe và gõ</b> từ bạn nghe được <div class="muted small mt">(' + c.f.replace(/[^A-Za-z]/g, '').length + ' chữ cái · nghĩa: ' + esc(c.b) + ')</div>', why: why(c) });
      const a = jpAnswers(e); if (!a) return null;
      return base(e, { type: 'fill', a, q: LM.spk(c.f) + ' <b>Nghe và gõ</b> ' + (e.d.kind === 'kana' ? 'romaji' : 'cách đọc (hiragana)') + ' của từ bạn nghe', why: why(c) });
    },
    cloze(e) {
      const c = e.c; if (!c.ex) return null;
      if (!isJp()) {
        let m = null; if (/^[A-Za-z]+$/.test(c.f)) { const stem = c.f.length > 4 ? c.f.slice(0, c.f.length - 2) : c.f; m = c.ex.match(new RegExp('\\b' + stem + '[a-z]*', 'i')); } else { const i = c.ex.toLowerCase().indexOf(c.f.toLowerCase()); if (i >= 0) m = [c.ex.substr(i, c.f.length)]; }
        if (!m) return null;
        return base(e, { type: 'fill', a: [m[0], c.f], q: 'Điền từ còn thiếu vào câu:<div class="callout"><i>' + esc(c.ex.replace(m[0], '_______')) + '</i></div><div class="muted small">Nghĩa gợi ý: ' + esc(c.b) + ' · Chữ cái đầu: <b>' + esc(m[0][0]) + '</b></div>', why: why(c), tts: c.ex });
      }
      if (!c.ex.includes(c.f)) return null;
      const others = LM.shuffle(e.d.cards.filter((x) => x.f !== c.f && x.f.length > 0)).slice(0, 3).map((x) => x.f); if (others.length < 3) return null;
      const opts = LM.shuffle([c.f].concat(others));
      return base(e, { type: 'mcq', fix: 1, opts, a: opts.indexOf(c.f), q: '文の＿＿に入る言葉を選んでください。<div class="callout jp-text">' + esc(c.ex.replace(c.f, '＿＿')) + '</div><div class="muted small">意味: ' + esc(c.b) + '</div>', why: why(c) });
    },
    spell(e) {
      const c = e.c; if (isJp() || !/^[A-Za-z]{4,12}$/.test(c.f)) return null; const w = c.f.toLowerCase();
      return base(e, { type: 'ord', join: '', words: [...w], a: w, q: 'Sắp xếp các chữ cái thành từ có nghĩa “<b>' + esc(c.b) + '</b>”', why: why(c), tts: c.f });
    },
    f2b(e) { if (e.d.cards.length < 4) return null; return Object.assign(LM.cardQuiz(e.d, [e.i], 'f2b')[0], { _cid: e.id }); },
    f2r(e) { if (!isJp() || !e.c.r || e.d.kind === 'kana' || e.d.cards.length < 4) return null; return Object.assign(LM.cardQuiz(e.d, [e.i], 'f2r')[0], { _cid: e.id }); },
    b2f(e) { if (e.d.cards.length < 4) return null; return Object.assign(LM.cardQuiz(e.d, [e.i], 'b2f')[0], { _cid: e.id }); },
    listen(e) { if (e.d.cards.length < 4) return null; return Object.assign(LM.cardQuiz(e.d, [e.i], 'listen')[0], { _cid: e.id }); },
    listenMean(e) {
      const c = e.c; const o = distract(e, 'b'); if (!o) return null; const opts = LM.shuffle([c.b].concat(o));
      return base(e, { type: 'mcq', opts, a: opts.indexOf(c.b), q: LM.spk(c.f) + ' <b>Nghe và chọn nghĩa</b> của từ bạn vừa nghe', why: why(c) });
    },
    clozeM(e) {
      const c = e.c; if (!c.ex || e.d.kind === 'kana') return null; let blank = null;
      if (isJp()) { if (!c.ex.includes(c.f)) return null; blank = c.ex.replace(c.f, '＿＿'); } else { const m = c.ex.match(new RegExp('\\b' + c.f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i')); if (!m) return null; blank = c.ex.replace(m[0], '_______'); }
      const o = distract(e, 'f', true); if (!o) return null; const opts = LM.shuffle([c.f].concat(o));
      return base(e, { type: 'mcq', opts, a: opts.indexOf(c.f), q: (isJp() ? '文の＿＿に入る言葉を選んでください。' : 'Chọn từ điền vào chỗ trống:') + '<div class="callout ' + (isJp() ? JPS : '') + '">' + esc(blank) + '</div><div class="muted small">' + (isJp() ? '意味: ' : 'Nghĩa gợi ý: ') + esc(c.b) + '</div>', why: why(c), tts: c.ex });
    },
    exMean(e) {
      const c = e.c; if (!c.ex || e.d.kind === 'kana') return null; let hl = null;
      if (isJp()) { if (!c.ex.includes(c.f)) return null; hl = c.ex.replace(c.f, '<b>' + esc(c.f) + '</b>'); } else { const m = c.ex.match(new RegExp('\\b' + c.f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[a-z]*', 'i')); if (!m) return null; hl = esc(c.ex).replace(esc(m[0]), '<b>' + esc(m[0]) + '</b>'); }
      const o = distract(e, 'b'); if (!o) return null; const opts = LM.shuffle([c.b].concat(o));
      return base(e, { type: 'mcq', opts, a: opts.indexOf(c.b), q: 'Trong câu: <div class="callout ' + (isJp() ? JPS : '') + '">' + hl + '</div>từ <b>in đậm</b> có nghĩa là gì?', why: why(c), tts: c.ex });
    },
    r2f(e) {
      const c = e.c; if (!isJp() || !c.r || e.d.kind === 'kana' || c.r === c.f) return null; const o = distract(e, 'f'); if (!o) return null; const opts = LM.shuffle([c.f].concat(o));
      return base(e, { type: 'mcq', opts, a: opts.indexOf(c.f), q: 'Chữ/từ nào đọc là <b class="jp-text" style="font-size:1.3em">' + esc(c.r) + '</b> (' + esc(c.b) + ')?', why: why(c) });
    },
    ordEx(e) {
      const c = e.c; if (isJp() || !c.ex) return null; const f = c.ex.replace(/[.!?]+$/, ''); const w = f.split(/\s+/); if (w.length < 3 || w.length > 11) return null;
      return base(e, { type: 'ord', words: w, a: f, q: 'Sắp xếp các từ thành câu ví dụ của “<b>' + esc(c.f) + '</b>” (' + esc(c.b) + ')', why: why(c), tts: c.ex });
    },
    mcq(e) {
      const c = e.c; if (e.d.cards.length < 4) return null;
      const dir = isJp() ? (c.r && e.d.kind !== 'kana' ? 'f2r' : 'f2b') : Math.random() < 0.5 ? 'f2b' : 'b2f';
      const it = LM.cardQuiz(e.d, [e.i], dir)[0]; return Object.assign(it, { _cid: e.id });
    },
  };
  const MIX = ['type', 'cloze', 'mcq', 'dictate', 'spell', 'type', 'cloze'];
  const score = (e) => { const x = S().srs[e.id]; let s = Math.random(); if (!x) s += 1.5; else { if (x.due <= LM.today()) s += 3; if (x.lapses) s += 1; } return s; };

  LM.drill = {
    modes: { type: '⌨️ Gõ từ', cloze: '✍️ Điền vào câu', spell: '🔤 Xếp chữ cái', dictate: '🎧 Nghe & gõ', mix: '🎲 Tổng hợp' },
    run(root, decks, mode, title, global) {
      const N = 15; let entries = [];
      decks.forEach((d) => d.cards.forEach((c, i) => entries.push({ d, i, c, id: LM.cid(d, i) })));
      entries = entries.map((e) => [score(e), e]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
      const items = [];
      for (const e of entries) {
        if (items.length >= N) break;
        let it = null;
        if (mode === 'mix') { const order = LM.shuffle(MIX); for (const m of order) { it = makers[m](e); if (it) break; } } else it = makers[mode](e);
        if (it) items.push(it);
      }
      const label = LM.drill.modes[mode] || mode; const back = global ? '#/cards' : '#/cards/' + decks[0].id;
      if (!items.length) { root.innerHTML = '<a href="' + back + '">← Quay lại</a><div class="card center mt"><h3>Dạng này chưa dùng được với bộ thẻ này</h3><p class="muted">Ví dụ: “Điền vào câu” cần thẻ có câu ví dụ chứa từ; “Xếp chữ cái” chỉ dành cho từ tiếng Anh đơn.</p></div>'; return; }
      root.innerHTML = '<a href="' + back + '">← ' + esc(title) + '</a><h1 class="mt">' + label + '</h1><p class="muted small">' + items.length + ' câu · làm đúng → thẻ giãn cách xa hơn; sai → thẻ hiện lại sớm. ' + (mode === 'type' || mode === 'dictate' ? 'Gõ đúng chính tả để được tính điểm.' : '') + '</p><div id="qz"></div>';
      LM.quiz($('#qz'), { items, mode: 'step', skill: 'vocab', ref: (global ? 'all' : decks[0].id) + '#' + mode, title: title + ' – ' + label, level: global ? LM.level('vocab') : decks[0].level, tag: decks[0].id,
        footer: '<a class="btn pri" href="#/cards/' + (global ? '_due' : decks[0].id) + '/' + mode + '" onclick="setTimeout(LM.route,0)">↻ Bộ câu mới</a><a class="btn" href="' + back + '">Về bộ thẻ</a>',
        onDone(res) { res.details.forEach((d) => { const it = d.item; if (!it._cid) return; const wasNew = !S().srs[it._cid]; LM.srs.rate(it._cid, d.ok ? 2 : 0); if (wasNew) { const t = LM.today(); S().newSeen[t] = (S().newSeen[t] || 0) + 1; } }); LM.Store.save(); } });
    },
  };

  const GROUPS = { ORD: ['spell', 'ordEx'], TYPE: ['type', 'dictate', 'cloze'], MCQ: ['f2b', 'b2f', 'listen', 'listenMean', 'clozeM', 'exMean', 'f2r', 'r2f'] };
  const QUOTA = { ORD: 4, TYPE: 8, MCQ: 8 };
  const entriesOf = (d) => d.cards.map((c, i) => ({ d, i, c, id: LM.cid(d, i) }));
  const build = (e, kind, seed) => LM.withSeed(seed + ':' + kind + ':' + e.i, () => { try { return makers[kind](e); } catch (err) { return null; } });
  // 10 đề: mỗi đề 20 mục (thẻ, dạng) – không mục nào lặp lại ở đề khác; thẻ nào cũng gặp ở nhiều dạng khác nhau
  LM.drill.plan = (d) => {
    const ver = LM.examVersion('V' + d.id); const seed = 'V' + d.id + 'v' + ver; const ents = entriesOf(d);
    return LM.withSeed(seed + ':plan', () => {
      const pairs = []; ents.forEach((e) => Object.keys(GROUPS).forEach((g) => GROUPS[g].forEach((k) => { if (build(e, k, seed)) pairs.push({ i: e.i, k, g, r: Math.random() }); })));
      const eff = Math.min(20, Math.floor(pairs.length / 10)); const used = {}, kUsed = {}; const exams = [];
      for (let n = 0; n < 10; n++) {
        const have = new Set(), pick = [];
        const take = (g, cnt, relax) => { for (let t = 0; t < cnt && pick.length < eff; t++) { const c = pairs.filter((p) => !p.u && (!g || p.g === g) && (relax || !have.has(p.i))).sort((a, b) => (used[a.i] || 0) * 1.2 + (kUsed[a.k] || 0) * 0.6 + a.r - ((used[b.i] || 0) * 1.2 + (kUsed[b.k] || 0) * 0.6 + b.r))[0]; if (!c) break; c.u = 1; have.add(c.i); used[c.i] = (used[c.i] || 0) + 1; kUsed[c.k] = (kUsed[c.k] || 0) + 1; pick.push(c); } };
        Object.keys(QUOTA).forEach((g) => take(g, Math.round((QUOTA[g] * eff) / 20)));
        take(null, eff - pick.length); take(null, eff - pick.length, true); exams.push(LM.shuffle(pick));
      }
      return { exams, eff, pairs: pairs.length, seed };
    });
  };
  LM.drill.exam = (root, d, n) => {
    n = Math.min(10, Math.max(1, n || 1)); const pl = LM.drill.plan(d); const ents = entriesOf(d);
    const items = (pl.exams[n - 1] || []).map((p) => build(ents[p.i], p.k, pl.seed)).filter(Boolean);
    root.innerHTML = '<a href="#/cards/' + d.id + '">← ' + esc(d.title) + '</a><h1 class="mt">Đề ' + n + '/10 · ' + esc(d.title) + '</h1><div class="tabs">' + Array.from({ length: 10 }, (_, i) => '<button class="' + (i + 1 === n ? 'on' : '') + '" data-act="go" data-h="#/cards/' + d.id + '/test/' + (i + 1) + '">Đề ' + (i + 1) + '</button>').join('') + '</div><p class="muted small">' + items.length + ' câu · mỗi đề trộn <b>gõ · sắp xếp · trắc nghiệm</b>, 10 đề không có câu nào trùng nhau (' + pl.pairs + ' câu trong ngân hàng) · Enter = kiểm tra / câu tiếp · 1–4 chọn đáp án.</p><div class="row mb"><button class="btn sm" data-act="new-vexams" data-id="' + d.id + '">🔄 Làm mới bộ đề</button></div><div id="qz"></div>';
    LM.actions.go = (el) => LM.go(el.dataset.h);
    LM.actions['new-vexams'] = (el) => { LM.newExamVersion('V' + el.dataset.id); LM.toast('Đã tạo bộ 10 đề từ vựng mới'); LM.route(); };
    LM.quiz($('#qz'), { items, mode: 'step', skill: 'vocab', ref: d.id + '#t' + n, title: d.title + ' (Đề ' + n + ')', level: d.level, tag: d.id,
      footer: (n < 10 ? '<a class="btn pri" href="#/cards/' + d.id + '/test/' + (n + 1) + '">Đề ' + (n + 1) + ' →</a>' : '') + '<a class="btn" href="#/cards/' + d.id + '/test/' + n + '" onclick="setTimeout(LM.route,0)">↻ Làm lại</a><a class="btn" href="#/cards/' + d.id + '">Về bộ thẻ</a>',
      onDone(res) { res.details.forEach((x) => { const it = x.item; if (!it._cid) return; const wasNew = !S().srs[it._cid]; LM.srs.rate(it._cid, x.ok ? 2 : 0); if (wasNew) { const t = LM.today(); S().newSeen[t] = (S().newSeen[t] || 0) + 1; } }); const dn = S().done.vocab = S().done.vocab || {}; const o2 = dn[d.id] || { best: 0, last: 0, n: 0 }; o2.best = Math.max(o2.best, res.pct); o2.last = res.pct; o2.n++; dn[d.id] = o2; LM.Store.save(); } });
  };
  // lấy mẫu câu từ vựng cho đề ôn tổng hợp
  LM.drill.sample = (decks, n) => {
    const ents = []; decks.forEach((d) => d.cards.forEach((c, i) => ents.push({ d, i, c, id: LM.cid(d, i) })));
    const all = Object.keys(GROUPS).flatMap((g) => GROUPS[g]); const out = []; const used = new Set();
    LM.shuffle(ents).map((e) => [score(e), e]).sort((a, b) => b[0] - a[0]).forEach(([, e]) => { if (out.length >= n || used.has(e.id)) return; for (const k of LM.shuffle(all)) { let it = null; try { it = makers[k](e); } catch (err) { it = null; } if (it) { it._sec = 'vocab'; out.push(it); used.add(e.id); break; } } });
    return out;
  };

  LM.deckTiles = (d, root) => {
    const g = root.querySelector('.grid.g3.mt'); if (!g) return; const k = d.kind; const jp = isJp();
    const T = (href, t, s) => '<a class="card item" href="#/cards/' + d.id + '/' + href + '" style="display:block"><h3>' + t + '</h3><div class="muted small">' + s + '</div></a>';
    let h = T('study', '🃏 Học thẻ (SRS)', 'Lật thẻ, tự chấm mức nhớ');
    h += T('type', '⌨️ Gõ từ', k === 'kana' ? 'Nhìn chữ, gõ romaji' : jp ? 'Nhìn từ, gõ cách đọc' : 'Nhìn nghĩa, gõ từ tiếng Anh');
    if (k !== 'kana') h += T('cloze', '✍️ Điền vào câu', 'Điền từ còn thiếu trong câu ví dụ');
    if (!jp) h += T('spell', '🔤 Xếp chữ cái', 'Ghép chữ cái thành từ đúng');
    h += T('dictate', '🎧 Nghe & gõ', 'Nghe phát âm rồi gõ lại');
    h += T('mix', '🎲 Luyện tổng hợp', '15 câu trộn mọi dạng');
    h += T('quiz', '📝 Trắc nghiệm', '12 câu chọn đáp án');
    h += T('listen', '🎧 Nghe & chọn', 'Luyện tai với từng từ');
    h += T('list', '📋 Xem danh sách', 'Bảng tra nhanh');
    g.innerHTML = h;
    g.insertAdjacentHTML('afterend', '<div class="card mt"><h3>📝 10 đề kiểm tra (mỗi đề 20 câu)</h3><p class="muted small">Mỗi đề trộn gõ · sắp xếp · trắc nghiệm; mỗi từ gặp lại ở nhiều dạng khác nhau và không câu nào trùng giữa 10 đề.</p><div class="row">' + Array.from({ length: 10 }, (_, i) => { const dd = (S().done.vocab || {})[d.id + '#t' + (i + 1)]; return '<a class="btn ' + (dd ? 'ok' : 'pri') + '" href="#/cards/' + d.id + '/test/' + (i + 1) + '" >Đề ' + (i + 1) + (dd ? ' · ' + Math.round(dd.best * 100) + '%' : '') + '</a>'; }).join('') + '</div></div>');
  };
})();
