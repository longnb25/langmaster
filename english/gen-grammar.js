/* Sinh câu hỏi ngữ pháp tự động (cố định theo seed) để mỗi bài có đủ ngân hàng cho 10 đề × 20 câu */
(function () {
  const { mcq, fill, ord } = LM.Q; const G = (id) => LM.data.grammar.find((g) => g.id === id);
  // base: [3sg, past, pp, ing]
  const V = {
    study: ['studies', 'studied', 'studied', 'studying'], play: ['plays', 'played', 'played', 'playing'], watch: ['watches', 'watched', 'watched', 'watching'], work: ['works', 'worked', 'worked', 'working'], cook: ['cooks', 'cooked', 'cooked', 'cooking'], clean: ['cleans', 'cleaned', 'cleaned', 'cleaning'], visit: ['visits', 'visited', 'visited', 'visiting'], call: ['calls', 'called', 'called', 'calling'], help: ['helps', 'helped', 'helped', 'helping'], open: ['opens', 'opened', 'opened', 'opening'], stay: ['stays', 'stayed', 'stayed', 'staying'], finish: ['finishes', 'finished', 'finished', 'finishing'], miss: ['misses', 'missed', 'missed', 'missing'], save: ['saves', 'saved', 'saved', 'saving'], pass: ['passes', 'passed', 'passed', 'passing'], arrive: ['arrives', 'arrived', 'arrived', 'arriving'], invite: ['invites', 'invited', 'invited', 'inviting'], ask: ['asks', 'asked', 'asked', 'asking'], rain: ['rains', 'rained', 'rained', 'raining'], melt: ['melts', 'melted', 'melted', 'melting'], learn: ['learns', 'learned', 'learned', 'learning'], live: ['lives', 'lived', 'lived', 'living'], know: ['knows', 'knew', 'known', 'knowing'], own: ['owns', 'owned', 'owned', 'owning'],
    go: ['goes', 'went', 'gone', 'going'], eat: ['eats', 'ate', 'eaten', 'eating'], write: ['writes', 'wrote', 'written', 'writing'], buy: ['buys', 'bought', 'bought', 'buying'], see: ['sees', 'saw', 'seen', 'seeing'], take: ['takes', 'took', 'taken', 'taking'], make: ['makes', 'made', 'made', 'making'], give: ['gives', 'gave', 'given', 'giving'], drive: ['drives', 'drove', 'driven', 'driving'], speak: ['speaks', 'spoke', 'spoken', 'speaking'], meet: ['meets', 'met', 'met', 'meeting'], read: ['reads', 'read', 'read', 'reading'], run: ['runs', 'ran', 'run', 'running'], sing: ['sings', 'sang', 'sung', 'singing'], drink: ['drinks', 'drank', 'drunk', 'drinking'], have: ['has', 'had', 'had', 'having'], catch: ['catches', 'caught', 'caught', 'catching'], tell: ['tells', 'told', 'told', 'telling'], win: ['wins', 'won', 'won', 'winning'], lose: ['loses', 'lost', 'lost', 'losing'], forget: ['forgets', 'forgot', 'forgotten', 'forgetting'], sleep: ['sleeps', 'slept', 'slept', 'sleeping'], get: ['gets', 'got', 'got', 'getting'], leave: ['leaves', 'left', 'left', 'leaving'], earn: ['earns', 'earned', 'earned', 'earning'], feel: ['feels', 'felt', 'felt', 'feeling'], pay: ['pays', 'paid', 'paid', 'paying'], send: ['sends', 'sent', 'sent', 'sending'], build: ['builds', 'built', 'built', 'building'], break: ['breaks', 'broke', 'broken', 'breaking'], find: ['finds', 'found', 'found', 'finding'], steal: ['steals', 'stole', 'stolen', 'stealing'],
  };
  const f3 = (v) => V[v][0], fp = (v) => V[v][1], fpp = (v) => V[v][2], fing = (v) => V[v][3];
  const SUBJ = [['I', 0], ['you', 0], ['we', 0], ['they', 0], ['he', 1], ['she', 1], ['my brother', 1], ['my sister', 1], ['the students', 0], ['my parents', 0]];
  const beP = (s) => (s[0] === 'I' ? 'am' : s[1] ? 'is' : 'are'); const beS = (s) => (s[0] === 'I' || s[1] ? 'was' : 'were'); const haveP = (s) => (s[1] ? 'has' : 'have');
  const pres = (s, v) => (s[1] ? f3(v) : v);
  const ACT = [['study', 'English'], ['play', 'football'], ['watch', 'TV'], ['read', 'a magazine'], ['drink', 'coffee'], ['write', 'emails'], ['cook', 'dinner'], ['clean', 'the kitchen'], ['visit', 'the museum'], ['call', 'a friend'], ['buy', 'fresh fruit'], ['eat', 'noodles'], ['drive', 'to work'], ['speak', 'English'], ['meet', 'friends'], ['take', 'photos'], ['make', 'cakes'], ['sing', 'songs'], ['help', 'the neighbours'], ['see', 'a film'], ['run', 'in the park'], ['write', 'a report'], ['send', 'a letter'], ['build', 'a small model'], ['pay', 'the bill'], ['find', 'a new job']];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const pickN = (arr, n) => LM.shuffle(arr).slice(0, n);
  const mc = (q, good, bads, why) => { const opts = LM.shuffle([...new Set([good].concat(bads))]); return mcq(q, opts, opts.indexOf(good), why, { gen: 1 }); };
  const timeBound = (p) => /tomorrow|now|today|Friday/.test(p[2] + ' ' + p[5]);
  const fl = (q, a, why) => Object.assign(fill(q, a, why), { gen: 1 });
  const sentence = (s, rest) => cap(s) + ' ' + rest;

  // curated cause–effect pairs for conditionals: [subject, verb, rest]
  const PAIRS = [
    [['I', 0], 'have', 'enough money', ['I', 0], 'buy', 'a new laptop'], [['she', 1], 'study', 'hard', ['she', 1], 'pass', 'the exam'], [['it', 1], 'rain', 'tomorrow', ['we', 0], 'stay', 'at home'], [['he', 1], 'leave', 'now', ['he', 1], 'catch', 'the bus'], [['they', 0], 'invite', 'me', ['I', 0], 'go', 'to the party'],
    [['you', 0], 'ask', 'her', ['she', 1], 'help', 'you'], [['I', 0], 'see', 'him', ['I', 0], 'tell', 'him the news'], [['she', 1], 'win', 'the prize', ['she', 1], 'buy', 'a car'], [['my brother', 1], 'work', 'harder', ['he', 1], 'earn', 'more money'], [['you', 0], 'forget', 'your keys', ['you', 0], 'miss', 'the train'],
    [['we', 0], 'save', 'money', ['we', 0], 'visit', 'the museum'], [['he', 1], 'sleep', 'late', ['he', 1], 'miss', 'the first lesson'], [['they', 0], 'finish', 'early', ['they', 0], 'play', 'football'], [['my sister', 1], 'call', 'me', ['I', 0], 'help', 'her'], [['the students', 0], 'practise' in V ? 'practise' : 'learn', 'every day', ['they', 0], 'speak', 'English well'],
    [['you', 0], 'lose', 'your passport', ['you', 0], 'pay', 'a lot of money'], [['I', 0], 'get', 'the job', ['I', 0], 'drive', 'to work'], [['we', 0], 'leave', 'early', ['we', 0], 'arrive', 'on time'], [['she', 1], 'find', 'a cheap flight', ['she', 1], 'visit', 'her parents'], [['they', 0], 'send', 'the letter today', ['it', 1], 'arrive', 'on Friday'],
    [['I', 0], 'save', 'enough money', ['I', 0], 'buy', 'a bike'], [['she', 1], 'miss', 'the bus', ['she', 1], 'arrive', 'late'], [['we', 0], 'take', 'a taxi', ['we', 0], 'arrive', 'early'], [['he', 1], 'eat', 'too much', ['he', 1], 'feel', 'sick'], [['you', 0], 'read', 'every day', ['you', 0], 'learn', 'a lot'],
    [['my sister', 1], 'earn', 'a lot of money', ['she', 1], 'buy', 'a house'], [['the students', 0], 'work', 'hard', ['they', 0], 'pass', 'the test'], [['I', 0], 'lose', 'my keys', ['I', 0], 'call', 'a locksmith'], [['he', 1], 'meet', 'her', ['he', 1], 'tell', 'her the truth'], [['I', 0], 'get', 'a day off', ['I', 0], 'visit', 'my grandparents'],
    [['they', 0], 'pay', 'the bill', ['we', 0], 'leave', 'the restaurant'], [['my brother', 1], 'have', 'a car', ['he', 1], 'drive', 'to work'], [['she', 1], 'speak', 'French', ['she', 1], 'work', 'in Paris'], [['we', 0], 'find', 'a cheap hotel', ['we', 0], 'stay', 'three nights'], [['you', 0], 'give', 'her a call', ['she', 1], 'feel', 'happy'],
  ];
  const cs = (p) => p[0], cv = (p) => p[1], cr = (p) => p[2], rs = (p) => p[3], rv = (p) => p[4], rr = (p) => p[5];
  const lead = (s) => (s[0] === 'I' ? 'I' : s[0]);

  /* ---- g01: hiện tại đơn / tiếp diễn ---- */
  const g01 = [];
  LM.withSeed('g01', () => {
    pickN(SUBJ.flatMap((s) => ACT.map((a) => [s, a])), 200).forEach(([s, a], i) => {
      const [v, o] = a; const t = i % 5;
      if (t === 0) g01.push(fl(`${cap(s[0])} ___ (${v}) ${o} every day.`, [pres(s, v)], `Thói quen → hiện tại đơn; ${s[1] ? 'ngôi số ít thêm -s/-es' : 'giữ nguyên động từ'}.`));
      else if (t === 1) g01.push(fl(`${cap(s[0])} ___ (not/${v}) ${o} on Sundays.`, s[1] ? [`doesn't ${v}`, `does not ${v}`] : [`don't ${v}`, `do not ${v}`], 'Phủ định hiện tại đơn: do/does not + V nguyên mẫu.'));
      else if (t === 2) g01.push(fl(`Right now, ${s[0]} ___ (${v}) ${o}.`, [`${beP(s)} ${fing(v)}`], '"Right now" → hiện tại tiếp diễn: am/is/are + V-ing.'));
      else if (t === 3) g01.push(mc(`${cap(s[0])} ___ ${o} at the moment.`, `${beP(s)} ${fing(v)}`, [`${pres(s, v)}`, `${fp(v)}`, `${s[1] ? 'do' : 'does'} ${fing(v)}`], 'at the moment → tiếp diễn.'));
      else g01.push(mc(`${cap(s[0])} usually ___ ${o}.`, pres(s, v), [s[1] ? v : f3(v), `${beP(s)} ${fing(v)}`, fp(v)].filter((x) => x !== pres(s, v)), 'usually → hiện tại đơn.'));
    });
  });
  G('g01').gen = g01;

  /* ---- g02: quá khứ đơn / hiện tại hoàn thành ---- */
  const g02 = [];
  LM.withSeed('g02', () => {
    pickN(SUBJ.flatMap((s) => ACT.map((a) => [s, a])), 200).forEach(([s, a], i) => {
      const [v, o] = a; const t = i % 5; const when = ['yesterday', 'last week', 'two days ago', 'last night'][i % 4];
      if (t === 0) g02.push(fl(`${cap(s[0])} ___ (${v}) ${o} ${when}.`, [fp(v)], `${when} → quá khứ đơn.`));
      else if (t === 1) g02.push(fl(`${cap(s[0])} ___ (not/${v}) ${o} ${when}.`, [`didn't ${v}`, `did not ${v}`], 'Phủ định quá khứ đơn: did not + V.'));
      else if (t === 2) g02.push(fl(`${cap(s[0])} ${haveP(s)} already ___ (${v}) ${o}.`, [fpp(v)], 'already → hiện tại hoàn thành: have/has + V3.'));
      else if (t === 3) g02.push(mc(`${cap(s[0])} ___ ${o} ${when}.`, fp(v), [fpp(v) === fp(v) ? `${haveP(s)} ${fpp(v)}` : fpp(v), f3(v) === fp(v) ? v : f3(v), `${haveP(s)} ${fpp(v)}`].filter((x, k, a2) => x !== fp(v) && a2.indexOf(x) === k).concat(['will ' + v]).slice(0, 3), `${when} là mốc quá khứ xác định → quá khứ đơn.`));
      else g02.push(mc(`${cap(s[0])} ___ ${o} yet.`.replace('___', "hasn't/haven't ___").replace("hasn't/haven't ___", `${s[1] ? "hasn't" : "haven't"} ___`), fpp(v), [fp(v) === fpp(v) ? `${v}ing`.replace(/eing$/, 'ing') : fp(v), f3(v), v].filter((x) => x !== fpp(v)).slice(0, 3), "yet → hiện tại hoàn thành: haven't/hasn't + V3."));
    });
  });
  G('g02').gen = g02;

  /* ---- g03 / g05 / g06 / g07 / g10: câu điều kiện & câu ước ---- */
  const cond = (p, type) => {
    const S1 = lead(cs(p)), S2 = lead(rs(p)); const c1 = cs(p), r1 = rs(p);
    const pc = `${S1} ${pres(c1, cv(p))} ${cr(p)}`; const ppc = `${S1} ${fp(cv(p))} ${cr(p)}`; const pr = `${S2} will ${rv(p)} ${rr(p)}`;
    return { S1, S2, pc, ppc, pr };
  };
  const g03 = [], g05 = [], g06 = [], g07 = [];
  LM.withSeed('cond', () => {
    PAIRS.forEach((p, i) => {
      const [c1, vc, rc, r1, vr, rr_] = p; const A = c1[0] === 'I' ? 'I' : c1[0]; const B = r1[0] === 'I' ? 'I' : r1[0];
      // loại 1
      g03.push(fl(`If ${A} ___ (${vc}) ${rc}, ${B} will ${vr} ${rr_}.`, [pres(c1, vc)], 'Mệnh đề If loại 1: hiện tại đơn (không dùng will).'));
      g03.push(fl(`If ${A} ${pres(c1, vc)} ${rc}, ${B} ___ (${vr}) ${rr_}.`, [`will ${vr}`, `'ll ${vr}`], 'Vế chính loại 1: will + V.'));
      g03.push(mc(`Chọn câu đúng (loại 1):`, `If ${A} ${pres(c1, vc)} ${rc}, ${B} will ${vr} ${rr_}.`, [`If ${A} will ${vc} ${rc}, ${B} will ${vr} ${rr_}.`, `If ${A} ${fp(vc)} ${rc}, ${B} will ${vr} ${rr_}.`, `If ${A} ${pres(c1, vc)} ${rc}, ${B} would ${vr} ${rr_}.`], 'If + hiện tại đơn, will + V.'));
      g03.push(fl(`Unless ${A} ${pres(c1, vc)} ${rc}, ${B} ___ (not/${vr}) ${rr_}. (loại 1, đảo nghĩa)`, [`won't ${vr}`, `will not ${vr}`], 'Unless = if … not → vế chính vẫn phủ định bằng will not.'));
      // loại 2
      g05.push(fl(`If ${A} ___ (${vc}) ${rc}, ${B} would ${vr} ${rr_}.`, [fp(vc)], 'Mệnh đề If loại 2: quá khứ đơn.'));
      g05.push(fl(`If ${A} ${fp(vc)} ${rc}, ${B} ___ (${vr}) ${rr_}.`, [`would ${vr}`, `'d ${vr}`], 'Vế chính loại 2: would + V.'));
      g05.push(mc('Chọn câu đúng (loại 2):', `If ${A} ${fp(vc)} ${rc}, ${B} would ${vr} ${rr_}.`, [`If ${A} would ${vc} ${rc}, ${B} would ${vr} ${rr_}.`, `If ${A} ${pres(c1, vc)} ${rc}, ${B} would ${vr} ${rr_}.`, `If ${A} ${fp(vc)} ${rc}, ${B} will ${vr} ${rr_}.`], 'If + quá khứ đơn, would + V.'));
      // loại 3
      if (timeBound(p)) return;
      g06.push(fl(`If ${A} had ___ (${vc}) ${rc}, ${B} would have ${fpp(vr)} ${rr_}.`, [fpp(vc)], 'Loại 3: If + had + V3.'));
      g06.push(fl(`If ${A} had ${fpp(vc)} ${rc}, ${B} would have ___ (${vr}) ${rr_}.`, [fpp(vr)], 'Vế chính loại 3: would have + V3.'));
      g06.push(mc('Chọn câu đúng (loại 3):', `If ${A} had ${fpp(vc)} ${rc}, ${B} would have ${fpp(vr)} ${rr_}.`, [`If ${A} would have ${fpp(vc)} ${rc}, ${B} would have ${fpp(vr)} ${rr_}.`, `If ${A} ${fp(vc)} ${rc}, ${B} would have ${fpp(vr)} ${rr_}.`, `If ${A} had ${fpp(vc)} ${rc}, ${B} would ${vr} ${rr_} last year.`], 'If + had V3, would have V3.'));
      // mixed type (chọn loại)
      g05.push(mc(`"If ${A} ${fp(vc)} ${rc}, ${B} would ${vr} ${rr_}" là điều kiện loại mấy?`, 'Loại 2', ['Loại 0', 'Loại 1', 'Loại 3'], 'If + quá khứ đơn, would + V = loại 2.'));
      g03.push(mc(`"If ${A} ${pres(c1, vc)} ${rc}, ${B} will ${vr} ${rr_}" là điều kiện loại mấy?`, 'Loại 1', ['Loại 2', 'Loại 3', 'Hỗn hợp'], 'If + hiện tại đơn, will + V = loại 1.'));
      g06.push(mc(`"If ${A} had ${fpp(vc)} ${rc}, ${B} would have ${fpp(vr)} ${rr_}" nói về:`, 'Quá khứ không thể thay đổi', ['Tương lai có thể xảy ra', 'Sự thật khoa học', 'Thói quen hiện tại'], 'Loại 3 = giả định trái với quá khứ.'));
    });
    // câu ước hiện tại
    const NOW = [['I', 'have', 'more free time'], ['I', 'speak', 'English fluently'], ['we', 'live', 'near the sea'], ['she', 'know', 'the answer'], ['I', 'own', 'a car'], ['he', 'drive', 'a better car'], ['I', 'earn', 'more money'], ['they', 'live', 'closer to us'], ['my brother', 'know', 'how to cook'], ['I', 'read', 'faster']];
    const PAST = [['I', 'study', 'harder last year', 'studied'], ['I', 'take', 'that job', 'took'], ['we', 'leave', 'earlier', 'left'], ['he', 'tell', 'the truth', 'told'], ['she', 'buy', 'that dress', 'bought'], ['I', 'call', 'her yesterday', 'called'], ['they', 'save', 'more money', 'saved'], ['I', 'eat', 'less sugar', 'ate'], ['we', 'meet', 'him earlier', 'met'], ['she', 'write', 'to me', 'wrote']];
    NOW.forEach(([s, v, r]) => {
      g07.push(fl(`I wish ${s} ___ (${v}) ${r}.`, [fp(v)], 'Ước hiện tại: wish + quá khứ đơn.'));
      g07.push(mc(`Chọn câu đúng:`, `I wish ${s} ${fp(v)} ${r}.`, [`I wish ${s} ${v} ${r}.`, `I wish ${s} will ${v} ${r}.`, `I wish ${s} would have ${fpp(v)} ${r}.`], 'wish + quá khứ đơn (ước hiện tại).'));
      g07.push(mc(`"I wish ${s} ${fp(v)} ${r}" – thực tế là:`, 'Hiện tại điều đó KHÔNG đúng', ['Hiện tại điều đó đúng', 'Điều đó sẽ xảy ra ở tương lai', 'Điều đó đã xảy ra rồi'], 'wish trái với sự thật hiện tại.'));
    });
    PAST.forEach(([s, v, r, p2]) => {
      g07.push(fl(`I wish ${s} ___ (${v}) ${r}.`, [`had ${fpp(v)}`], 'Ước quá khứ: wish + had V3.'));
      g07.push(fl(`If only ${s} ___ (${v}) ${r}!`, [`had ${fpp(v)}`], 'If only + had V3 = tiếc nuối quá khứ.'));
      g07.push(mc('Chọn câu đúng:', `I wish ${s} had ${fpp(v)} ${r}.`, [`I wish ${s} ${p2} ${r}.`, `I wish ${s} would ${v} ${r}.`, `I wish ${s} have ${fpp(v)} ${r}.`], 'Ước quá khứ → had V3.'));
    });
  });
  G('g03').gen = g03; G('g05').gen = g05; G('g06').gen = g06; G('g07').gen = g07;
  // g10: trộn loại 3→2 và đổi từ nối
  const g10 = [];
  LM.withSeed('g10', () => {
    PAIRS.forEach((p) => {
      if (timeBound(p)) return;
      const [c1, vc, rc, r1, vr, rr_] = p; const A = lead(c1), B = lead(r1);
      g10.push(fl(`If ${A} had ${fpp(vc)} ${rc} last year, ${B} would now ___ (${vr}) ${rr_}. (hỗn hợp 3→2)`, [vr], 'Mixed 3→2: If + had V3, would + V.'));
      g10.push(mc(`Chọn từ nối phù hợp: ${cap(B)} will ${vr} ${rr_} ___ ${A} ${pres(c1, vc)} ${rc}. (miễn là)`, 'as long as', ['unless', 'in case', 'otherwise'], 'as long as = miễn là.'));
      g10.push(mc(`${cap(B)} will not ${vr} ${rr_} ___ ${A} ${pres(c1, vc)} ${rc}. (trừ khi)`, 'unless', ['as long as', 'provided that', 'even if'], 'unless = if not.'));
    });
  });
  G('g10').gen = g10;

  /* ---- g04: so sánh ---- */
  const ADJ = [['tall', 'building', 'taller', 'tallest'], ['big', 'house', 'bigger', 'biggest'], ['hot', 'summer', 'hotter', 'hottest'], ['fast', 'car', 'faster', 'fastest'], ['cheap', 'phone', 'cheaper', 'cheapest'], ['easy', 'exam', 'easier', 'easiest'], ['happy', 'child', 'happier', 'happiest'], ['heavy', 'bag', 'heavier', 'heaviest'], ['long', 'river', 'longer', 'longest'], ['expensive', 'watch', 'more expensive', 'most expensive'], ['interesting', 'book', 'more interesting', 'most interesting'], ['beautiful', 'garden', 'more beautiful', 'most beautiful'], ['difficult', 'test', 'more difficult', 'most difficult'], ['important', 'meeting', 'more important', 'most important'], ['comfortable', 'sofa', 'more comfortable', 'most comfortable'], ['dangerous', 'road', 'more dangerous', 'most dangerous'], ['popular', 'singer', 'more popular', 'most popular'], ['good', 'film', 'better', 'best'], ['bad', 'weather', 'worse', 'worst'], ['small', 'room', 'smaller', 'smallest'], ['old', 'temple', 'older', 'oldest'], ['busy', 'street', 'busier', 'busiest']];
  const g04 = [];
  LM.withSeed('g04', () => {
    ADJ.forEach(([a, n, c, s]) => {
      g04.push(fl(`This ${n} is ___ (${a}) than that one.`, [c], 'So sánh hơn.'));
      g04.push(fl(`It is the ___ (${a}) ${n} in the city.`, [s], 'So sánh nhất: the + adj-est / the most + adj.'));
      g04.push(mc(`This ${n} is ___ than that one.`, c, [c.startsWith('more ') ? c.replace('more ', 'most ') : 'more ' + c, a + 'er', c.startsWith('more ') ? a + 'er' : s].filter((x) => x !== c).slice(0, 3), 'Chọn đúng dạng so sánh hơn.'));
      g04.push(mc(`It is the ___ ${n} I have ever seen.`, s, [c, a, 'most ' + (c.startsWith('more ') ? a : c)].filter((x) => x !== s).slice(0, 3), 'So sánh nhất.'));
    });
    const MOD = [['You ___ wear a helmet. It is the law.', 'must', ['can', 'might', 'could']], ['You look tired. You ___ rest.', 'should', ['must', "mustn't", "can't"]], ['___ I open the window? (xin phép)', 'May', ['Must', 'Should', 'Would']], ['You ___ park here. It is forbidden.', "mustn't", ["don't have to", "needn't", 'might']], ['I ___ swim when I was five.', 'could', ['can', 'must', 'should']], ['It is Sunday. We ___ go to school.', "don't have to", ["mustn't", "can't", 'must']], ['She ___ be at home. The lights are on.', 'must', ["mustn't", 'can to', 'should to']], ['You ___ see a doctor if the pain continues.', 'should', ['might', 'can', 'will to']]];
    MOD.forEach(([q, a, b]) => g04.push(mc(q, a, b, 'Chọn modal đúng nghĩa.')));
  });
  G('g04').gen = g04;

  /* ---- g08: bị động ---- */
  const PASS = [['The report', 'write', 0], ['The window', 'break', 0], ['The car', 'steal', 0], ['The letter', 'send', 0], ['The bridge', 'build', 0], ['The cake', 'make', 0], ['The money', 'pay', 0], ['The door', 'open', 0], ['The keys', 'find', 1], ['The rooms', 'clean', 1], ['The emails', 'send', 1], ['The windows', 'break', 1], ['The cars', 'build', 1], ['The photos', 'take', 1]];
  const g08 = [];
  LM.withSeed('g08', () => {
    PASS.forEach(([n, v, pl]) => {
      const be = pl ? 'were' : 'was', bp = pl ? 'are' : 'is', hv = pl ? 'have' : 'has';
      g08.push(fl(`${n} ___ (${v}) yesterday.`, [`${be} ${fpp(v)}`], 'Quá khứ bị động: was/were + V3.'));
      g08.push(fl(`${n} will ___ (${v}) tomorrow.`, [`be ${fpp(v)}`], 'Tương lai bị động: will be + V3.'));
      g08.push(fl(`${n} must ___ (${v}) today.`, [`be ${fpp(v)}`], 'modal + be + V3.'));
      g08.push(mc(`${n} ___ already.`, `${hv} been ${fpp(v)}`, [`${hv} ${fpp(v)}`, `${be} ${fpp(v)}`, `${bp} ${fing(v)}`], 'already → hiện tại hoàn thành bị động: have/has been + V3.'));
      g08.push(mc(`${n} ___ every week.`, `${bp} ${fpp(v)}`, [`${bp} ${v}`, `${be} ${fpp(v)}`, `${hv} ${fpp(v)}`], 'Hiện tại bị động: am/is/are + V3.'));
    });
  });
  G('g08').gen = g08;

  /* ---- g09: mệnh đề quan hệ ---- */
  const REL = [];
  const PERSON = ['The woman', 'The man', 'The student', 'The doctor', 'The teacher', 'The girl', 'The boy', 'The neighbour'];
  const PPRED = ['lives next door', 'works here', 'called you yesterday', 'won the prize', 'sits next to me', 'helped us', 'teaches maths', 'lost her bag'];
  const THING = ['The book', 'The car', 'The phone', 'The film', 'The house', 'The laptop', 'The jacket'];
  const TPRED = ['I bought last week', 'she recommended', 'we saw yesterday', 'he lent me', 'is on the table', 'costs a lot of money', 'broke yesterday'];
  const PLACE = ['The café', 'The school', 'The city', 'The restaurant', 'The hotel', 'The village', 'The park'];
  const PL = ['we had dinner', 'I studied as a child', 'they met', 'my parents grew up', 'we stayed last summer', 'I first saw her'];
  const OWN = [['The girl', 'bag was stolen'], ['The man', 'car broke down'], ['The boy', 'mother is a nurse'], ['The woman', 'dog barked all night'], ['The students', 'exams were cancelled']];
  LM.withSeed('g09', () => {
    PERSON.forEach((n, i) => { const p = PPRED[i]; REL.push(mc(`${n} ___ ${p} is my friend.`, 'who', ['which', 'where', 'whose'], 'Chỉ người làm chủ ngữ → who/that.')); REL.push(fl(`${n} ___ ${p} is very kind. (who/that)`, ['who', 'that'], 'Người làm chủ ngữ → who/that.')); });
    THING.forEach((n, i) => { const p = TPRED[i]; REL.push(mc(`${n} ${i % 2 ? 'that' : 'which'} ${p} was great.`.replace(/^(.*?) (that|which) (.*)$/, '$1 ___ $3'), i % 2 ? 'that' : 'which', ['who', 'where', 'whose'].filter((x) => x !== (i % 2 ? 'that' : 'which')).slice(0, 3), 'Chỉ vật → which/that.')); });
    PLACE.forEach((n, i) => { const p = PL[i % PL.length]; REL.push(mc(`${n} ___ ${p} was lovely.`, 'where', ['who', 'which', 'whose'], 'Chỉ nơi chốn → where.')); REL.push(fl(`${n} ___ ${p} was lovely. (who/which/where)`, ['where'], 'Chỉ nơi chốn → where.')); });
    OWN.forEach(([n, p]) => { REL.push(mc(`${n} ___ ${p} is upset.`, 'whose', ['who', 'which', 'where'], 'Sở hữu → whose.')); REL.push(fl(`${n} ___ ${p} is upset. (who/whose)`, ['whose'], 'Sở hữu → whose.')); });
    // gộp câu
    [['I have a friend. She speaks five languages.', 'I have a friend who speaks five languages.', ['I have a friend which speaks five languages.', 'I have a friend where speaks five languages.', 'I have a friend whose speaks five languages.']], ['This is the shop. I bought my shoes there.', 'This is the shop where I bought my shoes.', ['This is the shop who I bought my shoes.', 'This is the shop whose I bought my shoes.', 'This is the shop which I bought my shoes there.']], ['The man is my uncle. His car is red.', 'The man whose car is red is my uncle.', ['The man who car is red is my uncle.', 'The man which car is red is my uncle.', 'The man where car is red is my uncle.']], ['I read a book. It was about space.', 'I read a book which was about space.', ['I read a book who was about space.', 'I read a book where was about space.', 'I read a book whose was about space.']]].forEach(([q, g, b]) => REL.push(mc(`Gộp hai câu: "${q}"`, g, b, 'Chọn từ quan hệ đúng.')));
  });
  G('g09').gen = REL;

  /* ---- g19: mạo từ & lượng từ ---- */
  const ART = [['apple', 'an'], ['book', 'a'], ['hour', 'an'], ['university', 'a'], ['umbrella', 'an'], ['teacher', 'a'], ['engineer', 'an'], ['European country', 'a'], ['honest man', 'an'], ['uniform', 'a'], ['egg', 'an'], ['one-way ticket', 'a'], ['orange', 'an'], ['unique idea', 'a'], ['MP3 player', 'an'], ['useful tool', 'a']];
  const g19 = [];
  LM.withSeed('g19', () => {
    ART.forEach(([n, a]) => g19.push(mc(`I need ___ ${n}.`, a, ['a', 'an', 'the', '—'].filter((x) => x !== a), `${a} đứng trước ${n} (dựa vào ÂM đầu).`)));
    [['sun', 'the'], ['moon', 'the'], ['best student', 'the'], ['piano', 'the']].forEach(([n, a]) => g19.push(mc(`${n === 'best student' ? 'She is' : n === 'piano' ? 'He plays' : 'Look at'} ___ ${n}${n === 'best student' ? ' in my class' : ''}.`, a, ['a', 'an', '—'], 'Duy nhất/so sánh nhất/nhạc cụ → the.')));
    const UN = ['water', 'advice', 'information', 'homework', 'furniture', 'news', 'money', 'luggage', 'traffic', 'rice', 'milk', 'music'];
    const CN = [['book', 'books'], ['student', 'students'], ['chair', 'chairs'], ['idea', 'ideas'], ['car', 'cars'], ['friend', 'friends'], ['apple', 'apples'], ['problem', 'problems']];
    UN.forEach((n) => { g19.push(mc(`How ___ ${n} do you need?`, 'much', ['many', 'few', 'a few'], `${n} không đếm được → much.`)); });
    CN.forEach(([s, p]) => { g19.push(mc(`How ___ ${p} are there?`, 'many', ['much', 'little', 'a little'], `${p} đếm được → many.`)); g19.push(mc(`There are only ___ ${p} left. (rất ít)`, 'few', ['little', 'much', 'a little'], 'few + danh từ đếm được số nhiều.')); });
    ['advice', 'information', 'furniture', 'luggage', 'homework', 'news'].forEach((n) => g19.push(mc(`Chọn câu đúng:`, `I need some ${n}.`, [`I need an ${n}.`, `I need ${n}s.`, `I need a ${n}.`], `${n} không đếm được: không a/an, không -s.`)));
  });
  G('g19').gen = g19;

  /* ---- g20: V-ing hay to V ---- */
  const CTRL = [['enjoy', 'enjoys', 'ing'], ['avoid', 'avoids', 'ing'], ['finish', 'finishes', 'ing'], ['keep', 'keeps', 'ing'], ['suggest', 'suggests', 'ing'], ['consider', 'considers', 'ing'], ['admit', 'admits', 'ing'], ['deny', 'denies', 'ing'], ['mind', 'minds', 'ing'], ['want', 'wants', 'to'], ['decide', 'decides', 'to'], ['hope', 'hopes', 'to'], ['plan', 'plans', 'to'], ['agree', 'agrees', 'to'], ['refuse', 'refuses', 'to'], ['promise', 'promises', 'to'], ['manage', 'manages', 'to'], ['learn', 'learns', 'to'], ['expect', 'expects', 'to'], ['offer', 'offers', 'to']];
  const VO = [['play', 'football'], ['watch', 'TV'], ['cook', 'dinner'], ['clean', 'the kitchen'], ['learn', 'French'], ['visit', 'the museum'], ['read', 'a book'], ['write', 'a report'], ['help', 'the neighbours'], ['find', 'a new job'], ['buy', 'a bike'], ['call', 'her mother']];
  const g20 = [];
  LM.withSeed('g20', () => {
    CTRL.forEach(([c, c3, t], i) => {
      [0, 1].forEach((k) => {
        const [v, o] = VO[(i * 2 + k * 5) % VO.length]; const S2 = k ? ['She', 1] : ['They', 0]; const cc = S2[1] ? c3 : c; const ans = t === 'ing' ? fing(v in V ? v : 'play') : 'to ' + v;
        if (!(v in V)) return;
        g20.push(fl(`${S2[0]} ${cc} ___ (${v}) ${o}.`, [t === 'ing' ? fing(v) : `to ${v}`], `${c} + ${t === 'ing' ? 'V-ing' : 'to V'}.`));
        g20.push(mc(`${S2[0]} ${cc} ___ ${o}.`, t === 'ing' ? fing(v) : `to ${v}`, [t === 'ing' ? `to ${v}` : fing(v), v, t === 'ing' ? `${v}ed`.replace(/eed$/, 'ed') : `to ${fing(v)}`].filter((x, i2, a2) => a2.indexOf(x) === i2), `${c} đi với ${t === 'ing' ? 'V-ing' : 'to V'}.`));
      });
    });
    [['I look forward to ___ you.', 'seeing', ['see', 'to see', 'saw'], 'look forward to + V-ing (to là giới từ).'], ['She is good at ___ pictures.', 'drawing', ['draw', 'to draw', 'drew'], 'giới từ + V-ing.'], ['He is interested in ___ Japanese.', 'learning', ['learn', 'to learn', 'learned'], 'giới từ + V-ing.'], ['Thank you for ___ me.', 'helping', ['help', 'to help', 'helped'], 'giới từ + V-ing.'], ['It is worth ___ this museum.', 'visiting', ['visit', 'to visit', 'visited'], 'worth + V-ing.'], ['I am used to ___ up early.', 'getting', ['get', 'to get', 'got'], 'be used to + V-ing.'], ['We used to ___ in Hue.', 'live', ['living', 'lived', 'to living'], 'used to + V.'], ['She stopped ___ when she got ill.', 'smoking', ['to smoke', 'smoke', 'smoked'], 'Bỏ hẳn → stop V-ing.'], ['Remember ___ the door before you leave.', 'to lock', ['locking', 'lock', 'locked'], 'Nhớ để làm → remember to V.'], ['Don\'t forget ___ your homework.', 'to do', ['doing', 'do', 'did'], 'forget to V = quên chưa làm.']].forEach(([q, a, b, w]) => g20.push(mc(q, a, b, w)));
  });
  G('g20').gen = g20;

  /* ---- g22: câu hỏi đuôi ---- */
  const TS = [['you', 'you', 0], ['we', 'we', 0], ['they', 'they', 0], ['he', 'he', 1], ['she', 'she', 1], ['my brother', 'he', 1], ['my sister', 'she', 1], ['the students', 'they', 0], ['my parents', 'they', 0]];
  const ADJL = ['tired', 'busy', 'late', 'ready', 'happy', 'hungry'];
  const g22 = [];
  LM.withSeed('g22', () => {
    TS.forEach(([s, pr, sg], i) => {
      const a = ACT[(i * 3) % ACT.length], b = ACT[(i * 3 + 5) % ACT.length]; const aux = sg ? "doesn't" : "don't"; const aux2 = sg ? 'does' : 'do';
      g22.push(fl(`${cap(s)} ${sg ? f3(a[0]) : a[0]} ${a[1]}, ___ ${pr}?`, [`${aux}`, `${aux.replace("n't", ' not')}`, `${aux} ${pr}`, `${aux.replace("n't", ' not')} ${pr}`], 'Khẳng định → đuôi phủ định.'));
      g22.push(fl(`${cap(s)} ${aux} ${b[0]} ${b[1]}, ___ ${pr}?`, [`${aux2}`, `${aux2} ${pr}`], 'Phủ định → đuôi khẳng định.'));
      g22.push(fl(`${cap(s)} ${fp(a[0])} ${a[1]} yesterday, ___ ${pr}?`, [`didn't`, `did not`, `didn't ${pr}`, `did not ${pr}`], 'Quá khứ khẳng định → didn\'t.'));
      const be = s === 'you' ? 'are' : sg ? 'is' : 'are'; const ad = ADJL[i % ADJL.length];
      g22.push(fl(`${cap(s)} ${be} ${ad}, ___ ${pr}?`, [`${be}n't`, `${be} not`, `${be}n't ${pr}`, `${be} not ${pr}`], 'to be khẳng định → đuôi be phủ định.'));
      g22.push(mc(`${cap(s)} can ${a[0]} ${a[1]}, ___?`, `can't ${pr}`, [`can ${pr}`, `${aux} ${pr}`, `isn't ${pr}`], 'can khẳng định → can\'t.'));
      g22.push(mc(`${cap(s)} ${be}n't ${ad}, ___?`, `${be} ${pr}`, [`${be}n't ${pr}`, `${aux2} ${pr}`, `won't ${pr}`], 'Phủ định → đuôi khẳng định.'));
    });
    [['Could you tell me where ___?', 'the station is', ['is the station', 'does the station', 'station is'], 'Gián tiếp: trật tự khẳng định.'], ['Do you know what time ___?', 'it starts', ['does it start', 'starts it', 'it does start'], 'Gián tiếp: S + V.'], ['I wonder where ___.', 'she lives', ['does she live', 'lives she', 'she does live'], 'Gián tiếp: không đảo ngữ.'], ['Can you tell me how much ___?', 'it costs', ['does it cost', 'costs it', 'it does cost'], 'Gián tiếp.']].forEach(([q, a, b, w]) => g22.push(mc(q, a, b, w)));
  });
  G('g22').gen = g22;

  /* ---- g21: cấu tạo từ (danh sách viết tay) ---- */
  const WF = [['kind', 'kindness', 'Her ___ to strangers is well known.'], ['decide', 'decision', 'It was a difficult ___ to make.'], ['confident', 'confidently', 'He answered the questions ___.'], ['possible', 'impossible', 'It is ___ to finish this in one hour.'], ['success', 'successful', 'She is a very ___ businesswoman.'], ['create', 'creative', 'He has a very ___ mind.'], ['develop', 'development', 'The ___ of new technology is rapid.'], ['employ', 'employment', 'Young people often struggle to find ___.'], ['happy', 'happiness', 'Money cannot buy ___.'], ['care', 'carefully', 'Please drive ___ in the rain.'], ['agree', 'disagreement', 'There was a serious ___ between them.'], ['person', 'personal', 'This is a ___ matter.'], ['strong', 'strength', 'Regular exercise builds ___.'], ['wide', 'widen', 'They plan to ___ the road next year.'], ['popular', 'popularity', 'The ___ of the game is growing.'], ['education', 'educational', 'This is an ___ programme for children.'], ['danger', 'dangerous', 'Swimming here is ___.'], ['health', 'healthy', 'Eat a ___ diet every day.'], ['act', 'activity', 'Physical ___ is good for the heart.'], ['differ', 'difference', 'There is a big ___ between the two.'], ['produce', 'production', 'Car ___ increased last year.'], ['hope', 'hopeless', 'The situation seems ___.'], ['use', 'useful', 'This dictionary is very ___.'], ['believe', 'unbelievable', 'The story was ___.'], ['pollute', 'pollution', 'Air ___ is a serious problem.'], ['friend', 'friendship', 'Their ___ lasted for years.'], ['argue', 'argument', 'They had an ___ about money.'], ['please', 'pleasant', 'We had a very ___ evening.'], ['enjoy', 'enjoyable', 'It was an ___ trip.'], ['compete', 'competition', 'There is fierce ___ in this industry.'], ['depend', 'dependent', 'Children are ___ on their parents.'], ['responsible', 'responsibility', 'Taking ___ is part of growing up.'], ['assist', 'assistance', 'Thank you for your ___.'], ['complete', 'completely', 'I ___ forgot about the meeting.'], ['energy', 'energetic', 'She is a very ___ teacher.'], ['organise', 'organisation', 'She works for a charity ___.'], ['simple', 'simplify', 'We need to ___ the rules.'], ['major', 'majority', 'The ___ of students passed.'], ['able', 'unable', 'I am ___ to attend the meeting.'], ['regular', 'regularly', 'He exercises ___.']];
  G('g21').gen = WF.map(([r, a, q]) => fl(`${q.replace('___', '___ (' + r + ')')}`, [a], `Dạng đúng của <b>${r}</b> trong câu này: <b>${a}</b>.`)).concat(WF.slice(0, 30).map(([r, a, q]) => mc(q, a, LM.shuffle(WF.filter((x) => x[1] !== a)).slice(0, 3).map((x) => x[1]), `Chọn dạng từ phù hợp loại từ: ${a}.`)));

  /* ---- g18: tương lai & quá khứ tiếp diễn ---- */
  const g18 = [];
  LM.withSeed('g18', () => {
    pickN(SUBJ.flatMap((s) => ACT.map((a) => [s, a])), 90).forEach(([s, a], i) => {
      const [v, o] = a; const t = i % 6;
      if (t === 0) g18.push(fl(`At 8 p.m. last night, ${s[0]} ___ (${v}) ${o}.`, [`${beS(s)} ${fing(v)}`], 'Thời điểm xác định trong quá khứ → quá khứ tiếp diễn.'));
      else if (t === 1) g18.push(fl(`${cap(s[0])} ___ (${v}) ${o} when I called.`, [`${beS(s)} ${fing(v)}`], 'Đang diễn ra thì bị cắt ngang → was/were V-ing.'));
      else if (t === 2) g18.push(fl(`I think ${s[0]} ___ (${v}) ${o} next week.`, [`will ${v}`, `'ll ${v}`], 'I think + will (dự đoán/quyết định chủ quan).'));
      else if (t === 3) g18.push(mc(`${cap(s[0])} ___ ${o} when the lights went out.`, `${beS(s)} ${fing(v)}`, [fp(v), `${haveP(s)} ${fpp(v)}`, `will ${v}`], 'Hành động đang diễn ra bị cắt ngang.'));
      else if (t === 4) g18.push(fl(`${cap(s[0])} ___ (${v}) ${o} this weekend. Everything is arranged.`, [`${beP(s)} ${fing(v)}`, `${beP(s)} going to ${v}`], 'Đã sắp xếp chắc chắn → hiện tại tiếp diễn / be going to.'));
      else g18.push(mc(`While ${s[0]} ${beS(s)} ${fing(v)} ${o}, the phone ___.`, 'rang', ['was ringing', 'rings', 'has rung'], 'Hành động ngắn cắt ngang → quá khứ đơn.'));
    });
  });
  G('g18').gen = g18;

  /* ---- g12: câu tường thuật ---- */
  const g12 = [];
  LM.withSeed('g12', () => {
    ACT.forEach(([v, o], i) => {
      const sp = i % 2 ? ['she', 'She'] : ['he', 'He'];
      g12.push(fl(`"I ${v} ${o} every day," ${sp[0]} said. → ${sp[1]} said ${sp[0]} ___ (${v}) ${o} every day.`, [fp(v)], 'Tường thuật lùi thì: hiện tại đơn → quá khứ đơn.'));
      g12.push(fl(`"I will ${v} ${o} tomorrow," ${sp[0]} said. → ${sp[1]} said ${sp[0]} ___ ${v} ${o} the next day.`, ['would'], 'will → would; tomorrow → the next day.'));
      g12.push(fl(`"I have ${fpp(v)} ${o}," ${sp[0]} said. → ${sp[1]} said ${sp[0]} ___ ${fpp(v)} ${o}.`, ['had'], 'Hiện tại hoàn thành → quá khứ hoàn thành (had V3).'));
      g12.push(fl(`"Do you ${v} ${o}?" ${sp[0]} asked me. → ${sp[1]} asked me ___ I ${fp(v)} ${o}.`, ['if', 'whether'], 'Câu hỏi Yes/No → if / whether.'));
      g12.push(fl(`"${cap(v)} ${o}," the teacher told us. → The teacher told us ___ (${v}) ${o}.`, [`to ${v}`], 'Mệnh lệnh → told + O + to V.'));
      g12.push(fl(`"Don't ${v} ${o}," the teacher told us. → The teacher told us ___ (${v}) ${o}.`, [`not to ${v}`], 'Mệnh lệnh phủ định → not to V.'));
      g12.push(mc(`"Where do you ${v}?" ${sp[0]} asked. → ${sp[1]} asked where ___.`, `I ${fp(v)}`, [`did I ${v}`, `do I ${v}`, `I ${v}`], 'Câu hỏi gián tiếp: không đảo ngữ, lùi thì.'));
    });
  });
  G('g12').gen = g12;

  /* ---- g13: modal phỏng đoán ---- */
  const g13 = [];
  LM.withSeed('g13', () => {
    const PRES = [['The lights are on and the music is loud.', 'be at home', 'must'], ["His car isn't in the garage and the door is locked.", 'be at home', "can't"], ['She is yawning and rubbing her eyes.', 'be tired', 'must'], ["I'm not sure, but the shop looks dark.", 'be closed', 'might'], ['He has been working for 14 hours.', 'be exhausted', 'must'], ['She only started learning English yesterday.', 'speak it fluently', "can't"], ['There are dark clouds in the sky.', 'rain soon', 'might'], ['He is wearing a school uniform.', 'be a student', 'must']];
    const PAST = [['The ground is wet this morning.', 'rain', 'overnight', 'must'], ['She is not answering her phone.', 'forget', 'to charge it', 'might'], ['He passed the exam easily.', 'study', 'hard', 'must'], ['They did not arrive.', 'miss', 'their flight', 'might'], ['He was at work all day yesterday.', 'go', 'to the cinema', "can't"], ['She has a new car.', 'win', 'the lottery', 'might'], ['The cake is gone.', 'eat', 'it', 'must'], ["He doesn't know the news.", 'read', 'the paper', "can't"]];
    const lab = { must: 'chắc chắn là', "can't": 'chắc chắn là KHÔNG', might: 'có thể' };
    PRES.forEach(([clue, ph, m]) => ['He', 'She', 'They'].forEach((sj) => g13.push(mc(`${clue} ${sj} ___ ${ph}.`, m, ['must', "can't", 'might', 'should'].filter((x) => x !== m).slice(0, 3), `${m} = ${lab[m]}.`))));
    PAST.forEach(([clue, v, rest, m]) => ['He', 'She', 'They'].forEach((sj) => g13.push(mc(`${clue} ${sj} ___ ${fpp(v)} ${rest}.`, `${m} have`, [`${m === 'must' ? "can't" : 'must'} have`, `${m === 'might' ? 'should' : 'might'} have`, 'should have'].filter((x, k, a2) => x !== `${m} have` && a2.indexOf(x) === k).slice(0, 3), `${m} have + V3 = suy đoán quá khứ (${lab[m]}).`))));
    const FR = ['You ___ {pp} {o} earlier – now it is too late.', 'You ___ {pp} {o} – it caused trouble.', 'I ___ {pp} {o} – it was not necessary.'];
    ['should have', "shouldn't have", "needn't have"].forEach((m, k) => ACT.slice(0, 10).forEach(([v, o]) => g13.push(mc(FR[k].replace('{pp}', fpp(v)).replace('{o}', o), m, ['should have', "shouldn't have", "needn't have", 'must have'].filter((x) => x !== m).slice(0, 3), ['should have = lẽ ra nên (nhưng đã không).', "shouldn't have = lẽ ra không nên.", "needn't have = đã làm nhưng không cần."][k]))));
  });
  G('g13').gen = g13;

  /* ---- g11: wish would / it's time / would rather / as if ---- */
  const g11 = [];
  LM.withSeed('g11', () => {
    const SUB3 = ['he', 'she', 'they', 'my brother', 'my sister', 'you'];
    const ANN = ['making so much noise', 'interrupting me', 'playing loud music at night', 'shouting at the children', 'talking during the film', 'leaving dirty dishes here'];
    SUB3.forEach((s, i) => ANN.forEach((a, k) => { if ((i + k) % 2) return; g11.push(fl(`I wish ${s} ___ (stop) ${a}.`, ['would stop'], 'Phàn nàn hành vi của người khác: wish + would.')); }));
    pickN(['we', 'they', 'you', 'he', 'she'].flatMap((s) => ACT.map((a) => [s, a])), 40).forEach(([s, [v, o]], i) => {
      if (i % 2) g11.push(fl(`It is high time ${s} ___ (${v}) ${o}.`, [fp(v)], "It's (high) time + S + quá khứ đơn."));
      else g11.push(fl(`I would rather you ___ (${v}) ${o} now.`, [fp(v)], 'would rather + S + quá khứ đơn.'));
    });
    [['He talks as if he ___ (be) the boss.', ['were', 'was']], ['She spends money as if she ___ (be) a millionaire.', ['were', 'was']], ['He looked as if he ___ (see) a ghost.', ['had seen']], ['They behaved as though nothing ___ (happen).', ['had happened']], ["It's time we ___ (leave).", ['left']], ["I'd rather you ___ (not/smoke) here.", ["didn't smoke", 'did not smoke']], ["It's about time the government ___ (take) action.", ['took']], ['I wish it ___ (stop) raining.', ['would stop']]].forEach(([q, a]) => g11.push(fl(q, a, "Giả định nâng cao: as if / it's time / would rather / wish + would.")));
  });
  G('g11').gen = g11;

  /* ---- g14: đảo ngữ ---- */
  const g14 = [];
  LM.withSeed('g14', () => {
    PAIRS.forEach((p) => {
      if (timeBound(p)) return; const [c1, vc, rc, r1, vr, rr_] = p; const A = lead(c1), B = lead(r1);
      g14.push(mc(`Viết lại bằng đảo ngữ: "If ${A} had ${fpp(vc)} ${rc}, ${B} would have ${fpp(vr)} ${rr_}."`, `Had ${A} ${fpp(vc)} ${rc}, ${B} would have ${fpp(vr)} ${rr_}.`, [`Have ${A} ${fpp(vc)} ${rc}, ${B} would have ${fpp(vr)} ${rr_}.`, `Did ${A} ${vc} ${rc}, ${B} would have ${fpp(vr)} ${rr_}.`, `Would ${A} have ${fpp(vc)} ${rc}, ${B} would have ${fpp(vr)} ${rr_}.`], 'Loại 3 đảo ngữ: Had + S + V3.'));
      g14.push(fl(`___ ${A} ${fpp(vc)} ${rc}, ${B} would have ${fpp(vr)} ${rr_}. (If … had → đảo ngữ)`, ['had', 'Had'], 'Had + S + V3.'));
    });
    PAIRS.forEach((p) => {
      const [c1, vc, rc, r1, vr, rr_] = p; const A = lead(c1), B = lead(r1);
      g14.push(mc(`Viết lại trang trọng: "If ${A} ${pres(c1, vc)} ${rc}, ${B} will ${vr} ${rr_}."`, `Should ${A} ${vc} ${rc}, ${B} will ${vr} ${rr_}.`, [`Would ${A} ${vc} ${rc}, ${B} will ${vr} ${rr_}.`, `Were ${A} ${vc} ${rc}, ${B} will ${vr} ${rr_}.`, `Had ${A} ${vc} ${rc}, ${B} will ${vr} ${rr_}.`], 'Loại 1 đảo ngữ: Should + S + V.'));
    });
    pickN(ACT, 22).forEach(([v, o], i) => {
      const s = ['she', 'he', 'they', 'we'][i % 4];
      g14.push(mc(`Never ___ I ${fpp(v)} ${o} like this before.`, 'have', ['did', 'had', 'do'], 'Never + trợ động từ + S + V3.'));
      g14.push(fl(`Hardly ___ ${s} ${fpp(v)} ${o} when the phone rang.`, ['had'], 'Hardly + had + S + V3 … when.'));
      g14.push(fl(`Not only ___ ${s} ${v} ${o}, but also did it very well.`, ['did'], 'Not only + trợ động từ + S + V.'));
    });
  });
  G('g14').gen = g14;

  /* ---- g15: câu chẻ & nhấn mạnh ---- */
  const g15 = [];
  LM.withSeed('g15', () => {
    pickN(SUBJ.flatMap((s) => ACT.map((a) => [s, a])), 60).forEach(([s, [v, o]], i) => {
      if (i % 3 === 0) g15.push(fl(`It was ${s[0]} who ___ (${v}) ${o} yesterday.`, [fp(v)], 'It was + S + who + V2 (nhấn mạnh người làm).'));
      else if (i % 3 === 1) g15.push(mc(`${cap(s[0])} ___ ${v} ${o}! (nhấn mạnh, quá khứ)`, 'did', ['does', 'do', 'was'], 'Trợ động từ nhấn mạnh: did + V.'));
      else g15.push(mc(`What ${s[0]} ${pres(s, v)} is ___.`, o, [`to ${v}`, fing(v), fp(v)], 'What-cleft: What + S + V + is + N.'));
    });
    [['It is education ___ shapes a nation.', 'that'], ['It was in 2019 ___ I moved to Hanoi.', 'that'], ['___ I need is a good night\'s sleep.', 'What'], ['All I want ___ to pass this exam.', 'is'], ['The reason why I am late ___ that the traffic was terrible.', 'is']].forEach(([q, a]) => g15.push(fl(q, [a, a.toLowerCase()], 'Cấu trúc nhấn mạnh.')));
  });
  G('g15').gen = g15;

  /* ---- g16: mệnh đề phân từ ---- */
  const g16 = [];
  LM.withSeed('g16', () => {
    ACT.forEach(([v, o], i) => {
      const S2 = ['he', 'she', 'they', 'we'][i % 4];
      g16.push(fl(`___ (${v}) ${o}, ${S2} felt relaxed.`, [fing(v)], 'V-ing: hai hành động cùng chủ ngữ, xảy ra gần nhau/đồng thời.'));
      g16.push(fl(`___ (${v}) ${o}, ${S2} went home.`, [`having ${fpp(v)}`], 'Having + V3: hành động xảy ra trước.'));
      g16.push(mc(`Rút gọn: "${cap(S2)} ${fp(v)} ${o}, and then ${S2} left."`, `Having ${fpp(v)} ${o}, ${S2} left.`, [`${cap(fing(v))} ${o}, ${S2} left.`.replace(/^(\w)/, (m) => m.toUpperCase()), `To ${v} ${o}, ${S2} left.`, `${cap(fpp(v))} ${o}, ${S2} left.`].filter((x, k, a) => a.indexOf(x) === k), 'Having + V3 = sau khi đã làm.'));
    });
    [['The woman ___ (stand) at the door is my teacher.', ['standing']], ['The cake ___ (make) by my mom was delicious.', ['made']], ['The report, ___ (write) last year, is still useful.', ['written']], ['The students ___ (wait) outside are from Japan.', ['waiting']], ['___ (be) tired, she went to bed early.', ['being']], ['___ (not/know) the answer, he stayed silent.', ['not knowing']], ['The houses ___ (build) in the 1990s are cheap.', ['built']]].forEach(([q, a]) => g16.push(fl(q, a, 'Rút gọn mệnh đề: V-ing (chủ động) / V3 (bị động).')));
  });
  G('g16').gen = g16;

  /* ---- g17: văn phong học thuật & hedging ---- */
  const g17 = [];
  LM.withSeed('g17', () => {
    const HED = [['Technology makes people lazy.', 'Technology may make some people less active.'], ['Homework is useless.', 'Homework may be of limited value for some students.'], ['Cars cause all the pollution.', 'Cars appear to be a major source of pollution.'], ['Young people never read books.', 'Young people tend to read fewer books than before.'], ['Social media destroys friendships.', 'Social media can weaken some friendships.'], ['Everyone prefers living in cities.', 'Many people seem to prefer living in cities.'], ['Money always brings happiness.', 'Money may contribute to happiness up to a point.'], ['Exercise cures every illness.', 'Regular exercise is likely to reduce the risk of many illnesses.'], ['Online learning is better than classrooms.', 'Online learning could be more effective for some learners.'], ['Tourism ruins the environment.', 'Tourism can have a negative impact on the environment.'], ['Fast food causes obesity.', 'Fast food is believed to contribute to obesity.'], ['Government should ban all plastic.', 'It could be argued that governments should restrict single-use plastic.'], ['Children learn languages easily.', 'Children generally seem to learn languages more easily.'], ['People are always afraid of change.', 'People are often reluctant to accept change.'], ['The internet has solved every problem.', 'The internet has helped to address many problems.']];
    const ABS = (s) => [`Obviously, ${s.charAt(0).toLowerCase() + s.slice(1)}`, `Everyone knows that ${s.charAt(0).toLowerCase() + s.slice(1)}`, `It is a fact that ${s.charAt(0).toLowerCase() + s.slice(1)}`];
    HED.forEach(([a, h]) => { g17.push(mc(`Chọn cách viết thận trọng, học thuật nhất cho ý: "${a}"`, h, ABS(a), 'Dùng may/tend to/appear to/some thay cho khẳng định tuyệt đối.')); g17.push(mc(`Câu nào KHÔNG phải hedging?`, ABS(a)[1], [h, h.replace(/^(\w+)/, 'It could be argued that $1').slice(0, 200), 'There is evidence to suggest that ' + a.charAt(0).toLowerCase() + a.slice(1).replace(/\.$/, '') + ' in some cases.'], 'Everyone knows / obviously / it is a fact = tuyệt đối hoá.')); });
    const FORM = [['a lot of', 'numerous'], ['get', 'obtain'], ['show', 'demonstrate'], ['think', 'argue'], ['big', 'considerable'], ['start', 'commence'], ['help', 'assist'], ['need', 'require'], ['buy', 'purchase'], ['enough', 'sufficient'], ['but', 'however'], ['so', 'therefore'], ['also', 'moreover'], ['about', 'approximately'], ['kids', 'children'], ['bad', 'detrimental'], ['good', 'beneficial'], ['ask for', 'request'], ['find out', 'discover'], ['look at', 'examine']];
    FORM.forEach(([a, f]) => g17.push(mc(`Từ/cụm trang trọng thay cho "${a}" trong bài viết học thuật:`, f, LM.shuffle(FORM.filter((x) => x[1] !== f)).slice(0, 3).map((x) => x[1]), `${a} → ${f}.`)));
    [['___ the high cost, many people still travel abroad.', ['despite', 'in spite of']], ['___ some prefer cities, others favour rural life.', ['whereas', 'while']], ['It is widely ___ that exercise improves health.', ['believed', 'accepted', 'recognised']], ['There is evidence to ___ that sleep affects memory.', ['suggest', 'indicate']], ['This policy is ___ to reduce crime. (có khả năng)', ['likely']], ['Teenagers ___ to spend more time online.', ['tend']]].forEach(([q, a]) => g17.push(fl(q, a, 'Công thức học thuật.')));
  });
  G('g17').gen = g17;
  LM._g = { V, f3, fp, fpp, fing, SUBJ, ACT, beP, beS, haveP, pres, cap, pickN, mc, fl, PAIRS, timeBound, lead, G };
})();
