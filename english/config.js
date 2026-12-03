/* IELTS Master – cấu hình, lộ trình, bộ phân tích bài viết/nói, đề thi thử */
(function () {
  'use strict';
  const LM = window.LM; const S = LM.S; const esc = LM.esc;
  const words = (t) => (String(t).toLowerCase().replace(/[’‘]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || []);
  const sentencesOf = (t) => String(t).split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter((x) => x.length > 1);
  const LINKERS = ['however', 'moreover', 'furthermore', 'in addition', 'additionally', 'therefore', 'consequently', 'as a result', 'for example', 'for instance', 'on the other hand', 'in contrast', 'nevertheless', 'although', 'whereas', 'in conclusion', 'to conclude', 'firstly', 'secondly', 'finally', 'besides', 'despite', 'in spite of', 'because', 'so that', 'thus', 'overall', 'in summary', 'to sum up', 'not only', 'as well as', 'on the contrary', 'similarly', 'likewise', 'meanwhile', 'otherwise', 'unless', 'provided that', 'as long as', 'while', 'since', 'first of all', 'what is more', 'in particular', 'for this reason', 'in other words', 'as a consequence', 'on balance', 'to begin with'];
  const FILLERS = ['um', 'uh', 'er', 'erm', 'ah', 'like', 'you know', 'i mean', 'kind of', 'sort of', 'basically', 'actually', 'well'];
  const BASIC = { good: 'beneficial / positive / favourable', bad: 'harmful / detrimental / negative', very: 'highly / extremely / considerably', thing: 'aspect / factor / issue', things: 'aspects / factors / issues', nice: 'pleasant / enjoyable', big: 'significant / substantial', get: 'obtain / receive / become', 'a lot of': 'numerous / a great deal of', lots: 'a great deal', important: 'crucial / essential / significant', many: 'numerous / a large number of' };
  const RULES = [
    { re: /(^|[\s(])i(?=[\s,.!?]|$)/g, flags: 'cs', msg: 'Đại từ <b>I</b> luôn viết hoa.' },
    { re: /\b(dont|cant|wont|doesnt|didnt|isnt|arent|wasnt|ive|thats|couldnt|shouldnt)\b/gi, msg: 'Thiếu dấu nháy đơn (don\'t, can\'t…) – và trong bài học thuật nên viết đầy đủ (do not, cannot).' },
    { re: /\balot\b/gi, msg: '<b>a lot</b> viết rời 2 từ (và hơi thân mật – trong bài học thuật dùng <i>a great deal of / numerous</i>).' },
    { re: /\ba\s+([aeiou]\w*)/gi, filter: (m) => !/^(uni|use|usu|eur|one|ubi|uti|ura)/i.test(m[1]), msg: 'Trước nguyên âm dùng <b>an</b> (an apple, an hour…).' },
    { re: /\ban\s+([bcdfgjklmnpqrstvwxyz]\w*)/gi, filter: (m) => !/^(hour|honest|honou?r|heir|mba|fbi|sms|mp3|nhs|mri|html|x-?ray|lcd|f1)/i.test(m[1]), msg: 'Trước phụ âm dùng <b>a</b> (a book, a university).' },
    { re: /\b(peoples|informations|advices|equipments|furnitures|knowledges|researches|homeworks|evidences|feedbacks|luggages|traffics|jobs? informations?)\b/gi, msg: 'Danh từ không đếm được, <b>không thêm -s</b> (information, advice, equipment, research…). <i>people</i> đã là số nhiều.' },
    { re: /\bmore (better|bigger|easier|harder|faster|cheaper|higher|larger|worse|happier|safer|healthier)\b/gi, msg: 'So sánh hơn kép: chỉ dùng <b>better</b> HOẶC <b>more good</b>… không dùng "more + tính từ đã -er".' },
    { re: /\bmost (best|biggest|easiest|worst)\b/gi, msg: 'So sánh nhất kép: bỏ <b>most</b>.' },
    { re: /\b(am|is|are|was|were) agree\b/gi, msg: '<b>agree</b> là động từ thường: <i>I agree</i> (không "am agree").' },
    { re: /\bdiscuss about\b/gi, msg: '<b>discuss</b> đi thẳng với tân ngữ, không có <i>about</i>.' },
    { re: /\b(he|she|it|everyone|everybody|nobody|somebody) (don't|do not|have not|haven't)\b/gi, msg: 'Chủ ngữ số ít dùng <b>doesn\'t / hasn\'t</b>.' },
    { re: /\bthere (is|was) (many|several|few|both)\b/gi, msg: 'Với danh từ số nhiều dùng <b>there are / there were</b>.' },
    { re: /\b(should|would|could|must|might) of\b/gi, msg: 'Là <b>should have / would have…</b> (không phải "of").' },
    { re: /\bless (people|students|cars|children|jobs|books|workers|accidents)\b/gi, msg: 'Danh từ đếm được dùng <b>fewer</b>, không dùng less.' },
    { re: /\bif (?:i|you|he|she|it|we|they) will\b/gi, ctx: /(wonder|know|ask|asked|sure|see|check|doubt|whether|tell)\s+$/i, msg: 'Mệnh đề <b>if</b> loại 1 dùng <b>hiện tại đơn</b>, không dùng will: <i>If you study, you will pass.</i>' },
    { re: /\bif (?:i|you|he|she|it|we|they) would\b/gi, ctx: /(wonder|know|ask|asked|sure|see|check|doubt|whether|tell)\s+$/i, msg: 'Mệnh đề <b>if</b> loại 2 dùng <b>quá khứ đơn</b>, không dùng would: <i>If I had money, I would buy…</i>' },
    { re: /\bwish (?:i|he|she|it|we|they|you) (?:will|am|is|are|have|has|can|do|does)\b/gi, msg: 'Sau <b>wish</b> (ước hiện tại) lùi thì: <i>I wish I were / had / could…</i>; ước tương lai dùng <i>would</i>.' },
    { re: /\b(very very|really really)\b/gi, msg: 'Lặp "very very" nghe thiếu tự nhiên – dùng từ mạnh hơn (extremely, remarkably…).' },
    { re: /[.!?]\s+[a-z]/g, flags: 'cs', msg: 'Đầu câu phải viết hoa.' },
    { re: /,[A-Za-z]/g, msg: 'Thiếu khoảng trắng sau dấu phẩy.' },
  ];
  const TYPES = [
    ['Câu điều kiện loại 1', /\bif\b[^.!?]*\b(is|are|do|does|have|has|\w+s|\w+)\b[^.!?]*,?\s*[^.!?]*\bwill\b/i, (t) => /\bif\b[^.!?]*\bwill\b/i.test(t) && !/\bif\b[^.!?]*\b(were|had|would)\b/i.test(t)],
    ['Câu điều kiện loại 2', null, (t) => /\bif\b[^.!?]*\b(were|did|had|could|\w+ed)\b[^.!?]*\bwould\b/i.test(t) || /\bwould\b[^.!?]*\bif\b[^.!?]*\b(were|\w+ed)\b/i.test(t)],
    ['Câu điều kiện loại 3', null, (t) => /\bif\b[^.!?]*\bhad\b[^.!?]*\b(would|could|might) have\b/i.test(t)],
    ['Câu ước / if only', null, (t) => /\bwish(es)?\b|\bif only\b|\bas if\b|\bas though\b|\bwould rather\b/i.test(t)],
    ['Câu bị động', null, (t) => /\b(is|are|was|were|be|been|being)\s+(\w+ed|made|done|given|taken|seen|known|used|shown|built|written|found)\b/i.test(t)],
    ['Mệnh đề quan hệ', null, (t) => /\b(which|who|whom|whose|where)\b/i.test(t)],
    ['Modal hoàn thành (should have…)', null, (t) => /\b(should|could|must|might|may|would) have \w+/i.test(t)],
    ['Cụm phân từ (V-ing/V-ed đầu câu)', null, (t) => /(^|[.!?]\s+)(\w+ing|\w+ed)\b[^.!?]{2,40},\s/i.test(t)],
    ['Cấu trúc nhấn mạnh (not only / cleft / đảo ngữ)', null, (t) => /\bnot only\b|\bit is\b[^.!?]{1,30}\bthat\b|\b(never|hardly|rarely|seldom) (have|has|had|do|does|did)\b|\b(should|were|had) (you|i|we|they)\b/i.test(t)],
    ['Câu so sánh kép (the more… the more)', null, (t) => /\bthe (more|less|\w+er)\b[^.!?]*,\s*the (more|less|\w+er)\b/i.test(t)],
  ];
  function ttr(w) { const s = w.slice(0, 150); return s.length ? new Set(s).size / s.length : 0; }
  function findLinkers(text) { const t = text.toLowerCase(); return LINKERS.filter((l) => new RegExp('\\b' + l.replace(/ /g, '\\s+') + '\\b').test(t)); }
  function findErrors(text) {
    const out = [];
    RULES.forEach((r) => {
      const re = new RegExp(r.re.source, r.flags === 'cs' ? 'g' : r.re.flags); let m, hits = [];
      while ((m = re.exec(text))) {
        if (r.filter && !r.filter(m)) continue;
        if (r.ctx && r.ctx.test(text.slice(Math.max(0, m.index - 18), m.index))) continue;
        hits.push(text.slice(Math.max(0, m.index - 12), m.index + m[0].length + 14).replace(/\s+/g, ' ').trim());
        if (hits.length >= 3) break;
      }
      if (hits.length) out.push({ msg: r.msg, hits });
    });
    return out;
  }
  function analyzeWriting(text, task) {
    const w = words(text); const sents = sentencesOf(text); const paras = text.split(/\n\s*\n|\n/).filter((x) => x.trim().length > 20).length;
    const link = findLinkers(text); const div = ttr(w); const avg = sents.length ? w.length / sents.length : 0;
    const errs = findErrors(text); const types = TYPES.filter((t) => t[2](text)).map((t) => t[0]);
    const formal = /task|essay|báo cáo|thư/i.test(task.type || '') || (task.minWords || 0) >= 120;
    const fb = []; const checks = [];
    // errors
    errs.forEach((e) => fb.push(['bad', e.msg + '<div class="small muted">Gặp ở: ' + e.hits.map((h) => '“…' + esc(h) + '…”').join(' · ') + '</div>']));
    if (!errs.length) fb.push(['good', 'Không phát hiện lỗi phổ biến nào theo bộ quy tắc của mình – tốt! (Bộ quy tắc không bắt được mọi lỗi, đặc biệt là thì và giới từ.)']);
    // contractions
    if (formal) { const c = (text.match(/\b\w+n't\b|\bI'm\b|\b(it|that|there|he|she)'s\b|\b(they|we|you)'re\b|\bI've\b|\bI'll\b/gi) || []).length; if (c) fb.push(['warn', 'Bài học thuật nên tránh viết tắt (' + c + ' chỗ: don\'t, it\'s…). Hãy viết đầy đủ: do not, it is.']); }
    const starts = (text.match(/(^|[.!?]\s+)(and|but|so)\s/gi) || []).length; if (formal && starts >= 2) fb.push(['warn', 'Bạn bắt đầu câu bằng And/But/So ' + starts + ' lần – hơi thân mật. Dùng Moreover / However / Therefore.']);
    // sentence length
    const longS = sents.filter((s) => words(s).length > 38); if (longS.length) fb.push(['warn', 'Có ' + longS.length + ' câu rất dài (>38 từ), dễ sai ngữ pháp/khó đọc. Ví dụ: “' + esc(longS[0].slice(0, 90)) + '…”. Hãy tách làm 2 câu.']);
    if (avg && avg < 11) fb.push(['warn', 'Câu khá ngắn (TB ' + avg.toFixed(1) + ' từ/câu). Hãy gộp ý bằng mệnh đề quan hệ, because/although, hoặc câu điều kiện.']); else if (avg > 28) fb.push(['warn', 'Câu hơi dài (TB ' + avg.toFixed(1) + ' từ/câu) – cân bằng bằng vài câu ngắn rõ ý.']); else if (avg) fb.push(['good', 'Độ dài câu trung bình hợp lý (' + avg.toFixed(1) + ' từ/câu).']);
    // linkers
    if (link.length >= 4) fb.push(['good', 'Từ nối đa dạng (' + link.length + '): ' + link.slice(0, 8).join(', ') + '.']); else fb.push(['warn', 'Từ nối còn ít (' + link.length + '). Thêm: <i>However, Moreover, As a result, For instance, In contrast…</i> (đừng lạm dụng quá mức).']);
    // repetition
    const stop = new Set('the a an and or but of to in on at for with by from as is are was were be been it this that these those i you he she we they my your his her our their not no do does did have has had will would can could should may might there which who what when where why how than then so if also very more most much many such into about over after before between during through while'.split(' '));
    const freq = {}; w.forEach((x) => { if (!stop.has(x) && x.length > 3) freq[x] = (freq[x] || 0) + 1; });
    const rep = Object.entries(freq).filter(([, n]) => n >= (w.length > 150 ? 6 : 4)).sort((a, b) => b[1] - a[1]).slice(0, 4);
    if (rep.length) fb.push(['warn', 'Lặp từ nhiều: ' + rep.map(([k, n]) => '<b>' + k + '</b> (' + n + ' lần)').join(', ') + '. Hãy thay bằng từ đồng nghĩa/đại từ.']);
    // basic vocab
    const bas = Object.keys(BASIC).filter((k) => new RegExp('\\b' + k + '\\b', 'gi').test(text)); const basN = bas.reduce((a, k) => a + (text.match(new RegExp('\\b' + k + '\\b', 'gi')) || []).length, 0);
    if (basN >= 4 && formal) fb.push(['warn', 'Dùng khá nhiều từ cơ bản (' + bas.slice(0, 5).join(', ') + '). Nâng cấp: ' + bas.slice(0, 4).map((k) => '<b>' + k + '</b> → ' + BASIC[k]).join('; ') + '.']);
    if (div >= 0.6) fb.push(['good', 'Vốn từ đa dạng (tỉ lệ từ khác nhau ' + Math.round(div * 100) + '%).']); else if (w.length > 60) fb.push(['warn', 'Vốn từ chưa đa dạng (' + Math.round(div * 100) + '% từ khác nhau). Dùng thêm từ đồng nghĩa & collocation.']);
    // structures
    fb.push(['info', '<b>Cấu trúc ngữ pháp đã dùng (' + types.length + '/10):</b> ' + (types.length ? types.join(' · ') : 'chưa phát hiện cấu trúc phức nào') + '.<br><span class="small muted">Band 6.5–7 cần đa dạng cấu trúc phức. Còn có thể thêm: ' + TYPES.filter((t) => !types.includes(t[0])).slice(0, 3).map((t) => t[0]).join(', ') + '.</span>']);
    // paragraphs
    if (task.paras && paras < task.paras) fb.push(['warn', 'Bài nên có ít nhất ' + task.paras + ' đoạn (mở bài, thân bài, kết bài) – hiện có ' + paras + '. Xuống dòng giữa các đoạn.']);
    // checks
    checks.push({ label: 'Ít hơn 3 lỗi theo bộ quy tắc tự động', ok: errs.length < 3 });
    if (formal) checks.push({ label: 'Dùng ≥ 4 từ nối khác nhau', ok: link.length >= 4, hint: 'Thử However, Moreover, For example, As a result…' });
    if ((task.level || 1) >= 3) checks.push({ label: 'Dùng ≥ 3 loại cấu trúc ngữ pháp phức', ok: types.length >= 3, hint: 'Điều kiện, bị động, mệnh đề quan hệ, câu ước…' });
    if (task.paras) checks.push({ label: 'Bố cục đủ ' + task.paras + ' đoạn', ok: paras >= task.paras });
    // band estimate
    let est = '', estNum = 0;
    if ((task.minWords || 0) >= 120) {
      let b = 4.5; b += w.length >= task.minWords ? 0.5 : -0.5; b += link.length >= 6 ? 0.5 : link.length >= 3 ? 0.25 : 0; b += div >= 0.62 ? 0.5 : div >= 0.5 ? 0.25 : 0; b += types.length >= 5 ? 1 : types.length >= 3 ? 0.5 : types.length >= 1 ? 0.25 : 0;
      b += avg >= 14 && avg <= 26 ? 0.25 : 0; b -= Math.min(1.5, errs.length * 0.25); b += task.paras && paras >= task.paras ? 0.25 : 0; b += w.length >= task.minWords * 1.1 ? 0.25 : 0;
      estNum = Math.max(3, Math.min(7.5, Math.round(b * 2) / 2)); est = '~Band ' + estNum.toFixed(1);
    }
    return { stats: { words: w.length, sentences: sents.length, paras }, statLabels: { 'Số từ': w.length, 'Số câu': sents.length, 'Từ/câu': avg.toFixed(1), 'Đa dạng từ': Math.round(div * 100) + '%', 'Từ nối': link.length, 'Cấu trúc phức': types.length + '/10' }, checks, fb, est, estNum };
  }
  function analyzeSpeech(text, secs, q) {
    const w = words(text); const sents = sentencesOf(text); const t = text.toLowerCase(); const wpm = secs >= 6 ? Math.round(w.length / (secs / 60)) : null;
    let fills = 0; FILLERS.forEach((f) => { fills += (t.match(new RegExp('\\b' + f.replace(/ /g, '\\s+') + '\\b', 'g')) || []).length; });
    const link = findLinkers(text); const div = ttr(w); const target = q.target || 30; const types = TYPES.filter((x) => x[2](text)).map((x) => x[0]);
    const checks = [{ label: 'Trả lời đủ dài (≥ ' + target + ' từ)', ok: w.length >= target }, { label: 'Mở rộng ý bằng lý do/ví dụ (≥ 2 câu)', ok: sents.length >= 2 || /because|for example|for instance|since/.test(t) }, { label: 'Ít từ đệm/ngập ngừng (≤ 4 trên 100 từ)', ok: fills / Math.max(1, w.length) * 100 <= 4 }];
    if (wpm) checks.push({ label: 'Tốc độ nói tự nhiên (100–170 từ/phút)', ok: wpm >= 100 && wpm <= 170 });
    const fb = [];
    if (wpm && wpm < 100) fb.push(['warn', 'Bạn nói hơi chậm/ngắt nhiều (' + wpm + ' từ/phút). Tập nói liền mạch hơn: nghĩ ý chính trước, đừng dịch từng từ.']);
    if (wpm && wpm > 170) fb.push(['warn', 'Bạn nói hơi nhanh (' + wpm + ' từ/phút) – hãy nhấn nhá, ngắt nghỉ để giám khảo nghe rõ.']);
    if (fills > 3) fb.push(['warn', 'Từ đệm nhiều (' + fills + '). Thay bằng cụm nghĩ thời gian: <i>Well, let me think… / That\'s an interesting question… / To be honest…</i>']);
    if (link.length === 0) fb.push(['warn', 'Chưa dùng từ nối. Thử: <i>because, for example, however, on top of that, as a result</i>.']);
    if (!types.length && w.length > 40) fb.push(['info', 'Thử thêm 1 cấu trúc phức: <i>If I had more time, I would…</i> hoặc <i>I wish I could…</i> để ghi điểm Grammatical Range.']);
    if (!fb.length) fb.push(['good', 'Câu trả lời ổn! Nghe câu mẫu để học thêm cách diễn đạt tự nhiên.']);
    return { stats: { words: w.length }, statLabels: { 'Số từ': w.length, 'Từ/phút': wpm || '–', 'Từ đệm': fills, 'Từ nối': link.length }, checks, fb, label: w.length + ' từ' + (wpm ? ' · ' + wpm + ' wpm' : '') };
  }

  /* ---------- Lộ trình 52 tuần ---------- */
  const roadmap = [
    { name: 'Khởi động & nền tảng', lv: 1, goal: 'Hình thành thói quen học mỗi ngày, nắm thì cơ bản, nghe và nói được câu ngắn.', milestone: 'Đề mini cấp Band 3.5 đạt ≥ 70%.', weeks: [
      'Làm <b>Test xếp lớp</b> · Lập thói quen 60–90′/ngày · Ngữ pháp: hiện tại đơn & tiếp diễn · Thẻ từ: từ thiết yếu hằng ngày · Nghe chép chính tả câu ngắn.',
      'Quá khứ đơn & hiện tại hoàn thành · Viết 6–8 câu giới thiệu bản thân · Shadowing "Giới thiệu bản thân".',
      'Đếm được/không đếm được, mạo từ · Đọc bài A2 đầu tiên, tập gạch từ khoá · Nghe hội thoại đời thường.',
      'Ôn tổng hợp tháng 1: luyện lại Sổ lỗi sai · Làm đề mini mức Band 3.5.'] },
    { name: 'Câu điều kiện đầu tiên', lv: 2, goal: 'Dùng thành thạo câu điều kiện loại 0 & 1, modal verbs; viết đoạn văn 60–80 từ.', milestone: 'Đề mini Band 4.5 đạt ≥ 70%; viết được đoạn 80 từ ít lỗi.', weeks: [
      'Ngữ pháp: <b>Câu điều kiện loại 0 & 1</b> · Viết 10 câu "If…" về thói quen/kế hoạch của bạn.',
      'Modal verbs (can/must/should/have to) · So sánh hơn/nhất · Nghe: hội thoại Section 1 (điền thông tin).',
      'Speaking Part 1: quê quán, công việc/học tập, sở thích · Viết đoạn 60–80 từ.',
      'Ôn tháng 2 + Đề mini mức Band 4.5 · Dọn Sổ lỗi sai.'] },
    { name: 'Câu ước & điều kiện loại 2', lv: 2, goal: 'Nói những điều không có thật ở hiện tại: If I were…, I wish I had…', milestone: 'Dùng đúng cả 3 dạng điều kiện 0/1/2 + câu ước hiện tại trong bài viết.', weeks: [
      'Ngữ pháp: <b>Câu điều kiện loại 2</b> (If I were you…) · Viết lời khuyên cho bạn bè.',
      'Ngữ pháp: <b>Câu ước hiện tại</b> (I wish I had…/If only…) · Shadowing có ngữ điệu cảm xúc.',
      'Câu bị động cơ bản · Đọc: tìm thông tin cụ thể, làm quen True/False/Not Given.',
      'Viết thư/email ngắn 80–100 từ (Task 1 General) · Ôn tháng 3.'] },
    { name: 'Điều kiện loại 3 & mệnh đề quan hệ', lv: 3, goal: 'Nối câu dài hơn, nói về quá khứ giả định (If I had known…).', milestone: 'Đề mini Band 5.5 đạt ≥ 65%.', weeks: [
      'Ngữ pháp: <b>Câu điều kiện loại 3</b> · Tập kể một việc "giá như" đã làm khác.',
      'Mệnh đề quan hệ (who/which/that/where) · Gộp câu ngắn thành câu phức.',
      'Nghe Section 1–2 · Chép chính tả 10′ mỗi ngày · Thẻ từ chủ đề IELTS.',
      'Viết Task 2 đơn giản: mở bài – 2 thân bài – kết bài (150–180 từ) · Đề mini Band 5.5.'] },
    { name: 'Cấu trúc ngữ pháp đợt 2', lv: 3, goal: 'Điều kiện hỗn hợp, unless/provided that, câu tường thuật.', milestone: 'Viết Task 2 ~220 từ có ≥ 3 loại cấu trúc phức.', weeks: [
      'Ngữ pháp: <b>Điều kiện hỗn hợp & biến thể</b> (unless, provided that, as long as) · Viết 8 câu.',
      'Câu tường thuật · Speaking Part 2 làm quen cue card (1 phút chuẩn bị, nói 1–2 phút).',
      'Reading: skim & scan, Matching headings · Từ vựng chủ đề Education/Work.',
      'Writing Task 1: mô tả biểu đồ cơ bản (xu hướng, so sánh) · Ôn tháng 5.'] },
    { name: 'Học thuật hoá', lv: 3, goal: 'Nâng văn phong lên học thuật, phỏng đoán bằng modal, từ vựng AWL.', milestone: '<b>Mốc 6 tháng</b> – Đề đầy đủ mức Band 5.5, phân tích lại điểm yếu.', weeks: [
      'Modal phỏng đoán (must have, might have, can\'t have) · Listening Section 3.',
      'Từ vựng học thuật (AWL) & collocations · Luyện paraphrase câu.',
      'Speaking Part 2 & 3: mở rộng ý (Because / For example / However) · Luyện fluency.',
      '<b>Đề thi thử đầy đủ</b> mức Band 5.5 · Đọc báo cáo Phân tích và điều chỉnh kế hoạch nửa sau.'] },
    { name: 'Ổn định Band 6', lv: 4, goal: 'Nắm câu ước quá khứ, would rather, it\'s time; chiến lược làm Reading.', milestone: 'Đề mini Band 6.5 đạt ≥ 60%.', weeks: [
      'Ngữ pháp: <b>Câu ước quá khứ</b> (I wish I had…) + would rather / it\'s time.',
      'Reading: Summary completion, Matching features · Quản lý 20′/passage.',
      'Writing Task 2 dạng Opinion: lập luận, ví dụ, bố cục đoạn.',
      'Listening Section 4 (bài giảng) · Speaking Part 3: ý tưởng trừu tượng.',
      'Ôn tháng 7 · Đề mini Band 6.5.'] },
    { name: 'Đa dạng ngữ pháp', lv: 4, goal: 'Dùng linh hoạt câu ước nâng cao, đảo ngữ điều kiện, so sánh kép.', milestone: 'Bài viết Task 2 đạt ≥ ~6.0 theo bộ phân tích.', weeks: [
      'Ngữ pháp: <b>Câu ước nâng cao</b> (wish + would, as if/as though).',
      'Ngữ pháp: <b>Đảo ngữ trong điều kiện</b> (Were I…, Had I…, Should you…) – dùng 1–2 lần/bài.',
      'Task 2: Discuss both views & Advantages/Disadvantages.',
      'Speaking Part 2: người, nơi chốn, sự kiện – kể có cảm xúc, có kết nối.',
      'Ôn tháng 8 + đề thi thử.'] },
    { name: 'Tăng tốc Band 6.5', lv: 4, goal: 'Thành thạo câu phức, mệnh đề phân từ, câu chẻ; luyện tốc độ đọc/nghe.', milestone: '<b>Đề đầy đủ</b> mức Band 6.5.', weeks: [
      'Mệnh đề phân từ & câu chẻ (It is… that…) · Nghe: bẫy distractors.',
      'Reading: Yes/No/Not Given khó · Từ vựng AWL nhóm 2.',
      'Task 1 Academic nâng cao: nhiều biểu đồ, process, map.',
      'Listening: ghi chú nhanh · Shadowing 15′/ngày.',
      '<b>Đề thi thử đầy đủ</b> mức Band 6.5 · Phân tích lỗi lặp.'] },
    { name: 'Hướng tới Band 7', lv: 5, goal: 'Văn phong hedging, đa dạng cấu trúc, nói tự nhiên với idiom/collocation.', milestone: 'Đề mini Band 7 đạt ≥ 65%.', weeks: [
      'Ngữ pháp: <b>Hedging & văn phong học thuật</b> (tends to, is likely to, it could be argued…).',
      'Task 2: Problem–Solution, Two-part question · Nâng cấp mệnh đề phức.',
      'Speaking: paraphrase, idiom, collocation tự nhiên; ghi âm nghe lại.',
      'Reading bài mức Band 7 đúng giờ thi · Thẻ từ AWL nhóm 3.',
      'Đề thi thử mức Band 7 · Sửa lỗi lặp trong Sổ lỗi sai.'] },
    { name: 'Luyện đề & sửa lỗi', lv: 5, goal: 'Luyện đề theo giờ thi thật, sửa dứt điểm lỗi hay mắc.', milestone: '2 đề đầy đủ Band 7 liên tiếp ≥ 6.5.', weeks: [
      'Đề đầy đủ #1 + phân tích chi tiết từng phần.',
      'Chuyên sâu kỹ năng yếu nhất (xem trang Phân tích).',
      'Đề đầy đủ #2 · Viết 2 bài Task 2 và tự sửa theo checklist.',
      'Speaking mô phỏng thi: Part 1 → 2 → 3 liên tục, ghi âm.'] },
    { name: 'Nước rút & thi thật', lv: 5, goal: 'Giữ phong độ, kiểm soát thời gian và tâm lý.', milestone: 'Sẵn sàng đăng ký thi IELTS thật.', weeks: [
      'Đề đầy đủ #3 · Ôn lại toàn bộ Sổ lỗi sai.',
      'Ôn từ vựng AWL + collocation qua thẻ SRS · 2 bài viết/tuần.',
      'Đề đầy đủ #4 · Điều chỉnh chiến lược từng phần.',
      'Giảm tải, ngủ đủ, ôn nhẹ · Chốt kế hoạch thi.'] },
  ];

  const bandCap = [4.5, 5.5, 6.5, 7.5, 9];
  const pickItem = (skill, lv, avoid) => {
    const all = LM.data[skill].filter((x) => !avoid || !avoid.includes(x.id)); const near = all.filter((x) => Math.abs(x.level - lv) <= 1 && x.level <= lv + 0); const pool = near.length ? near : all.filter((x) => x.level <= lv);
    return LM.pick(pool.length ? pool : all, 1)[0];
  };
  const bandOf = (pct, lv) => Math.min(bandCap[lv - 1], LM.bandFromPct(pct));
  const mkSummary = (results, lv) => {
    const sk = {}; results.forEach((r) => { if (!r.skipped) (sk[r.skill] = sk[r.skill] || []).push(r); });
    const rows = []; const bands = [];
    const avg = (a) => a.reduce((x, y) => x + y.pct, 0) / a.length;
    [['listening', 'Listening 🎧'], ['reading', 'Reading 📖'], ['writing', 'Writing ✍️'], ['speaking', 'Speaking 🎤'], ['grammar', 'Ngữ pháp 📘']].forEach(([k, name]) => {
      if (!sk[k]) return; let b = null; const p = avg(sk[k]);
      if (k === 'writing') { const e = sk[k].find((x) => x.estNum); b = e ? e.estNum : bandOf(p, lv); } else if (k === 'speaking') b = bandOf(p, lv); else if (k !== 'grammar') b = bandOf(p, lv);
      if (b != null) bands.push(b); rows.push('<tr><td>' + name + '</td><td>' + Math.round(p * 100) + '%</td><td>' + (b != null ? '<b>~' + b.toFixed(1) + '</b>' : '–') + '</td></tr>');
    });
    const overall = bands.length ? Math.round((bands.reduce((a, b) => a + b, 0) / bands.length) * 2) / 2 : null;
    const text = overall ? 'Overall ước lượng ~' + overall.toFixed(1) + ' (đề mức ' + LM.lvLabel(lv) + ')' : 'Hoàn thành đề';
    return { text, html: '<div class="callout ok"><b>' + text + '</b><br><span class="small">Ước lượng từ tỉ lệ đúng, bị giới hạn theo mức đề (đề dễ không thể cho band quá cao). Writing/Speaking chấm bằng quy tắc tự động – chỉ để tham khảo.</span></div><table class="tbl"><tr><th>Kỹ năng</th><th>Đúng/đạt</th><th>Band ước lượng</th></tr>' + rows.join('') + '</table>' };
  };
  const writingFor = (lv) => { const c = LM.data.writing.filter((w) => w.minWords >= 120 && Math.abs(w.level - lv) <= 1); return LM.pick(c.length ? c : LM.data.writing, 1)[0]; };
  const speakFor = (lv, part) => { const c = LM.data.speaking.filter((s) => s.part === part && s.level <= lv); return LM.pick(c.length ? c : LM.data.speaking.filter((s) => s.part === part), 1)[0]; };
  const mocks = [
    { id: 'mini', name: 'Mini Test (≈ 35′)', desc: 'Ngữ pháp 15 câu + 1 bài Listening + 1 bài Reading. Phù hợp làm mỗi tuần để theo dõi tiến bộ.', minutes: 35, build: (lv) => [
      { kind: 'pool', skill: 'grammar', title: 'Ngữ pháp (15 câu)', items: LM.poolGrammar(lv, 15), minutes: 10 },
      { kind: 'listening', skill: 'listening', title: 'Listening', item: pickItem('listening', lv), maxPlays: 2 },
      { kind: 'reading', skill: 'reading', title: 'Reading', item: pickItem('reading', lv), minutes: 20 }], summary: mkSummary },
    { id: 'grammar', name: 'Siêu ngữ pháp: Điều kiện & Câu ước (≈ 25′)', desc: '25 câu trộn từ mọi bài ngữ pháp bạn đã mở khoá, nhấn mạnh câu điều kiện – câu ước.', minutes: 25, build: (lv) => { const cond = LM.data.grammar.filter((g) => /^(g0[3-7]|g1[01])$/.test(g.id) && g.level <= lv + 1); const qs = []; cond.forEach((g) => g.quiz.forEach((q) => qs.push(Object.assign({ tag: g.id, _title: g.title }, q)))); const rest = LM.poolGrammar(lv, 10); return [{ kind: 'pool', skill: 'grammar', title: 'Điều kiện & câu ước', items: LM.pick(qs, 15).concat(rest), minutes: 25 }]; }, summary: mkSummary },
    { id: 'full', name: 'Đề IELTS đầy đủ rút gọn (≈ 2h)', desc: 'Listening 2 bài (nghe tối đa 1 lần) · Reading 2 bài · Writing 1 bài · Speaking Part 1 + Part 2. Mô phỏng 4 kỹ năng, cho band ước lượng.', minutes: 120, build: (lv) => { const l1 = pickItem('listening', lv); const r1 = pickItem('reading', lv); return [
      { kind: 'listening', skill: 'listening', title: 'Listening 1', item: l1, maxPlays: 1 }, { kind: 'listening', skill: 'listening', title: 'Listening 2', item: pickItem('listening', lv, [l1.id]), maxPlays: 1 },
      { kind: 'reading', skill: 'reading', title: 'Reading 1', item: r1, minutes: 20 }, { kind: 'reading', skill: 'reading', title: 'Reading 2', item: pickItem('reading', lv, [r1.id]), minutes: 20 },
      { kind: 'writing', skill: 'writing', title: 'Writing', task: writingFor(lv), minutes: 40 },
      { kind: 'speaking', skill: 'speaking', title: 'Speaking Part 1', task: speakFor(lv, 'Part 1') }, { kind: 'speaking', skill: 'speaking', title: 'Speaking Part 2', task: speakFor(lv, 'Part 2') }]; }, summary: mkSummary },
    { id: 'lr', name: 'Nghe + Đọc (≈ 60′)', desc: '2 bài Listening và 2 bài Reading liên tục – rèn sức bền và tốc độ.', minutes: 60, build: (lv) => { const l1 = pickItem('listening', lv), r1 = pickItem('reading', lv); return [
      { kind: 'listening', skill: 'listening', title: 'Listening 1', item: l1, maxPlays: 1 }, { kind: 'listening', skill: 'listening', title: 'Listening 2', item: pickItem('listening', lv, [l1.id]), maxPlays: 1 },
      { kind: 'reading', skill: 'reading', title: 'Reading 1', item: r1, minutes: 20 }, { kind: 'reading', skill: 'reading', title: 'Reading 2', item: pickItem('reading', lv, [r1.id]), minutes: 20 }]; }, summary: mkSummary },
  ];

  function advice() {
    const cfg = LM.cfg; const s = S(); const out = [];
    if (!s.placed) out.push(['info', '👉 Bạn chưa làm <a href="#/placement"><b>Test xếp lớp</b></a>. Làm trước để mình đặt đúng cấp bắt đầu.']);
    cfg.skills.forEach((k) => {
      const a = s.attempts.filter((x) => x.skill === k); if (a.length < 2) return; const acc = LM.skillAcc(k, 8); const l = LM.level(k);
      if (acc < 0.55) out.push(['bad', cfg.icons[k] + ' <b>' + cfg.skillNames[k] + '</b>: độ chính xác ' + Math.round(acc * 100) + '% ở cấp ' + LM.lvLabel(l) + ' – hãy đọc lại bài học, làm chậm và nghe lại ví dụ trước khi qua bài mới.']);
      else if (acc >= 0.85) out.push(['good', cfg.icons[k] + ' <b>' + cfg.skillNames[k] + '</b>: ' + Math.round(acc * 100) + '% – rất vững! Bài gợi ý sẽ tự khó dần.']);
    });
    const w = LM.weakTags(3).filter((x) => x.pct < 0.65).slice(0, 2); const gl = LM.data.grammar.reduce((m, g) => ((m[g.id] = g.title), m), {});
    w.forEach((x) => out.push(['warn', '🎯 Điểm yếu lặp lại: <b>' + esc(gl[x.tag] || x.tag) + '</b> (' + Math.round(x.pct * 100) + '% đúng). Ôn lại bài rồi luyện ở <a href="#/mistakes">Sổ lỗi sai</a>.']));
    const wr = s.writing.slice(-3).filter((x) => x.est); if (wr.length) { const lastEst = wr[wr.length - 1].est; out.push(['info', '✍️ Bài viết gần nhất ước lượng <b>' + lastEst + '</b>. Mỗi tuần nên có 1 bài Task 2 và viết lại sau khi xem nhận xét.']); }
    const d7 = Array.from({ length: 7 }, (_, i) => (s.daily[LM.addDays(LM.today(), -i)] || { sec: 0 }).sec).reduce((a, b) => a + b, 0) / 3600;
    out.push([d7 >= cfg.weeklyHours ? 'good' : 'warn', '⏱️ 7 ngày qua bạn học <b>' + d7.toFixed(1) + ' giờ</b> (mục tiêu ' + cfg.weeklyHours + ' giờ/tuần). ' + (d7 >= cfg.weeklyHours ? 'Tuyệt vời, giữ nhịp này!' : 'Cố gắng thêm 15–20 phút mỗi ngày – đều đặn quan trọng hơn dồn.')]);
    if (cfg.skills.every((k) => LM.level(k) >= 4)) out.push(['good', '🚀 Mọi kỹ năng đã từ cấp Band 6.5 – bắt đầu làm <a href="#/mock">đề đầy đủ</a> mỗi tuần.']);
    return out;
  }

  const cfg = {
    id: 'eng', name: 'IELTS Master', tag: 'Band 7.0+ · 52 tuần', logo: '🎓', lang: 'en-US', recLang: 'en-US', jp: false, goal: 'IELTS Band 7.0+',
    levels: [{ short: 'Band 3.5', name: 'Nền tảng (A1–A2)' }, { short: 'Band 4.5', name: 'Sơ trung cấp (A2+)' }, { short: 'Band 5.5', name: 'Trung cấp (B1)' }, { short: 'Band 6.5', name: 'Trên trung cấp (B2)' }, { short: 'Band 7+', name: 'Nâng cao (B2+/C1)' }],
    skills: ['grammar', 'vocab', 'listening', 'reading', 'writing', 'speaking'],
    skillNames: { grammar: 'Ngữ pháp', vocab: 'Từ vựng', listening: 'Nghe', reading: 'Đọc', writing: 'Viết', speaking: 'Nói' },
    icons: { grammar: '📘', vocab: '🃏', listening: '🎧', reading: '📖', writing: '✍️', speaking: '🎤' },
    nav: [{ id: 'dashboard', ic: '🏠', t: 'Tổng quan' }, { id: 'roadmap', ic: '🗺️', t: 'Lộ trình 52 tuần' }, { sep: 'Luyện tập' }, { id: 'grammar', ic: '📘', t: 'Ngữ pháp' }, { id: 'cards', ic: '🃏', t: 'Từ vựng (SRS)' }, { id: 'mywords', ic: '⭐', t: 'Từ của tôi' }, { id: 'typing', ic: '⌨️', t: 'Học gõ' }, { id: 'listening', ic: '🎧', t: 'Nghe' }, { id: 'reading', ic: '📖', t: 'Đọc' }, { id: 'writing', ic: '✍️', t: 'Viết' }, { id: 'speaking', ic: '🎤', t: 'Nói' }, { sep: 'Đánh giá' }, { id: 'review', ic: '🧭', t: 'Đề ôn tổng hợp' }, { id: 'mock', ic: '📝', t: 'Đề thi thử' }, { id: 'analysis', ic: '📊', t: 'Phân tích' }, { id: 'starred', ic: '📌', t: 'Câu đánh dấu ⭐' }, { id: 'mistakes', ic: '🧯', t: 'Sổ lỗi sai' }, { id: 'settings', ic: '⚙️', t: 'Cài đặt & sao lưu' }],
    dayPlan: [['grammar', 'vocab'], ['listening', 'vocab'], ['reading', 'grammar'], ['writing', 'vocab'], ['speaking', 'listening'], ['reading', 'writing', 'review'], ['mock', 'review', 'vocab']],
    weeklyHours: 10, roadmap, mocks, count: (t) => words(t).length, analyzeWriting, analyzeSpeech, advice,
    greet: () => { const h = new Date().getHours(); return (h < 11 ? 'Chào buổi sáng' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối') + '! Học một chút là tiến một bước 🚀'; },
    estimate: () => { const base = [3.5, 4.5, 5.5, 6.5, 7.0]; let sum = 0; cfg.skills.forEach((k) => { let b = base[LM.level(k) - 1]; const acc = LM.skillAcc(k); if (acc != null) b += (acc - 0.7) * 1.0; sum += b; }); const v = Math.max(3, Math.min(8, sum / cfg.skills.length)); return '~' + (Math.round(v * 2) / 2).toFixed(1); },
    roadmapIntro: 'Lộ trình 1 năm chia 12 giai đoạn từ nền tảng đến Band 7+. <b>Nói thẳng:</b> đi từ mức yếu lên 7.0 trong 12 tháng là mục tiêu <i>rất thách thức</i> (thường cần ~1000+ giờ học). Nếu học đều ~10 giờ/tuần, mốc thực tế là Band 6.0–6.5; học 15–20 giờ/tuần và thi thử đều thì 7.0 có thể chạm tới. Web này là bộ khung + công cụ theo dõi, hãy bổ sung đọc/nghe thật (BBC Learning English, TED, báo Guardian…).',
    principles: ['Mỗi ngày 60–90 phút <b>đều đặn</b> – quan trọng hơn dồn cuối tuần.', 'Mỗi ngày 10 phút <b>chép chính tả</b> + <b>shadowing</b> – hai thứ làm tai & miệng tiến nhanh nhất.', 'Luôn xử lý <b>Sổ lỗi sai</b>: lỗi lặp lại là điểm mất band lớn nhất.', 'Mỗi tuần ít nhất 1 bài viết: nộp → xem nhận xét → <b>viết lại</b>.', 'Cuối mỗi tháng làm đề thi thử, xem trang <b>Phân tích</b> để chỉnh kế hoạch.', 'Đừng sợ sai: câu điều kiện/câu ước chỉ chắc khi bạn tự đặt thật nhiều câu của riêng mình.'],
    freePrompt: 'Hãy viết về bất cứ điều gì bạn muốn: nhật ký hôm nay, kế hoạch tuần tới, hoặc một chủ đề bạn thích. Cố gắng dùng ít nhất 1 câu điều kiện và 1 câu ước!',
    speakIntro: 'Trả lời câu hỏi như thi IELTS Speaking: nghe câu hỏi, bấm mic nói, rồi xem phân tích số từ, tốc độ, từ đệm, từ nối. Sau đó nghe câu mẫu để học cách diễn đạt.',
    mockIntro: 'Làm đề theo thời gian thật. Kết quả được lưu để so sánh qua các tháng.', testSentence: 'If I had more time, I would practise English every day.',
  };
  LM.boot(cfg);
})();
