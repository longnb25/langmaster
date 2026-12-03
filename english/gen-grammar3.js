/* Kiểu câu hỏi bổ sung cho ngữ pháp tiếng Anh: điền đoạn văn, hội thoại, tìm lỗi, xếp câu – để các đề đa dạng, không lặp một khuôn */
(function () {
  if (!LM._g) return;
  const { V, f3, fp, fpp, fing, SUBJ, ACT, beP, beS, haveP, pres, cap, pickN, PAIRS, timeBound, lead, G } = LM._g;
  const { fill, err, ord } = LM.Q;
  const tag = (q) => Object.assign(q, { gen: 1 });
  const ordQ = (sentence, why) => { const t = sentence.replace(/[.?!]$/, '').split(' '); if (t.length < 5 || t.length > 12) return null; return tag(ord(t, t.join(' '), why)); };
  const errQ = (parts, idx, fix, why) => tag(err(parts, idx, fix, why));
  const push = (id, arr) => { const g = G(id); if (g) g.gen = (g.gen || []).concat(arr.filter(Boolean)); };

  /* ---------- Điền đoạn văn (cloze paragraph) ---------- */
  const para = (text, blanks, why) => blanks.map((b, k) => {
    const ctx = text.replace(/\{(\d+)\}/g, (m, i) => (+i === k ? '<u><b>[ ___ ]</b></u>' : '<b>' + blanks[+i][1][0] + '</b>'));
    return tag(Object.assign(fill(`Điền dạng đúng của <b>(${b[0]})</b> vào chỗ trống trong đoạn văn:`, b[1], why + ' → <b>' + b[1][0] + '</b>'), { ctx }));
  });
  const PARAS = {
    g01: [
      ['Every morning, Lan {0} up at six. She {1} breakfast and then {2} to work by bus.', [['get', ['gets']], ['have', ['has']], ['go', ['goes']]]],
      ['My brother {0} in a bank. He {1} at eight and {2} home at six, so he {3} much time for hobbies.', [['work', ['works']], ['start', ['starts']], ['come', ['comes']], ['not/have', ["doesn't have", 'does not have']]]],
      ['Listen! Someone {0} the piano in the next room. I think it {1} my sister because she {2} for a concert this week.', [['play', ['is playing']], ['be', ['is']], ['practise', ['is practising', 'is practicing']]]],
      ['We usually {0} dinner at home, but tonight we {1} out because it is my mother\'s birthday.', [['have', ['have']], ['eat', ['are eating']]]],
      ['Water {0} at 100 degrees. That is why the kettle {1} so much noise now.', [['boil', ['boils']], ['make', ['is making']]]],
      ['Tom {0} English every evening, but at the moment he {1} for his maths exam instead.', [['study', ['studies']], ['revise', ['is revising']]]],
      ['Where {0} your sister {1}? She {2} in Hue, but this week she {3} us in Hanoi.', [['do', ['does']], ['live', ['live']], ['live', ['lives']], ['visit', ['is visiting']]]],
    ],
    g02: [
      ['Last summer, we {0} to Da Nang. We {1} on the beach every day and {2} seafood for dinner.', [['go', ['went']], ['relax', ['relaxed']], ['eat', ['ate']]]],
      ['I {0} Hanh in 2018. We {1} friends since then, and she {2} me many times.', [['meet', ['met']], ['be', ['have been']], ['help', ['has helped']]]],
      ['Yesterday my phone {0} on the bus, so I {1} the call and {2} back later.', [['ring', ['rang']], ['miss', ['missed']], ['call', ['called']]]],
      ['She {0} the report already, but she {1} it to the manager yet.', [['finish', ['has finished']], ['not/send', ["hasn't sent", 'has not sent']]]],
      ['They {0} in Ho Chi Minh City since 2020. Before that, they {1} in Hanoi for ten years.', [['live', ['have lived']], ['live', ['lived']]]],
      ['I {0} sushi, so last week I {1} it for the first time. I {2} it at a small restaurant, and I {3} it!', [['never/eat', ['have never eaten']], ['try', ['tried']], ['order', ['ordered']], ['love', ['loved']]]],
      ['When did you {0} here? I {1} here three years ago, and I {2} a lot of friends since then.', [['arrive', ['arrive']], ['arrive', ['arrived']], ['make', ['have made']]]],
    ],
    g03: [
      ['If you {0} ice, it {1}. If the weather {2} nice tomorrow, we {3} to the beach.', [['heat', ['heat']], ['melt', ['melts']], ['be', ['is']], ['go', ['will go']]]],
      ['If I {0} the job, I {1} to Hanoi. If I don\'t, I {2} looking for a new one.', [['get', ['get']], ['move', ['will move']], ['keep', ['will keep']]]],
      ['Unless you {0} up, you {1} the bus. If you {2} a taxi, you {3} on time.', [['hurry', ['hurry']], ['miss', ['will miss']], ['take', ['take']], ['arrive', ['will arrive']]]],
      ['If a customer {0} a mistake, the manager always {1} it quickly. If it {2} serious, he {3} the director.', [['find', ['finds']], ['fix', ['fixes']], ['be', ['is']], ['call', ['will call']]]],
      ['Don\'t worry. If you {0} any problem, just {1} me. I {2} you as soon as I {3} the message.', [['have', ['have']], ['call', ['call']], ['help', ['will help']], ['get', ['get']]]],
      ['If it {0} tonight, the streets {1} icy tomorrow. So if you {2} to drive, {3} carefully.', [['freeze', ['freezes']], ['be', ['will be']], ['need', ['need']], ['drive', ['drive']]]],
    ],
    g05: [
      ['If I {0} a million dollars, I {1} a big house. I {2} my parents too if they {3} to move.', [['have', ['had']], ['buy', ['would buy']], ['invite', ['would invite']], ['want', ['wanted']]]],
      ['If we {0} closer, we {1} more often. If you {2} a car, we {3} there in ten minutes.', [['live', ['lived']], ['meet', ['would meet']], ['have', ['had']], ['drive', ['would drive']]]],
      ['What {0} if you {1} the lottery? I think I {2} my job and travel.', [['do', ['would you do']], ['win', ['won']], ['quit', ['would quit']]]],
      ['If I {0} you, I {1} that offer. It {2} a great chance for your career.', [['be', ['were']], ['accept', ['would accept']], ['be', ['would be']]]],
      ['If the city {0} more parks, people {1} happier. If there {2} fewer cars, the air {3} cleaner.', [['have', ['had']], ['be', ['would be']], ['be', ['were']], ['be', ['would be']]]],
      ['If my brother {0} the time, he {1} the guitar. If he {2} lessons, he {3} fast.', [['have', ['had']], ['learn', ['would learn']], ['take', ['took']], ['improve', ['would improve']]]],
    ],
    g06: [
      ['If I {0} harder last year, I {1} the exam. If I {2} the exam, I {3} to a better university.', [['study', ['had studied']], ['pass', ['would have passed']], ['pass', ['had passed']], ['go', ['would have gone']]]],
      ['If we {0} earlier, we {1} the train. We {2} a taxi if we {3} the time.', [['leave', ['had left']], ['catch', ['would have caught']], ['take', ['would have taken']], ['have', ['had had']]]],
      ['If she {0} me, I {1} her. If I {2} her number, I {3} her.', [['tell', ['had told']], ['help', ['would have helped']], ['know', ['had known']], ['call', ['would have called']]]],
      ['If it {0} so much, the match {1}. If the match {2} on time, the fans {3} happy.', [['not/rain', ["hadn't rained", 'had not rained']], ['continue', ['would have continued']], ['start', ['had started']], ['be', ['would have been']]]],
      ['If he {0} the offer, he {1} abroad. If he {2} abroad, he {3} new friends.', [['accept', ['had accepted']], ['move', ['would have moved']], ['move', ['had moved']], ['make', ['would have made']]]],
      ['I {0} you if I {1} that you were ill. If you {2} me, I {3} some soup.', [['visit', ['would have visited']], ['know', ['had known']], ['tell', ['had told']], ['bring', ['would have brought']]]],
    ],
    g08: [
      ['This bridge {0} in 1990. It {1} by thousands of people every day.', [['build', ['was built']], ['use', ['is used']]]],
      ['The report {0} yesterday. It {1} to the manager tomorrow, and a final version {2} next week.', [['finish', ['was finished']], ['send', ['will be sent']], ['publish', ['will be published']]]],
      ['My bike {0} last night. The thief {1} yet, but the bike {2} soon, the police say.', [['steal', ['was stolen']], ['not/catch', ["hasn't been caught", 'has not been caught']], ['find', ['will be found']]]],
      ['English {0} in many countries. In my school, lessons {1} by native speakers, and homework {2} online.', [['speak', ['is spoken']], ['teach', ['are taught']], ['submit', ['is submitted']]]],
      ['The rooms {0} every morning. When we arrived, the beds {1}, and breakfast {2} in the garden.', [['clean', ['are cleaned']], ['make', ['were made']], ['serve', ['was served']]]],
      ['Many forests {0} every year. If nothing {1}, millions of animals {2} homeless.', [['destroy', ['are destroyed']], ['do', ['is done']], ['leave', ['will be left']]]],
    ],
    g18: [
      ['At 8 p.m. yesterday, I {0} dinner while my sister {1} TV. Suddenly, the lights {2} out.', [['cook', ['was cooking']], ['watch', ['was watching']], ['go', ['went']]]],
      ['Look at the sky! It {0} rain. I think I {1} an umbrella. We {2} football tomorrow, but I doubt we will.', [['be going to', ['is going to']], ['take', ['will take']], ['play', ['are playing', 'are going to play']]]],
      ['When I {0} home, my parents {1} in the garden. They {2} flowers.', [['get', ['got']], ['work', ['were working']], ['plant', ['were planting']]]],
      ['A: What {0} this weekend? B: I {1} my grandparents. We {2} lunch together on Sunday.', [['you/do', ['are you doing']], ['visit', ['am visiting', 'am going to visit']], ['have', ['are having', 'are going to have']]]],
      ['Don\'t call me at 9 tomorrow. I {0} a meeting. I {1} you back as soon as it finishes.', [['have', ['am having', 'will be having']], ['call', ['will call']]]],
      ['While they {0} the road, a car {1} suddenly. Luckily, nobody {2}.', [['cross', ['were crossing']], ['appear', ['appeared']], ['injure', ['was injured', 'got injured']]]],
    ],
    g20: [
      ['I enjoy {0}, but I avoid {1} complicated dishes. Last week I decided {2} a new recipe.', [['cook', ['cooking']], ['make', ['making']], ['try', ['to try']]]],
      ['She wants {0} abroad, so she keeps {1} English. She hopes {2} a scholarship.', [['study', ['to study']], ['practise', ['practising', 'practicing']], ['get', ['to get']]]],
      ['He suggested {0} to the beach, but I refused {1} before finishing my work. I promised {2} them later.', [['go', ['going']], ['leave', ['to leave']], ['join', ['to join']]]],
      ['Thank you for {0} me. I look forward to {1} you again. I\'m used to {2} late, so don\'t worry.', [['help', ['helping']], ['see', ['seeing']], ['work', ['working']]]],
      ['My doctor advised me to give up {0}. I tried {1} many times but failed. Now I can\'t afford {2} any more time.', [['smoke', ['smoking']], ['stop', ['to stop']], ['waste', ['to waste']]]],
      ['He admitted {0} the money. He denied {1} it, but he agreed {2} it back.', [['take', ['taking']], ['steal', ['stealing']], ['pay', ['to pay']]]],
    ],
  };
  Object.keys(PARAS).forEach((id) => push(id, PARAS[id].flatMap(([t, b]) => para(t, b, 'Đọc cả đoạn để chọn đúng thì/dạng từ'))));

  /* ---------- Hội thoại / xếp câu / tìm lỗi cho các thì ---------- */
  const CTRL_PAIRS = [['enjoy', 'enjoys', 'ing'], ['avoid', 'avoids', 'ing'], ['finish', 'finishes', 'ing'], ['keep', 'keeps', 'ing'], ['suggest', 'suggests', 'ing'], ['consider', 'considers', 'ing'], ['want', 'wants', 'to'], ['decide', 'decides', 'to'], ['hope', 'hopes', 'to'], ['plan', 'plans', 'to'], ['agree', 'agrees', 'to'], ['refuse', 'refuses', 'to'], ['promise', 'promises', 'to'], ['manage', 'manages', 'to'], ['learn', 'learns', 'to']];
  const askS = (x) => (x === 'I' ? 'you' : x);
  const S3 = SUBJ.filter((s) => s[0] !== 'I' && s[0] !== 'you');
  const names = ['Lan', 'Minh', 'Mr Hung', 'Ms Linh', 'Tom', 'Anna', 'the manager', 'my cousin'];
  LM.withSeed('gen3', () => {
    const g01 = [], g02 = [], g18 = [], g20 = [], g08 = [];
    pickN(S3.flatMap((s) => ACT.map((a) => [s, a])), 60).forEach(([s, [v, o]], i) => {
      const adv = ['usually', 'always', 'often', 'rarely', 'never', 'sometimes'][i % 6];
      g01.push(tag(fill(`A: What ${s[1] ? 'does' : 'do'} ${s[0]} do after work? B: ${cap(s[0])} ${adv} ___ (${v}) ${o}.`, [pres(s, v)], 'Hội thoại – thói quen: hiện tại đơn.')));
      g01.push(tag(fill(`___ ${s[0]} ${v} ${o} every week?`, [s[1] ? 'does' : 'do'], 'Câu hỏi hiện tại đơn: Do/Does + S + V.')));
      g01.push(ordQ(`${cap(s[0])} ${adv} ${pres(s, v)} ${o} at the weekend.`, 'Trật tự: S + trạng từ tần suất + V + O.'));
      g01.push(errQ([cap(s[0]), s[1] ? v : f3(v), o, 'every day.'], 1, s[1] ? f3(v) : v, 'Hòa hợp chủ ngữ – động từ.'));
      g01.push(errQ([cap(s[0]), `${s[1] ? 'is' : 'are'} ${v}`, o, 'at the moment.'], 1, `${beP(s)} ${fing(v)}`, 'Tiếp diễn = be + V-ing.'));
      g02.push(tag(fill(`A: What did ${s[0]} do last weekend? B: ${cap(s[0])} ___ (${v}) ${o}.`, [fp(v)], 'Hội thoại – kể chuyện quá khứ: quá khứ đơn.')));
      g02.push(tag(fill(`___ ${s[0]} ${v} ${o} last night? (Did / Does)`, ['did', 'Did'], 'Câu hỏi quá khứ đơn mượn Did.')));
      g02.push(ordQ(`${cap(s[0])} ${fp(v)} ${o} two days ago.`, 'Trật tự câu quá khứ đơn với “ago”.'));
      if (fp(v) !== v) g02.push(errQ([cap(s[0]), v, o, 'yesterday.'], 1, fp(v), 'yesterday → quá khứ đơn (V2).'));
      g02.push(errQ([cap(s[0]), `${haveP(s)} ${fpp(v)}`, o, 'last week.'], 1, fp(v), 'Có mốc quá khứ xác định → quá khứ đơn, không dùng hiện tại hoàn thành.'));
      g18.push(ordQ(`While ${s[0]} ${beS(s)} ${fing(v)} ${o}, the phone rang.`, 'Trật tự: While + S + was/were + V-ing, …'));
      g18.push(errQ([`While ${s[0]}`, `${s[1] ? 'were' : 'was'} ${fing(v)}`, `${o},`, 'the lights went out.'], 1, `${beS(s)} ${fing(v)}`, 'was/were chia theo chủ ngữ.'));
    });
    CTRL_PAIRS.forEach(([c, c3, t], i) => {
      const [v, o] = ACT[(i * 3 + 1) % ACT.length]; if (!V[v]) return;
      const sj = i % 2 ? ['she', 1] : ['they', 0]; const cc = sj[1] ? c3 : c;
      g20.push(ordQ(`${cap(sj[0])} ${cc} ${t === 'ing' ? fing(v) : 'to ' + v} ${o}.`, `Trật tự: S + ${c} + ${t === 'ing' ? 'V-ing' : 'to V'} + O.`));
      g20.push(errQ([cap(sj[0]), cc, t === 'ing' ? 'to ' + v : fing(v), o + '.'], 2, t === 'ing' ? fing(v) : 'to ' + v, `${c} đi với ${t === 'ing' ? 'V-ing' : 'to V'}.`));
    });
    [['The letter', 'write', 0], ['The windows', 'break', 1], ['The cake', 'make', 0], ['The photos', 'take', 1], ['The bridge', 'build', 0], ['The emails', 'send', 1], ['The keys', 'find', 1], ['The car', 'steal', 0]].forEach(([n, v, pl]) => {
      g08.push(ordQ(`${n} ${pl ? 'were' : 'was'} ${fpp(v)} by my uncle.`, 'Trật tự câu bị động quá khứ.'));
      g08.push(errQ([n, `${pl ? 'were' : 'was'} ${fp(v) === fpp(v) ? v + 'ing' : fp(v)}`, 'by', 'my uncle.'], 1, `${pl ? 'were' : 'was'} ${fpp(v)}`, 'Bị động: be + V3.'));
    });
    push('g01', g01); push('g02', g02); push('g18', g18); push('g20', g20); push('g08', g08);

    // điều kiện: sắp xếp câu + tìm lỗi + hội thoại
    const c3 = [], c5 = [], c6 = [];
    PAIRS.forEach((p) => {
      const [c1, vc, rc, r1, vr, rr_] = p; const A = lead(c1), B = lead(r1);
      c3.push(ordQ(`If ${A} ${pres(c1, vc)} ${rc}, ${B} will ${vr} ${rr_}.`, 'Trật tự câu điều kiện loại 1.'));
      c3.push(errQ([`If ${A}`, `will ${vc}`, `${rc},`, `${B} will ${vr} ${rr_}.`], 1, pres(c1, vc), 'Mệnh đề If không dùng will.'));
      c3.push(tag(fill(`A: What will ${askS(B)} do if ${askS(A)} ${pres(A === 'I' ? ['you', 0] : c1, vc)} ${rc}? B: ${cap(B)} ___ (${vr}) ${rr_}.`, [`will ${vr}`, `'ll ${vr}`], 'Hội thoại – điều kiện loại 1.')));
      c5.push(ordQ(`If ${A} ${fp(vc)} ${rc}, ${B} would ${vr} ${rr_}.`, 'Trật tự câu điều kiện loại 2.'));
      c5.push(errQ([`If ${A}`, `would ${vc}`, `${rc},`, `${B} would ${vr} ${rr_}.`], 1, fp(vc), 'Mệnh đề If loại 2 dùng quá khứ đơn, không dùng would.'));
      c5.push(tag(fill(`A: What would ${askS(B)} do if ${askS(A)} ${fp(vc)} ${rc}? B: ${cap(B)} ___ (${vr}) ${rr_}.`, [`would ${vr}`, `'d ${vr}`], 'Hội thoại – giả định không có thật: loại 2.')));
      if (!timeBound(p)) {
        c6.push(ordQ(`If ${A} had ${fpp(vc)} ${rc}, ${B} would have ${fpp(vr)} ${rr_}.`, 'Trật tự câu điều kiện loại 3.'));
        c6.push(errQ([`If ${A}`, `would have ${fpp(vc)}`, `${rc},`, `${B} would have ${fpp(vr)} ${rr_}.`], 1, `had ${fpp(vc)}`, 'Mệnh đề If loại 3: had + V3.'));
      }
    });
    push('g03', c3); push('g05', c5); push('g06', c6);
  });

  /* ---------- Tự tạo câu "sắp xếp" từ các câu điền chỗ trống có sẵn (mọi bài) ---------- */
  LM.withSeed('derived-ord', () => LM.data.grammar.forEach((g) => {
    const out = []; const seen = new Set();
    (g.quiz || []).concat(g.more || [], g.gen || []).forEach((q) => {
      if (q.ctx || !/___/.test(q.q) || /<|[À-ỹ]|\bA:|\bB:|\(.*\/.*\)/.test(q.q.replace(/___\s*\([^)]*\)/, '___'))) return;
      const ans = q.type === 'mcq' ? q.opts[q.a] : q.type === 'fill' ? q.a[0] : null; if (!ans || /[À-ỹ]/.test(ans)) return;
      const sent = q.q.replace(/___\s*(\([^)]*\))?/, ans).replace(/\s+/g, ' ').trim(); if (/[(){}]/.test(sent) || seen.has(sent)) return; seen.add(sent);
      const o = ordQ(sent, 'Sắp xếp thành câu hoàn chỉnh: <b>' + sent + '</b>'); if (o) out.push(o);
    });
    if (out.length) g.gen = (g.gen || []).concat(LM.shuffle(out).slice(0, 24));
  }));
})();
