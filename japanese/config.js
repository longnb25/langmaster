/* 日本語マスター – cấu hình JLPT N2, lộ trình 52 tuần, bộ phân tích, đề thi thử */
(function () {
  'use strict';
  const LM = window.LM; const S = LM.S; const esc = LM.esc;
  const strip = (t) => String(t).replace(/[\s　。、！？!?「」『』（）()・,.\-—…]/g, '');
  const count = (t) => [...strip(t)].length;
  const sentencesOf = (t) => String(t).split(/(?<=[。！？!?\n])/).map((x) => x.trim()).filter((x) => x.length > 1);
  const CONN = ['それから', 'そして', 'しかし', 'また', 'さらに', 'ところが', 'だから', 'そのため', 'したがって', 'つまり', '一方', '例えば', 'たとえば', '確かに', 'なぜなら', 'それで', 'でも', 'それに', 'ただし', 'このように', 'まず', '次に', '最後に', 'そこで', 'それでも', 'もっとも', 'すると', 'ところで', '一方で', 'その結果', 'ところが'];
  const FILLERS = ['えーと', 'えっと', 'ええと', 'あのう', 'あの', 'なんか', 'まあ', 'そのー'];
  const PATTERNS = [
    [3, 'ように（目的/変化）', /ように/], [3, 'ことにする/ことになる', /ことに(する|なる|した|なった|します|なります)/], [3, 'ために', /ために/], [3, 'ばかり/たばかり', /ばかり/], [3, 'わけだ/わけではない', /わけ(だ|です|では|が)/], [3, 'はずだ', /はず(だ|です|が|は)/], [3, '受身・使役', /(られる|される|られた|された|させる|させた|られます|されます)/], [3, 'たら・ば・と・なら', /(たら|なら|れば|ければ)/],
    [4, 'に違いない', /に違いない|に違いありません/], [4, 'わけにはいかない', /わけにはいかない|わけにはいきません/], [4, 'にもかかわらず', /にもかかわらず/], [4, 'を通じて/を通して', /を通(じて|して)/], [4, 'ざるを得ない', /ざるを得(ない|ません)/], [4, 'に対して', /に対(して|する)/], [4, 'ものの', /ものの/], [4, 'かねない', /かねない/], [4, 'にとって', /にとって/], [4, 'について', /について/], [4, 'に関して', /に関(して|する)/], [4, 'ながらも', /ながらも/], [4, 'ことはない', /ことはない/], [4, 'がちだ', /がち(だ|です|な|で)/], [4, 'とはいえ', /とはいえ/],
  ];
  function analyzeWriting(text, task) {
    const n = count(text); const sents = sentencesOf(text); const fb = []; const checks = [];
    const kanji = (text.match(/[一-龯]/g) || []).length; const kr = n ? kanji / n : 0;
    let polite = 0, plain = 0; sents.forEach((s) => { const e = s.replace(/[。！？!?」』）)\s]+$/g, ''); if (/(です|ます|ました|ません|ましょう|でした|でしょう|ください|ませんか|ですか|ますか)$/.test(e)) polite++; else plain++; });
    const mixed = polite > 0 && plain > 0 && task.id !== 'free';
    const conns = CONN.filter((c) => text.includes(c)); const uconns = [...new Set(conns)];
    const level = task.level || 1; const found = PATTERNS.filter((p) => p[2].test(text) && p[0] <= Math.max(3, level + 1));
    const half = (text.match(/[.,]/g) || []).length;
    let rep = 0, run = 1, last = ''; sents.forEach((s) => { const e = s.slice(-4); if (e === last) { run++; if (run === 3) rep++; } else run = 1; last = e; });
    const longS = sents.filter((s) => s.length > 90);
    if (mixed) fb.push(['bad', 'Văn phong <b>lẫn lộn</b>: ' + polite + ' câu lịch sự (です・ます) và ' + plain + ' câu thể thường (だ・である). Trong một bài chỉ nên dùng một thể. Bài thi/email → です・ます; luận văn → だ・である.']);
    else if (n > 20) fb.push(['good', 'Văn phong nhất quán (' + (polite >= plain ? 'です・ます' : 'だ・である') + ').']);
    if (half) fb.push(['warn', 'Bạn dùng dấu <b>.</b> hoặc <b>,</b> kiểu Latin (' + half + ' chỗ). Trong tiếng Nhật dùng <b>。</b> và <b>、</b>.']);
    if (rep) fb.push(['warn', 'Có ' + rep + ' đoạn nhiều câu liên tiếp có cùng đuôi câu (ví dụ “…です。…です。…です。”). Hãy đa dạng: ～と思います / ～ではないでしょうか / ～ということです.']);
    if (longS.length) fb.push(['warn', 'Có câu rất dài (>90 chữ). Hãy tách thành 2 câu để dễ đọc và ít sai.']);
    if (n > 60 && kr < 0.12 && level >= 2) fb.push(['warn', 'Tỉ lệ kanji thấp (' + Math.round(kr * 100) + '%). Bài ở trình độ này nên dùng kanji nhiều hơn (khoảng 20–35%).']); else if (n > 60 && kr > 0.5) fb.push(['info', 'Tỉ lệ kanji khá cao (' + Math.round(kr * 100) + '%) – kiểm tra lại cho dễ đọc.']);
    fb.push(['info', uconns.length ? '<b>Từ nối đã dùng (' + uconns.length + '):</b> ' + uconns.join('、') + '.' : 'Chưa dùng từ nối. Thử: <b>まず、次に、しかし、そのため、例えば、さらに、つまり</b>.']);
    fb.push(['info', '<b>Mẫu ngữ pháp trình độ N3–N2 đã dùng (' + found.length + '):</b> ' + (found.length ? found.map((f) => f[1]).join(' · ') : 'chưa có') + '.' + (level >= 3 ? '<br><span class="small muted">Gợi ý thêm: ' + PATTERNS.filter((p) => !found.includes(p) && p[0] <= level + 1).slice(0, 3).map((p) => p[1]).join('、') + '</span>' : '')]);
    checks.push({ label: 'Văn phong nhất quán (không lẫn です・ます với だ)', ok: !mixed });
    checks.push({ label: 'Dùng đúng dấu câu 。、', ok: half === 0 });
    if (n >= 100) checks.push({ label: 'Có ≥ 2 từ nối khác nhau', ok: uconns.length >= 2, hint: 'まず／次に／しかし／そのため／例えば' });
    if (level >= 3) checks.push({ label: 'Dùng ≥ 2 mẫu ngữ pháp N3–N2', ok: found.length >= 2, hint: 'Xem lại các bài ngữ pháp cấp ' + LM.lvLabel(level) });
    return { stats: { chars: n, sentences: sents.length }, statLabels: { 'Số chữ': n, 'Số câu': sents.length, 'Tỉ lệ kanji': Math.round(kr * 100) + '%', 'Từ nối': uconns.length, 'Mẫu ngữ pháp': found.length }, checks, fb, est: '', estNum: 0 };
  }
  function analyzeSpeech(text, secs, q) {
    const n = count(text); const t = text; let fills = 0; FILLERS.forEach((f) => (fills += t.split(f).length - 1)); const cps = secs >= 6 ? Math.round(n / secs) : null; const sents = sentencesOf(text); const target = q.target || 40;
    const polite = /(です|ます|でした|ました)/.test(t);
    const checks = [{ label: 'Trả lời đủ dài (≥ ' + target + ' chữ)', ok: n >= target }, { label: 'Nói từ 2 câu trở lên / có lý do', ok: sents.length >= 2 || /(から|ので|ため)/.test(t) }, { label: 'Ít từ đệm (えーと、あの… ≤ 3 lần)', ok: fills <= 3 }, { label: 'Dùng thể lịch sự です・ます', ok: polite }];
    const fb = []; if (fills > 3) fb.push(['warn', 'Từ đệm nhiều (' + fills + '). Thay bằng ngừng một nhịp ngắn hoặc “そうですね…”.']);
    if (cps && cps < 3) fb.push(['warn', 'Tốc độ khá chậm (' + cps + ' chữ/giây). Người Nhật nói tự nhiên ~5–7 chữ/giây; hãy luyện shadowing.']);
    if (!/(から|ので|ため|けど|が、)/.test(t)) fb.push(['info', 'Thêm lý do: <b>～からです／～ので</b> để câu trả lời thuyết phục hơn.']);
    if (!fb.length) fb.push(['good', 'Câu trả lời ổn! Nghe câu mẫu để học cách diễn đạt.']);
    return { stats: { chars: n }, statLabels: { 'Số chữ': n, 'Chữ/giây': cps || '–', 'Từ đệm': fills }, checks, fb, label: n + ' chữ' };
  }

  /* ---------- Lộ trình ---------- */
  const roadmap = [
    { name: 'Hiragana & Katakana', lv: 1, goal: 'Đọc – nghe được toàn bộ bảng chữ cái; chào hỏi cơ bản.', milestone: 'Nhận mặt chữ 100% Hiragana + Katakana, đạt ≥ 80% đề mini N5.', weeks: ['<b>Test xếp lớp</b> · Học Hiragana hàng あ–な bằng thẻ + nghe · Chào hỏi.', 'Hiragana hàng は–ん + dakuten (が・ざ…) · です／ではありません.', 'Katakana (cả bảng) + từ mượn (コーヒー、ホテル) · Số đếm.', 'Âm ghép (きゃ、しゃ…), âm ngắt っ, trường âm · Ôn tháng 1.'] },
    { name: 'Nền tảng N5 (1)', lv: 1, goal: 'Dùng trợ từ cơ bản, chia động từ ます, ~100 từ đầu tiên.', milestone: 'Đề mini N5 ≥ 70%.', weeks: ['Trợ từ は・が・を・に・で · Từ vựng N5 (1).', 'Động từ ます形 · Hôm nay/ngày mai/ngày hôm qua · Nghe hội thoại ngắn.', 'て形 và ～てください、～ています · Kanji N5 (1).', 'ない形・た形、～たい · Ôn tháng 2 + đề mini.'] },
    { name: 'Hoàn thiện N5 & vào N4', lv: 2, goal: 'Nói/viết được câu phức đơn giản; điều kiện ～たら・と・ば・なら.', milestone: '<b>Đề mini N4</b> ≥ 65%.', weeks: ['<b>Câu điều kiện</b> ～たら・と (chương trọng tâm).', 'Câu điều kiện ～ば・なら · Kanji N5 (2) · Nghe: mua sắm.', 'Thể thông thường (普通形) · Từ vựng N4 (1).', 'Ôn tháng 3 · Viết 5 câu nhật ký.'] },
    { name: 'N4 chắc tay', lv: 2, goal: 'Bị động, sai khiến, phỏng đoán; đọc đoạn văn ngắn.', milestone: 'Đề mini N4 ≥ 75%.', weeks: ['<b>Thể bị động・sai khiến</b>.', 'そうだ・ようだ・らしい (phỏng đoán & truyền đạt).', 'Đọc đoạn văn N4 · Kanji N4 · Từ vựng N4 (2).', 'Viết email ngắn thể です・ます · Ôn tháng 4.'] },
    { name: 'Vào N3 – ngữ pháp mục đích/kết quả', lv: 3, goal: 'ように・ために・ことにする; thể thông thường trong văn viết.', milestone: 'Đọc hiểu bài N3 ngắn; đề mini N3 ≥ 60%.', weeks: ['ように・ために, ことにする・ことになる.', 'わけだ・はずだ・わけではない.', 'ところだ・ばかり・ついでに · Từ vựng N3 (1).', 'Kanji N3 (1) · Nghe tốc độ bình thường · Ôn tháng 5.'] },
    { name: 'N3 – Kính ngữ & đọc hiểu', lv: 3, goal: 'Kính ngữ cơ bản, đọc văn bản dài hơn.', milestone: 'Đọc bài N3 ~400 chữ trong 8 phút.', weeks: ['<b>敬語</b>: 尊敬語・謙譲語・丁寧語.', 'Từ vựng N3 (2) · Đọc bài báo ngắn.', 'Kanji N3 (2) · Viết 作文 150 chữ.', 'Ôn tháng 6 + đề mini N3.'] },
    { name: 'N3 hoàn thiện', lv: 3, goal: 'Luyện đề N3 theo giờ thi; nghe tập trung.', milestone: '<b>Mốc 6 tháng:</b> đề đầy đủ N3 ≥ 65% mỗi phần.', weeks: ['Luyện nghe 聴解: câu hỏi nhiều bước.', 'Luyện đọc: tìm thông tin trong bảng biểu.', 'Ngữ pháp N3 tổng ôn · Sổ lỗi sai.', '<b>Đề thi thử đầy đủ N3</b> · Phân tích điểm yếu · Chỉnh kế hoạch nửa sau.'] },
    { name: 'Cầu nối N3 → N2', lv: 4, goal: 'Mẫu ngữ pháp N2 đầu tiên: に違いない、わけにはいかない.', milestone: 'Đề mini N2 (mức 4) ≥ 55%.', weeks: ['<b>に違いない・かもしれない・恐れがある</b>.', '<b>わけにはいかない・ざるを得ない</b>.', 'Từ vựng N2 (1) · Kanji N2 (1).', 'Đọc N2: bài bình luận ngắn · Ôn tháng 8.'] },
    { name: 'N2 – Ngữ pháp trọng tâm', lv: 4, goal: 'Nhượng bộ, đối lập, quan hệ: にもかかわらず・ものの・に対して.', milestone: 'Đề mini N2 ≥ 60%.', weeks: ['<b>にもかかわらず・ものの・くせに</b>.', '<b>に対して・について・を通じて・にとって</b>.', 'Từ vựng N2 (2) · Kanji N2 (2).', 'Nghe N2: hội thoại học thuật · Ôn tháng 9.', 'Đọc N2: bài dài 600 chữ · Đề mini.'] },
    { name: 'N2 – Mở rộng', lv: 4, goal: 'かねない・がちだ・気味; đọc nhanh, nghe chính xác.', milestone: '<b>Đề đầy đủ N2</b> lần đầu ≥ 50% mỗi phần.', weeks: ['<b>かねない・がちだ・気味・っぽい</b>.', 'に際して・に当たって・をはじめ・において.', 'Từ vựng N2 (3) · Đọc báo/NHK Easy.', 'Viết 作文 N2 (200 chữ) · Shadowing 15′/ngày.', '<b>Đề thi thử đầy đủ N2 #1</b>.'] },
    { name: 'N2 – Luyện đề', lv: 5, goal: 'Giữ nhịp 2 đề/tháng, sửa lỗi lặp.', milestone: 'Đề N2 ≥ 60% mỗi phần (đạt ≥ 90/180).', weeks: ['Phân tích đề #1 · Ôn từ vựng SRS.', 'ずにはいられない・ことだ・ものだ・べきだ.', 'Nghe 聴解: bẫy thông tin, nghe lại.', 'Đọc: 長文 tốc độ cao · Sổ lỗi sai.', '<b>Đề đầy đủ N2 #2</b>.'] },
    { name: 'N2 – Nước rút', lv: 5, goal: 'Đạt ngưỡng ổn định ≥ 65% để an toàn khi thi thật.', milestone: 'Sẵn sàng đăng ký thi JLPT N2 (tháng 7 hoặc 12).', weeks: ['Đề đầy đủ #3 + phân tích.', 'Ôn từ vựng/kanji yếu qua SRS · 聴解 hằng ngày.', 'Đề đầy đủ #4 · Chiến lược quản lý thời gian.', 'Ôn tổng lược ngữ pháp N2.', 'Giảm tải, ngủ đủ, ôn nhẹ trước kỳ thi.'] },
  ];

  const bandText = (pcts) => pcts.map((x) => Math.round(x)).join('/');
  const summary = (results, lv) => {
    const sec = { lang: [], read: [], listen: [] }; results.forEach((r) => { if (r.skipped) return; const k = r.skill === 'reading' ? 'read' : r.skill === 'listening' ? 'listen' : 'lang'; sec[k].push(r.pct); });
    const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null); const names = { lang: '言語知識（文字・語彙・文法）', read: '読解', listen: '聴解' };
    const sc = {}; let total = 0, ok = true, n = 0; Object.keys(sec).forEach((k) => { const a = avg(sec[k]); if (a != null) { sc[k] = Math.round(a * 60); total += sc[k]; n++; if (sc[k] < 19) ok = false; } });
    const rows = Object.keys(sc).map((k) => '<tr><td>' + names[k] + '</td><td>' + sc[k] + '/60</td><td>' + (sc[k] >= 19 ? '✅ vượt ngưỡng 19' : '⚠️ dưới ngưỡng 19') + '</td></tr>').join('');
    const scaled = n ? Math.round((total / (n * 60)) * 180) : 0; const pass = scaled >= 90 && ok;
    const text = 'Ước tính ' + scaled + '/180 (đề mức ' + LM.lvLabel(lv) + ')' + (lv >= 4 ? (pass ? ' – đạt ngưỡng N2 ✅' : ' – chưa đạt ngưỡng N2') : '');
    return { text, html: '<div class="callout ' + (pass && lv >= 4 ? 'ok' : '') + '"><b>' + text + '</b><br><span class="small">Quy đổi thô theo tỉ lệ đúng (mỗi phần /60, ngưỡng đạt N2: tổng ≥ 90/180 và mỗi phần ≥ 19). ' + (lv < 4 ? 'Đề mức thấp hơn N2: dùng để biết mình đã vững cấp đó chưa (≥ 80% là sẵn sàng lên cấp).' : 'Điểm JLPT thật dùng thang quy đổi (scaled score) nên chỉ mang tính tham khảo.') + '</span></div><table class="tbl"><tr><th>Phần</th><th>Điểm ước tính</th><th></th></tr>' + rows + '</table>' };
  };
  const pickItem = (skill, lv, avoid) => { const all = LM.data[skill].filter((x) => !avoid || !avoid.includes(x.id)); const near = all.filter((x) => Math.abs(x.level - lv) <= 1 && x.level <= lv); const pool = near.length ? near : all.filter((x) => x.level <= lv); return LM.pick(pool.length ? pool : all, 1)[0]; };
  const mocks = [
    { id: 'mini', name: 'Mini Test (≈ 40′)', desc: 'Ngữ pháp 12 câu + Từ vựng/Kanji 12 câu + 1 bài đọc + 1 bài nghe. Làm mỗi tuần để theo dõi.', minutes: 40, build: (lv) => [{ kind: 'pool', skill: 'grammar', title: '文法 (12 câu)', items: LM.poolGrammar(lv, 12), minutes: 10 }, { kind: 'pool', skill: 'vocab', title: '文字・語彙 (12 câu)', items: LM.poolCards(lv, 12, ['vocab', 'kanji'], 'f2r'), minutes: 8 }, { kind: 'reading', skill: 'reading', title: '読解', item: pickItem('reading', lv), minutes: 15 }, { kind: 'listening', skill: 'listening', title: '聴解', item: pickItem('listening', lv), maxPlays: 2 }], summary },
    { id: 'moji', name: '文字・語彙 30問 (≈ 20′)', desc: 'Đọc kanji, nghĩa từ – dạng câu hỏi phần 文字・語彙 của JLPT.', minutes: 20, build: (lv) => [{ kind: 'pool', skill: 'vocab', title: '文字・語彙 (30 câu)', items: LM.poolCards(lv, 30, ['vocab', 'kanji'], 'f2r'), minutes: 20 }], summary },
    { id: 'bunpo', name: 'Siêu ngữ pháp (≈ 25′)', desc: '25 câu trộn từ mọi bài ngữ pháp đã mở khoá, nhiều câu điều kiện ～たら・ば・と・なら.', minutes: 25, build: (lv) => { const qs = []; LM.data.grammar.filter((g) => g.level <= lv + 1).forEach((g) => g.quiz.forEach((q) => qs.push(Object.assign({ tag: g.id, _title: g.title }, q)))); return [{ kind: 'pool', skill: 'grammar', title: '文法 (25 câu)', items: LM.pick(qs, 25), minutes: 25 }]; }, summary },
    { id: 'full', name: 'Đề đầy đủ kiểu N2 rút gọn (≈ 100′)', desc: '言語知識 (ngữ pháp 20 + từ vựng 20) · 読解 2 bài · 聴解 2 bài. Ước tính điểm /180 và so với ngưỡng đạt.', minutes: 100, build: (lv) => { const r1 = pickItem('reading', lv), l1 = pickItem('listening', lv); return [{ kind: 'pool', skill: 'grammar', title: '文法 (20 câu)', items: LM.poolGrammar(lv, 20), minutes: 20 }, { kind: 'pool', skill: 'vocab', title: '文字・語彙 (20 câu)', items: LM.poolCards(lv, 20, ['vocab', 'kanji'], 'f2r'), minutes: 15 }, { kind: 'reading', skill: 'reading', title: '読解 1', item: r1, minutes: 20 }, { kind: 'reading', skill: 'reading', title: '読解 2', item: pickItem('reading', lv, [r1.id]), minutes: 20 }, { kind: 'listening', skill: 'listening', title: '聴解 1', item: l1, maxPlays: 1 }, { kind: 'listening', skill: 'listening', title: '聴解 2', item: pickItem('listening', lv, [l1.id]), maxPlays: 1 }]; }, summary },
  ];

  function advice() {
    const cfg = LM.cfg; const s = S(); const out = [];
    if (!s.placed) out.push(['info', '👉 Bạn chưa làm <a href="#/placement"><b>Test xếp lớp</b></a> – làm trước để mình đặt đúng cấp.']);
    cfg.skills.forEach((k) => { const a = s.attempts.filter((x) => x.skill === k); if (a.length < 2) return; const acc = LM.skillAcc(k, 8); const l = LM.level(k); if (acc < 0.55) out.push(['bad', cfg.icons[k] + ' <b>' + cfg.skillNames[k] + '</b>: ' + Math.round(acc * 100) + '% ở cấp ' + LM.lvLabel(l) + ' – đọc lại bài, nghe ví dụ, làm chậm lại.']); else if (acc >= 0.85) out.push(['good', cfg.icons[k] + ' <b>' + cfg.skillNames[k] + '</b>: ' + Math.round(acc * 100) + '% – rất vững!']); });
    const gl = LM.data.grammar.reduce((m, g) => ((m[g.id] = g.title), m), {});
    LM.weakTags(3).filter((x) => x.pct < 0.65).slice(0, 2).forEach((x) => out.push(['warn', '🎯 Điểm yếu lặp lại: <b>' + esc(gl[x.tag] || x.tag) + '</b> (' + Math.round(x.pct * 100) + '%). Ôn lại bài rồi luyện ở <a href="#/mistakes">Sổ lỗi sai</a>.']));
    const d7 = Array.from({ length: 7 }, (_, i) => (s.daily[LM.addDays(LM.today(), -i)] || { sec: 0 }).sec).reduce((a, b) => a + b, 0) / 3600;
    out.push([d7 >= cfg.weeklyHours ? 'good' : 'warn', '⏱️ 7 ngày qua: <b>' + d7.toFixed(1) + ' giờ</b> (mục tiêu ' + cfg.weeklyHours + ' giờ/tuần). ' + (d7 >= cfg.weeklyHours ? 'Giữ nhịp nhé!' : 'Kanji và từ vựng cần ôn mỗi ngày dù chỉ 20 phút.')]);
    if (LM.dueCount() > 30) out.push(['warn', '🃏 Đang có ' + LM.dueCount() + ' thẻ đến hạn – ưu tiên ôn thẻ trước khi học thêm từ mới.']);
    return out;
  }

  const cfg = {
    id: 'jp', name: '日本語マスター', tag: 'JLPT N2 · 52 tuần', logo: '日', lang: 'ja-JP', recLang: 'ja-JP', jp: true, goal: 'JLPT N2',
    levels: [{ short: 'N5', name: 'Sơ cấp (kana, ngữ pháp cơ bản)' }, { short: 'N4', name: 'Sơ cấp 2' }, { short: 'N3', name: 'Trung cấp' }, { short: 'N2 sơ', name: 'Tiền N2 – cầu nối' }, { short: 'N2', name: 'N2 – Thượng trung cấp' }],
    skills: ['grammar', 'vocab', 'listening', 'reading', 'writing', 'speaking'],
    skillNames: { grammar: 'Ngữ pháp', vocab: 'Từ vựng & Kanji', listening: 'Nghe', reading: 'Đọc hiểu', writing: 'Viết', speaking: 'Nói' },
    icons: { grammar: '文', vocab: '字', listening: '🎧', reading: '📖', writing: '✍️', speaking: '🎤' },
    nav: [{ id: 'dashboard', ic: '🏠', t: 'Tổng quan' }, { id: 'roadmap', ic: '🗺️', t: 'Lộ trình 52 tuần' }, { sep: 'Luyện tập' }, { id: 'kana', ic: 'あ', t: 'Bảng chữ cái' }, { id: 'grammar', ic: '文', t: 'Ngữ pháp' }, { id: 'cards', ic: '字', t: 'Từ vựng & Kanji' }, { id: 'mywords', ic: '⭐', t: 'Từ của tôi' }, { id: 'typing', ic: '⌨️', t: 'Học gõ' }, { id: 'listening', ic: '🎧', t: 'Nghe 聴解' }, { id: 'reading', ic: '📖', t: 'Đọc 読解' }, { id: 'writing', ic: '✍️', t: 'Viết 作文' }, { id: 'speaking', ic: '🎤', t: 'Nói 会話' }, { sep: 'Đánh giá' }, { id: 'review', ic: '🧭', t: 'Đề ôn tổng hợp' }, { id: 'mock', ic: '📝', t: 'Đề thi thử' }, { id: 'analysis', ic: '📊', t: 'Phân tích' }, { id: 'starred', ic: '📌', t: 'Câu đánh dấu ⭐' }, { id: 'mistakes', ic: '🧯', t: 'Sổ lỗi sai' }, { id: 'settings', ic: '⚙️', t: 'Cài đặt & sao lưu' }],
    dayPlan: [['grammar', 'vocab'], ['listening', 'vocab'], ['reading', 'grammar'], ['writing', 'vocab'], ['speaking', 'listening'], ['reading', 'vocab', 'review'], ['mock', 'review']],
    weeklyHours: 10, roadmap, mocks, count, analyzeWriting, analyzeSpeech, advice,
    greet: () => { const h = new Date().getHours(); return (h < 11 ? 'おはようございます' : h < 18 ? 'こんにちは' : 'こんばんは') + '！今日も少しずつ頑張りましょう 🌸'; },
    estimate: () => { const avg = Math.round(LM.avgLevel()); return ['N5', 'N4', 'N3', 'N2 sơ', 'N2'][avg - 1]; },
    roadmapIntro: 'Lộ trình 1 năm chia 12 giai đoạn: kana → N5 → N4 → N3 → N2. <b>Nói thẳng:</b> nếu bắt đầu từ con số 0, chạm N2 trong 12 tháng là mục tiêu <i>rất gấp</i> (thường cần ~1.000–1.500 giờ học). Nếu bạn đã biết N5–N4, lộ trình này khả thi hơn nhiều. Hãy làm <b>Test xếp lớp</b> để hệ thống tự bỏ qua phần bạn đã biết, và nếu thấy quá nhanh thì chọn thi N3 trước (tháng 12) rồi N2 ở kỳ sau.',
    principles: ['Mỗi ngày ôn <b>thẻ SRS</b> trước (15–20′), rồi mới học bài mới.', 'Nghe & <b>shadowing</b> 10–15′ mỗi ngày – tai quen tốc độ thật.', 'Học <b>từ vựng theo câu ví dụ</b>, không học từ rời.', 'Mỗi tuần 1 bài <b>作文</b> + 1 bài đọc dài (長文).', 'Sổ lỗi sai: ôn lặp cho đến khi đúng 2 lần.', 'Cuối tháng làm đề thi thử, xem trang <b>Phân tích</b> để chỉnh kế hoạch.', 'Đọc thêm tin NHK Easy hằng ngày để quen từ thực tế.'],
    freePrompt: 'Hãy viết tự do bằng tiếng Nhật: nhật ký hôm nay, kế hoạch cuối tuần, hoặc một chủ đề bạn thích. Cố gắng dùng ít nhất 1 câu điều kiện (～たら／～ば) và thể です・ます nhất quán!',
    speakIntro: 'Hội thoại và shadowing tiếng Nhật: nghe mẫu, nói theo, hệ thống so khớp chữ. Câu trả lời tự do được phân tích độ dài, từ đệm, lý do.', mockIntro: 'Đề ghép từ ngân hàng bài; mỗi lần một khác. Kết quả ước tính điểm /180 theo cấu trúc JLPT.', testSentence: 'もし時間があったら、毎日日本語を勉強します。',
  };
  LM.boot(cfg);
})();
