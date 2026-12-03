/* Ngữ pháp tiếng Anh – phần 1 (g01–g09): nền tảng → điều kiện → câu ước */
(function () {
  const { mcq, fill, ord } = LM.Q; const G = LM.data.grammar;

  G.push({ id: 'g01', level: 1, title: 'Hiện tại đơn & Hiện tại tiếp diễn', sub: 'Thì nền tảng · 8 câu',
    html: `<p>Đây là hai thì bạn dùng nhiều nhất khi nói về bản thân. Hiểu rõ khác biệt giúp bạn trả lời Speaking Part 1 tự nhiên.</p>
<h3>1. Hiện tại đơn (Present Simple)</h3>
<span class="formula">(+) S + V(s/es) &nbsp;·&nbsp; (−) S + do/does not + V &nbsp;·&nbsp; (?) Do/Does + S + V?</span>
<ul><li><b class="k">Thói quen, sự thật, lịch trình:</b> <i>I get up at 6 every day. The sun rises in the east.</i></li><li>Dấu hiệu: <b>always, usually, often, sometimes, never, every day</b>.</li><li>Ngôi he/she/it thêm <b>-s/-es</b>: <i>she works, he goes, it watches</i>.</li></ul>
<h3>2. Hiện tại tiếp diễn (Present Continuous)</h3>
<span class="formula">S + am/is/are + V-ing</span>
<ul><li><b class="k">Đang diễn ra ngay lúc nói</b> hoặc giai đoạn hiện tại: <i>I am studying English these days.</i></li><li>Kế hoạch gần đã sắp xếp: <i>We are meeting him tomorrow.</i></li><li>Dấu hiệu: <b>now, at the moment, today, these days, Look!, Listen!</b></li></ul>
<div class="callout warn"><b>Động từ chỉ trạng thái</b> (know, understand, like, love, want, need, believe, belong) <b>KHÔNG</b> dùng tiếp diễn: <i>I understand</i> (✓) – <i>I am understanding</i> (✗).</div>`,
    ex: [['I usually walk to work, but today I am taking the bus.', 'Tôi thường đi bộ đi làm, nhưng hôm nay tôi đi xe buýt.'], ['She does not like spicy food.', 'Cô ấy không thích đồ cay.'], ['Listen! Someone is knocking on the door.', 'Nghe kìa! Có ai đang gõ cửa.'], ['Water boils at 100 degrees Celsius.', 'Nước sôi ở 100 độ C.']],
    quiz: [mcq('She ___ to school every day.', ['go', 'goes', 'is going', 'going'], 1, 'Thói quen hằng ngày → hiện tại đơn; ngôi <b>she</b> thêm -es: <i>goes</i>.'),
      mcq('Look! The baby ___ .', ['sleeps', 'is sleeping', 'sleep', 'sleeping'], 1, '"Look!" báo hiệu việc <b>đang xảy ra</b> → hiện tại tiếp diễn.'),
      fill('He ___ (not/like) coffee.', ['does not like', "doesn't like"], 'Phủ định ngôi he: <b>does not + V nguyên mẫu</b>.'),
      mcq('I ___ what you mean.', ['am understanding', 'understand', 'understanding', 'understands'], 1, '<i>understand</i> là động từ chỉ trạng thái nên không dùng tiếp diễn.'),
      ord(['She', 'is', 'reading', 'a', 'book', 'now'], 'She is reading a book now', 'S + is + V-ing + … + now.'),
      mcq('___ you usually get up early?', ['Are', 'Do', 'Does', 'Is'], 1, 'Câu hỏi hiện tại đơn với <b>you</b> dùng <b>Do</b>.'),
      fill('They ___ (play) football at the moment.', ['are playing'], '<i>at the moment</i> → hiện tại tiếp diễn: <b>are playing</b>.'),
      mcq('Water ___ at 100°C.', ['is boiling', 'boils', 'boil', 'boiled'], 1, 'Sự thật khoa học → hiện tại đơn.')] });

  G.push({ id: 'g02', level: 1, title: 'Quá khứ đơn & Hiện tại hoàn thành', sub: 'Thì nền tảng · 8 câu',
    html: `<h3>1. Quá khứ đơn (Past Simple)</h3>
<span class="formula">S + V2/-ed &nbsp;·&nbsp; S + did not + V &nbsp;·&nbsp; Did + S + V?</span>
<p>Hành động đã <b>kết thúc ở thời điểm xác định</b> trong quá khứ: <i>I visited Hue last year.</i> Dấu hiệu: <b>yesterday, last week, in 2019, ago, when I was a child</b>.</p>
<h3>2. Hiện tại hoàn thành (Present Perfect)</h3>
<span class="formula">S + have/has + V3 (quá khứ phân từ)</span>
<ul><li><b class="k">Kinh nghiệm:</b> <i>I have been to Japan.</i> (không nói rõ khi nào)</li><li><b class="k">Hành động bắt đầu quá khứ, còn đến hiện tại:</b> <i>She has lived here for 5 years / since 2020.</i></li><li><b class="k">Kết quả còn ở hiện tại:</b> <i>I have lost my keys.</i> (giờ vẫn chưa có chìa)</li><li>Dấu hiệu: <b>ever, never, already, yet, just, for, since, so far</b>.</li></ul>
<div class="callout warn">Có mốc thời gian quá khứ rõ ràng (<i>yesterday, in 2019</i>) → <b>luôn dùng Quá khứ đơn</b>, không dùng hiện tại hoàn thành.</div>`,
    ex: [['I went to Da Nang last summer.', 'Mùa hè năm ngoái tôi đã đi Đà Nẵng.'], ['Have you ever tried sushi?', 'Bạn đã từng thử sushi chưa?'], ['She has worked here since 2021.', 'Cô ấy làm ở đây từ năm 2021.'], ['We have not finished the report yet.', 'Chúng tôi vẫn chưa xong báo cáo.']],
    quiz: [mcq('I ___ to Da Nang last year.', ['have been', 'went', 'go', 'was go'], 1, '<i>last year</i> là mốc quá khứ xác định → quá khứ đơn: <b>went</b>.'),
      mcq('She ___ here since 2020.', ['lives', 'lived', 'has lived', 'is living'], 2, '<i>since 2020</i> → hiện tại hoàn thành.'),
      fill('I ___ (see) that film yesterday.', ['saw'], '<i>yesterday</i> → quá khứ đơn; see → <b>saw</b>.'),
      mcq('Have you ever ___ sushi?', ['eat', 'ate', 'eaten', 'eating'], 2, 'have + V3: eat → ate → <b>eaten</b>.'),
      mcq('He ___ his keys. He can\'t get in.', ['lost', 'has lost', 'loses', 'is losing'], 1, 'Kết quả còn ở hiện tại (không vào được nhà) → hiện tại hoàn thành.'),
      fill('We ___ (not/finish) the project yet.', ['have not finished', "haven't finished"], '<i>yet</i> → hiện tại hoàn thành phủ định.'),
      ord(['They', 'moved', 'to', 'Hanoi', 'in', '2019'], 'They moved to Hanoi in 2019', 'Mốc <i>in 2019</i> → quá khứ đơn.'),
      mcq('When ___ you graduate?', ['did', 'have', 'do', 'are'], 0, '"When" hỏi mốc thời gian quá khứ → <b>did</b> + V.')] });

  G.push({ id: 'g03', level: 2, title: 'Câu điều kiện loại 0 & loại 1', sub: 'If + hiện tại · 10 câu',
    html: `<p>Câu điều kiện có 2 vế: <b>mệnh đề If</b> (điều kiện) và <b>mệnh đề chính</b> (kết quả). Khi If đứng đầu câu, ngăn cách bằng dấu phẩy.</p>
<h3>Loại 0 – Sự thật luôn đúng / thói quen</h3>
<span class="formula">If + S + V (hiện tại đơn), S + V (hiện tại đơn)</span>
<p><i>If you heat ice, it melts.</i> · <i>If I am tired, I go to bed early.</i> (dùng <b>if</b> ≈ <b>when/whenever</b>)</p>
<h3>Loại 1 – Có thể xảy ra ở tương lai</h3>
<span class="formula">If + S + V (hiện tại đơn), S + <b>will</b> + V nguyên mẫu</span>
<p><i>If it rains tomorrow, we will stay at home.</i> · <i>If you study hard, you will pass the exam.</i></p>
<h3>Biến thể thường gặp</h3>
<ul><li>Vế chính dùng <b>can / may / might / should</b>: <i>If you finish early, you can go home.</i></li><li>Vế chính dùng <b>mệnh lệnh</b>: <i>If you need help, call me.</i></li><li><b>Unless = If … not</b>: <i>Unless you hurry, you will miss the bus.</i> (= If you don't hurry…)</li></ul>
<div class="callout bad"><b>Lỗi kinh điển của người Việt:</b> ❌ <i>If it <u>will</u> rain, I will stay home.</i> → ✅ <i>If it <b>rains</b>, I will stay home.</i><br>Trong mệnh đề If <b>không dùng will</b>, dùng hiện tại đơn dù nói về tương lai.</div>
<table><tr><th>Loại</th><th>Mệnh đề If</th><th>Mệnh đề chính</th><th>Ý nghĩa</th></tr><tr><td>0</td><td>hiện tại đơn</td><td>hiện tại đơn</td><td>sự thật, thói quen</td></tr><tr><td>1</td><td>hiện tại đơn</td><td>will + V</td><td>tương lai có thể xảy ra</td></tr></table>`,
    ex: [['If you heat ice, it melts.', 'Nếu bạn đun nóng đá, nó tan chảy. (sự thật)'], ['If it rains tomorrow, we will stay at home.', 'Nếu ngày mai trời mưa, chúng tôi sẽ ở nhà.'], ['If you study hard, you will pass the exam.', 'Nếu chăm học, bạn sẽ đậu kỳ thi.'], ['Unless you hurry, you will miss the bus.', 'Trừ khi bạn nhanh lên, bạn sẽ lỡ xe buýt.'], ['If you need help, call me.', 'Nếu cần giúp đỡ, hãy gọi tôi.'], ['If I have time this weekend, I will visit my grandparents.', 'Nếu cuối tuần này rảnh, tôi sẽ thăm ông bà.']],
    quiz: [mcq('If you ___ water to 100°C, it boils.', ['heat', 'will heat', 'would heat', 'are heating'], 0, 'Sự thật khoa học → loại 0: If + hiện tại đơn, hiện tại đơn.'),
      mcq('If it rains tomorrow, we ___ at home.', ['stay', 'will stay', 'would stay', 'stayed'], 1, 'Tương lai có thể xảy ra → loại 1: <b>will + V</b>.'),
      mcq('If she ___ hard, she will pass the exam.', ['study', 'studies', 'will study', 'studied'], 1, 'Trong mệnh đề If dùng <b>hiện tại đơn</b>; ngôi she → <b>studies</b>.'),
      fill('If I ___ (see) him, I will tell him.', ['see'], 'Mệnh đề If: hiện tại đơn → <b>see</b>.'),
      mcq('Chọn câu ĐÚNG.', ['If it will rain, I will stay home.', 'If it rains, I will stay home.', 'If it rained, I will stay home.', 'If it rains, I would stay home.'], 1, 'Không dùng <i>will</i> trong mệnh đề If. Loại 1: <b>If + hiện tại đơn, will + V</b>.'),
      mcq('___ you hurry up, you will miss the bus.', ['If', 'Unless', 'Although', 'Whether'], 1, '<b>Unless = if … not</b>: Trừ khi bạn nhanh lên thì sẽ lỡ xe.'),
      ord(['If', 'you', 'mix', 'red', 'and', 'blue,', 'you', 'get', 'purple'], 'If you mix red and blue, you get purple', 'Sự thật → loại 0: hiện tại đơn ở cả hai vế.'),
      fill('If you ___ (not/hurry), you will be late.', ['do not hurry', "don't hurry"], 'Phủ định ở mệnh đề If: <b>don\'t + V</b> (hiện tại đơn).'),
      mcq('Câu nào là điều kiện loại 0?', ['If I win the lottery, I will buy a house.', 'If you cool water to 0°C, it freezes.', 'If I were rich, I would travel.', 'If I had studied, I would have passed.'], 1, 'Sự thật luôn đúng, cả hai vế hiện tại đơn → loại 0.'),
      mcq('If you need help, ___ me.', ['call', 'will call', 'calling', 'called'], 0, 'Vế chính có thể là <b>câu mệnh lệnh</b> (động từ nguyên mẫu).')] });

  G.push({ id: 'g04', level: 2, title: 'Modal verbs & So sánh', sub: 'can/must/should · so sánh · 8 câu',
    html: `<h3>1. Modal verbs</h3>
<table><tr><th>Modal</th><th>Ý nghĩa</th><th>Ví dụ</th></tr><tr><td><b>can / could</b></td><td>khả năng · xin phép</td><td>She can swim. Could I sit here?</td></tr><tr><td><b>must</b></td><td>bắt buộc (mạnh) · suy đoán chắc chắn</td><td>You must wear a helmet.</td></tr><tr><td><b>have to</b></td><td>bắt buộc (từ bên ngoài)</td><td>I have to get up at 5.</td></tr><tr><td><b>should</b></td><td>lời khuyên</td><td>You should sleep more.</td></tr><tr><td><b>may / might</b></td><td>có thể (khả năng)</td><td>It might rain later.</td></tr></table>
<span class="formula">S + modal + V nguyên mẫu (không "to", không thêm -s)</span>
<p>Phủ định: <b>mustn't</b> = cấm; <b>don't have to</b> = không cần thiết.</p>
<h3>2. So sánh</h3>
<ul><li><b>Tính từ ngắn:</b> tall → <b>taller than</b> → <b>the tallest</b></li><li><b>Tính từ dài:</b> expensive → <b>more expensive than</b> → <b>the most expensive</b></li><li><b>Bất quy tắc:</b> good → better → the best; bad → worse → the worst</li><li><b>Bằng nhau:</b> as + adj + as: <i>He is as tall as me.</i></li></ul>
<div class="callout warn">❌ <i>more better</i>, <i>most biggest</i> → ✅ <i>better</i>, <i>the biggest</i>. Chỉ dùng MỘT cách so sánh.</div>`,
    ex: [['You should drink more water.', 'Bạn nên uống nhiều nước hơn.'], ['You mustn\'t use your phone in the exam.', 'Bạn không được dùng điện thoại trong phòng thi.'], ['This phone is more expensive than that one.', 'Chiếc điện thoại này đắt hơn chiếc kia.'], ['She is the best student in our class.', 'Cô ấy là học sinh giỏi nhất lớp.']],
    quiz: [mcq('You ___ wear a seatbelt. It is the law.', ['can', 'must', 'might', 'could'], 1, 'Bắt buộc theo luật → <b>must</b>.'),
      mcq('She ___ swim when she was five.', ['can', 'could', 'must', 'should'], 1, 'Khả năng trong quá khứ → <b>could</b>.'),
      mcq('You look tired. You ___ get some rest.', ['must', 'should', 'can', 'mustn\'t'], 1, 'Lời khuyên → <b>should</b>.'),
      mcq('This book is ___ than that one.', ['more interesting', 'interestinger', 'most interesting', 'more interestinger'], 0, 'Tính từ dài → <b>more + adj + than</b>.'),
      fill('He is the ___ (tall) boy in the class.', ['tallest'], 'So sánh nhất tính từ ngắn: <b>the tallest</b>.'),
      mcq('Chọn câu đúng.', ['She is more better than me.', 'She is better than me.', 'She is gooder than me.', 'She is most better than me.'], 1, 'good → <b>better</b>, không thêm more.'),
      mcq('You ___ come tomorrow. It\'s optional.', ['mustn\'t', "don't have to", 'can\'t', 'shouldn\'t'], 1, '<b>don\'t have to</b> = không cần; <i>mustn\'t</i> = cấm.'),
      ord(['It', 'might', 'rain', 'this', 'afternoon'], 'It might rain this afternoon', 'might + V nguyên mẫu diễn tả khả năng.')] });

  G.push({ id: 'g05', level: 3, title: 'Câu điều kiện loại 2', sub: 'If + quá khứ đơn, would + V · 10 câu',
    html: `<p>Loại 2 nói về <b>tình huống không có thật hoặc rất khó xảy ra ở hiện tại/tương lai</b> – "giả sử như…".</p>
<span class="formula">If + S + <b>V2 (quá khứ đơn)</b>, S + <b>would / could / might</b> + V nguyên mẫu</span>
<ul><li><i>If I <b>had</b> a million dollars, I <b>would buy</b> an island.</i> (thực tế: tôi không có)</li><li><i>If she <b>spoke</b> French, she <b>could work</b> in Paris.</i></li></ul>
<h3>Quy tắc "were"</h3>
<p>Với <b>to be</b> trong mệnh đề If, dùng <b>were</b> cho MỌI ngôi (I/he/she/it): <i>If I <b>were</b> you, I would apologise.</i> (Văn nói đôi khi dùng <i>was</i> nhưng IELTS nên dùng <b>were</b>).</p>
<h3>Cách dùng hay gặp</h3>
<ul><li><b>Lời khuyên:</b> <i>If I were you, I would take that job.</i></li><li><b>Mơ ước/giả định:</b> <i>What would you do if you won the lottery?</i></li><li><b>Lịch sự:</b> <i>It would be great if you could help me.</i></li></ul>
<div class="callout bad">❌ <i>If I <u>would</u> have money, I would buy…</i> · ❌ <i>If I <u>will</u> know…</i><br>✅ <i>If I <b>had</b> money, I would buy…</i> — Không bao giờ để <i>would</i> trong mệnh đề If.</div>
<table><tr><th>Loại</th><th>If</th><th>Chính</th><th>Thực tế</th></tr><tr><td>1</td><td>hiện tại đơn</td><td>will + V</td><td>có thể xảy ra</td></tr><tr><td>2</td><td>quá khứ đơn</td><td>would + V</td><td>không có thật ở hiện tại</td></tr></table>`,
    ex: [['If I were you, I would apologise to her.', 'Nếu tôi là bạn, tôi sẽ xin lỗi cô ấy.'], ['If I had a million dollars, I would buy an island.', 'Nếu có một triệu đô, tôi sẽ mua một hòn đảo.'], ['What would you do if you lost your job?', 'Bạn sẽ làm gì nếu mất việc?'], ['If she spoke better English, she could get that job.', 'Nếu nói tiếng Anh giỏi hơn, cô ấy đã có thể nhận công việc đó.'], ['It would be great if you could help me.', 'Sẽ thật tuyệt nếu bạn có thể giúp tôi.'], ['If we lived closer, we would meet more often.', 'Nếu sống gần hơn, chúng ta sẽ gặp nhau thường xuyên hơn.']],
    quiz: [mcq('If I ___ rich, I would travel the world.', ['am', 'were', 'will be', 'would be'], 1, 'Loại 2: <b>were</b> cho mọi ngôi.'),
      mcq('If she ___ more time, she would learn French.', ['has', 'had', 'will have', 'would have'], 1, 'Mệnh đề If loại 2 → quá khứ đơn: <b>had</b>.'),
      fill('If I ___ (be) you, I would apologise.', ['were'], '"If I were you" – cấu trúc cố định cho lời khuyên.'),
      mcq('If we ___ a car, we would drive there.', ['have', 'had', 'would have', 'will have'], 1, 'Loại 2: If + <b>had</b> (quá khứ đơn).'),
      mcq('Chọn câu ĐÚNG.', ['If I would know, I would tell you.', 'If I knew, I would tell you.', 'If I know, I would tell you.', 'If I knew, I will tell you.'], 1, 'If + quá khứ đơn (<b>knew</b>), would + V.'),
      fill('She would travel more if she ___ (not/be) so busy.', ['were not', "weren't", 'was not', "wasn't"], 'Phủ định ở If loại 2: <b>were not / weren\'t</b>.'),
      ord(['If', 'I', 'had', 'a', 'million', 'dollars,', 'I', 'would', 'buy', 'an', 'island'], 'If I had a million dollars, I would buy an island', 'If + quá khứ đơn, would + V.'),
      mcq('What would you do if you ___ the lottery?', ['win', 'won', 'will win', 'would win'], 1, 'If + quá khứ đơn: <b>won</b>.'),
      mcq('I ___ buy that house if I had enough money.', ['will', 'would', 'am going to', 'can'], 1, 'Vế chính loại 2 dùng <b>would</b>.'),
      mcq('Câu nào nói về tình huống KHÔNG có thật ở hiện tại?', ['If it rains, I will stay home.', 'If I were taller, I would play basketball.', 'If you heat ice, it melts.', 'If I had known, I would have called.'], 1, 'Thực tế tôi không cao → loại 2.')] });

  G.push({ id: 'g06', level: 3, title: 'Câu điều kiện loại 3', sub: 'If + had V3, would have V3 · 9 câu',
    html: `<p>Loại 3 nói về <b>quá khứ đã xảy ra rồi và không thể thay đổi</b>: tiếc nuối, trách móc, hoặc suy nghĩ "giá như".</p>
<span class="formula">If + S + <b>had + V3</b>, S + <b>would / could / might have + V3</b></span>
<ul><li><i>If I <b>had studied</b> harder, I <b>would have passed</b> the exam.</i> (thực tế: tôi không học chăm → trượt)</li><li><i>If they <b>had left</b> earlier, they <b>could have caught</b> the train.</i></li><li><i>She <b>might have won</b> if she <b>had trained</b> more.</i></li></ul>
<h3>Cách học nhanh</h3>
<table><tr><th>Loại</th><th>If</th><th>Chính</th></tr><tr><td>1</td><td>V (hiện tại)</td><td>will + V</td></tr><tr><td>2</td><td>V2 (quá khứ đơn)</td><td>would + V</td></tr><tr><td>3</td><td><b>had V3</b></td><td><b>would have V3</b></td></tr></table>
<p>Mỗi loại <b>lùi một thì</b> so với loại trước.</p>
<div class="callout bad">❌ <i>If I <u>would have</u> known, I would have helped.</i> → ✅ <i>If I <b>had known</b>, I would have helped.</i></div>
<p>Phủ định: <i>If he <b>hadn't missed</b> the bus, he <b>wouldn't have been</b> late.</i></p>`,
    ex: [['If I had studied harder, I would have passed the exam.', 'Nếu tôi đã học chăm hơn thì tôi đã đậu rồi.'], ['If we had left earlier, we wouldn\'t have missed the train.', 'Nếu chúng ta đi sớm hơn thì đã không lỡ chuyến tàu.'], ['She could have won if she had practised more.', 'Cô ấy đã có thể thắng nếu luyện tập nhiều hơn.'], ['If you had told me, I would have helped you.', 'Nếu bạn đã nói với tôi thì tôi đã giúp bạn.']],
    quiz: [mcq('If I ___ harder, I would have passed.', ['studied', 'had studied', 'would study', 'study'], 1, 'Loại 3: If + <b>had V3</b>.'),
      mcq('She would have come if she ___ about the party.', ['knew', 'had known', 'has known', 'would know'], 1, 'If + had known.'),
      fill('If we ___ (leave) earlier, we wouldn\'t have missed the train.', ['had left'], 'If + <b>had + V3</b>: leave → left.'),
      mcq('If he had listened, he ___ the mistake.', ['wouldn\'t make', "wouldn't have made", "won't have made", "hadn't made"], 1, 'Vế chính: <b>would have + V3</b>.'),
      mcq('Chọn câu ĐÚNG.', ['If I would have known, I would have helped.', 'If I had known, I would have helped.', 'If I knew, I would have helped.', 'If I had known, I would help.'], 1, '<b>If + had V3, would have V3</b>.'),
      fill('I would have called you if I ___ (have) your number.', ['had had'], 'had + V3 của <i>have</i> là <b>had had</b>.'),
      ord(['If', 'you', 'had', 'told', 'me,', 'I', 'would', 'have', 'helped'], 'If you had told me, I would have helped', 'Loại 3.'),
      mcq('Điều kiện loại 3 nói về:', ['thói quen', 'tương lai có thể xảy ra', 'quá khứ không thể thay đổi', 'sự thật khoa học'], 2, 'Loại 3 = giả định trái với quá khứ.'),
      mcq('If they ___ the map, they could have found the hotel.', ['checked', 'had checked', 'would check', 'check'], 1, 'If + had checked.')] });

  G.push({ id: 'g07', level: 3, title: 'Câu ước (wish / if only) – hiện tại & quá khứ', sub: 'I wish I had… · 10 câu',
    html: `<p><b>Wish</b> dùng để nói về điều <b>không có thật</b> mà bạn mong muốn khác đi. Quy tắc: <b>lùi một thì</b> (giống câu điều kiện).</p>
<h3>1. Ước ở HIỆN TẠI (trái với sự thật hiện tại)</h3>
<span class="formula">S + wish(es) + S + <b>V2 / were / could</b></span>
<ul><li><i>I wish I <b>had</b> a bigger house.</i> (thực tế: tôi không có)</li><li><i>I wish I <b>could</b> speak English fluently.</i></li><li><i>She wishes she <b>were</b> taller.</i> (dùng <b>were</b> cho mọi ngôi)</li></ul>
<h3>2. Ước ở QUÁ KHỨ (tiếc nuối)</h3>
<span class="formula">S + wish(es) + S + <b>had V3 / could have V3</b></span>
<ul><li><i>I wish I <b>had studied</b> harder.</i> (thực tế: tôi đã không học chăm)</li><li><i>He wishes he <b>hadn't said</b> that.</i></li></ul>
<h3>3. If only = mạnh hơn wish</h3>
<p><i>If only I <b>knew</b> the answer!</i> · <i>If only I <b>had listened</b> to you!</i></p>
<table><tr><th>Ước về</th><th>Dùng</th><th>Ví dụ</th></tr><tr><td>Hiện tại</td><td>V2 / were / could</td><td>I wish I were rich.</td></tr><tr><td>Quá khứ</td><td>had V3</td><td>I wish I had gone.</td></tr></table>
<div class="callout bad">❌ <i>I wish I <u>will</u> be taller</i>, <i>I wish I <u>am</u> rich</i> → ✅ <i>I wish I <b>were</b> rich</i>.</div>`,
    ex: [['I wish I could speak English fluently.', 'Ước gì tôi nói tiếng Anh trôi chảy.'], ['She wishes she were taller.', 'Cô ấy ước mình cao hơn.'], ['I wish I had studied harder last year.', 'Giá mà năm ngoái tôi học chăm hơn.'], ['If only I had listened to you!', 'Giá như tôi đã nghe lời bạn!'], ['He wishes he hadn\'t said that.', 'Anh ấy ước mình đã không nói điều đó.'], ['I wish it weren\'t so cold today.', 'Ước gì hôm nay không lạnh thế này.']],
    quiz: [mcq('I wish I ___ speak English fluently.', ['can', 'could', 'would', 'will'], 1, 'Ước hiện tại: can → <b>could</b>.'),
      mcq('She wishes she ___ taller.', ['were', 'is', 'will be', 'has been'], 0, 'Ước hiện tại với to be → <b>were</b>.'),
      mcq('I wish I ___ harder last year.', ['study', 'studied', 'had studied', 'would study'], 2, '<i>last year</i> → ước quá khứ: <b>had studied</b>.'),
      fill('If only I ___ (have) more money now!', ['had'], 'Ước hiện tại → quá khứ đơn: <b>had</b>.'),
      mcq('He wishes he ___ the job offer last week.', ['accepted', 'had accepted', 'accept', 'would accept'], 1, 'Tiếc nuối quá khứ → <b>had accepted</b>.'),
      fill('I wish it ___ (not/be) so cold today.', ['were not', "weren't", 'was not', "wasn't"], 'Ước hiện tại phủ định: <b>weren\'t</b>.'),
      ord(['I', 'wish', 'I', 'had', 'a', 'bigger', 'house'], 'I wish I had a bigger house', 'wish + quá khứ đơn (ước hiện tại).'),
      mcq('Chọn câu đúng:', ['I wish I will be taller.', 'I wish I were taller.', 'I wish I am taller.', 'I wish I would taller.'], 1, 'Sau wish lùi thì: <b>were</b>.'),
      mcq('"If only I had listened to you!" thể hiện:', ['Tiếc nuối về quá khứ', 'Kế hoạch tương lai', 'Sự thật hiển nhiên', 'Lời khuyên'], 0, '<i>If only + had V3</i> = tiếc nuối chuyện đã qua.'),
      mcq('I wish I ___ here yesterday – the party was great!', ['was', 'were', 'had been', 'would be'], 2, 'Ước quá khứ: <b>had been</b>.')] });

  G.push({ id: 'g08', level: 3, title: 'Câu bị động (Passive Voice)', sub: 'be + V3 · 8 câu',
    html: `<p>Bị động dùng khi <b>hành động quan trọng hơn người làm</b>, hoặc không biết/không cần nói ai làm. Rất hay gặp trong Writing Task 1 & học thuật.</p>
<span class="formula">S + <b>be</b> (chia theo thì) + <b>V3</b> (+ by + tác nhân)</span>
<table><tr><th>Thì</th><th>Chủ động</th><th>Bị động</th></tr><tr><td>Hiện tại đơn</td><td>People speak English here.</td><td>English <b>is spoken</b> here.</td></tr><tr><td>Quá khứ đơn</td><td>They built the bridge in 1990.</td><td>The bridge <b>was built</b> in 1990.</td></tr><tr><td>Hiện tại hoàn thành</td><td>They have finished the work.</td><td>The work <b>has been finished</b>.</td></tr><tr><td>Tương lai</td><td>They will announce the result.</td><td>The result <b>will be announced</b>.</td></tr><tr><td>Modal</td><td>You must submit the form.</td><td>The form <b>must be submitted</b>.</td></tr></table>
<h3>Dùng trong Writing</h3>
<ul><li><i>It is believed that…</i> / <i>It is said that…</i> / <i>It is widely recognised that…</i></li><li><i>Many jobs <b>have been lost</b> due to automation.</i></li></ul>
<div class="callout">Chỉ <b>ngoại động từ</b> (có tân ngữ) mới bị động hoá. <i>happen, arrive, die</i> không có bị động.</div>`,
    ex: [['English is spoken in many countries.', 'Tiếng Anh được nói ở nhiều nước.'], ['The bridge was built in 1990.', 'Cây cầu được xây năm 1990.'], ['The results will be announced next week.', 'Kết quả sẽ được công bố vào tuần sau.'], ['It is widely believed that exercise improves mental health.', 'Nhiều người tin rằng tập thể dục cải thiện sức khoẻ tinh thần.']],
    quiz: [mcq('The window ___ by the children yesterday.', ['broke', 'was broken', 'has broken', 'is broken'], 1, 'Quá khứ bị động: <b>was + V3</b>.'),
      mcq('English ___ in many countries.', ['speaks', 'is spoken', 'spoke', 'is speaking'], 1, 'Hiện tại bị động: <b>is spoken</b>.'),
      fill('The report ___ (finish) by tomorrow.', ['will be finished', 'must be finished', 'has to be finished'], 'Tương lai bị động: <b>will be + V3</b>.'),
      mcq('Chọn câu bị động đúng cho "They have cancelled the flight."', ['The flight is cancelled.', 'The flight has been cancelled.', 'The flight have cancelled.', 'The flight was cancelling.'], 1, 'have + V3 → <b>has been + V3</b>.'),
      ord(['The', 'bridge', 'was', 'built', 'in', '1990'], 'The bridge was built in 1990', 'was + V3.'),
      mcq('Câu nào KHÔNG thể bị động?', ['They wrote a letter.', 'The accident happened.', 'She cooked dinner.', 'He opened the door.'], 1, '<i>happen</i> là nội động từ (không có tân ngữ) nên không bị động.'),
      mcq('It ___ that exercise improves health.', ['believes', 'is believed', 'believed', 'is believing'], 1, 'Mẫu học thuật: <b>It is believed that…</b>'),
      fill('Many jobs ___ (lose) because of robots.', ['have been lost', 'are lost', 'will be lost'], 'Hiện tại hoàn thành bị động: <b>have been lost</b>.')] });

  G.push({ id: 'g09', level: 3, title: 'Mệnh đề quan hệ (who / which / that / where)', sub: 'Nối câu dài · 9 câu',
    html: `<p>Mệnh đề quan hệ giúp <b>gộp hai câu ngắn thành một câu phức</b> – cách nhanh nhất để nâng "Grammatical Range" lên Band 6+.</p>
<table><tr><th>Từ</th><th>Thay cho</th><th>Ví dụ</th></tr><tr><td><b>who</b></td><td>người (chủ ngữ)</td><td>The man <b>who</b> lives next door is a doctor.</td></tr><tr><td><b>whom</b></td><td>người (tân ngữ)</td><td>The woman <b>whom</b> I met was kind.</td></tr><tr><td><b>which</b></td><td>vật</td><td>The book <b>which</b> I bought is great.</td></tr><tr><td><b>that</b></td><td>người/vật (xác định)</td><td>The car <b>that</b> he drives is old.</td></tr><tr><td><b>whose</b></td><td>sở hữu</td><td>The girl <b>whose</b> bag was stolen cried.</td></tr><tr><td><b>where</b></td><td>nơi chốn</td><td>This is the café <b>where</b> we met.</td></tr></table>
<h3>Xác định & không xác định</h3>
<ul><li><b>Xác định</b> (cần thiết, không dấu phẩy, dùng được that): <i>The student <b>who</b> won is my friend.</i></li><li><b>Không xác định</b> (thông tin thêm, có dấu phẩy, KHÔNG dùng that): <i>My brother, <b>who</b> lives in Hue, is a teacher.</i></li></ul>
<h3>Gộp câu</h3>
<p><i>I have a friend. She speaks five languages.</i> → <i>I have a friend <b>who</b> speaks five languages.</i></p>
<p>Mệnh đề <b>which</b> có thể bổ nghĩa cả câu: <i>He passed the exam, <b>which</b> surprised everyone.</i></p>`,
    ex: [['The man who lives next door is a doctor.', 'Người đàn ông sống bên cạnh là bác sĩ.'], ['This is the café where we first met.', 'Đây là quán cà phê nơi chúng tôi gặp lần đầu.'], ['My brother, who lives in Hue, is a teacher.', 'Anh trai tôi, người sống ở Huế, là giáo viên.'], ['He passed the exam, which surprised everyone.', 'Anh ấy đậu kỳ thi, điều làm mọi người ngạc nhiên.']],
    quiz: [mcq('The woman ___ lives upstairs is a nurse.', ['which', 'who', 'where', 'whose'], 1, 'Chỉ người, làm chủ ngữ → <b>who</b>.'),
      mcq('The book ___ I borrowed was excellent.', ['who', 'where', 'which', 'whose'], 2, 'Chỉ vật → <b>which/that</b>.'),
      mcq('That is the school ___ I studied as a child.', ['which', 'who', 'where', 'whose'], 2, 'Chỉ nơi chốn → <b>where</b>.'),
      mcq('The girl ___ bag was stolen reported it.', ['who', 'which', 'that', 'whose'], 3, 'Sở hữu → <b>whose</b>.'),
      fill('I have a friend ___ speaks five languages.', ['who', 'that'], 'Chỉ người làm chủ ngữ: <b>who/that</b>.'),
      mcq('Câu nào đúng?', ['My mother, that is a teacher, loves books.', 'My mother, who is a teacher, loves books.', 'My mother who, is a teacher loves books.', 'My mother, which is a teacher, loves books.'], 1, 'Mệnh đề không xác định (có dấu phẩy) → <b>who</b>, không dùng that.'),
      ord(['The', 'man', 'who', 'called', 'you', 'is', 'my', 'uncle'], 'The man who called you is my uncle', 'The man + who + V…'),
      mcq('He passed the exam, ___ surprised everyone.', ['who', 'that', 'which', 'what'], 2, '<b>, which</b> bổ nghĩa cho cả mệnh đề trước.'),
      mcq('Gộp: "I bought a laptop. It is very fast."', ['I bought a laptop who is very fast.', 'I bought a laptop which is very fast.', 'I bought a laptop where is very fast.', 'I bought a laptop whose is very fast.'], 1, 'Vật → <b>which</b>.')] });
})();
