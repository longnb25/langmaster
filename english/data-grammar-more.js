/* Bộ B: câu hỏi bổ sung cho 17 bài ngữ pháp tiếng Anh (nhiều dạng: tìm lỗi, điền từ, chọn câu đúng nghĩa, sắp xếp) */
(function () {
  const { mcq, fill, ord, err, tr } = LM.Q;
  const add = (id, arr) => { const g = LM.data.grammar.find((x) => x.id === id); if (g) g.more = arr; };

  add('g01', [
    err(['She', 'go', 'to school', 'every day.'], 1, 'goes', 'Ngôi she/he/it thêm -s/-es ở hiện tại đơn.'),
    err(['I', 'am knowing', 'the answer', 'now.'], 1, 'know', '<i>know</i> là động từ chỉ trạng thái, không dùng tiếp diễn.'),
    err(['Look! It', 'rains', 'heavily', 'outside.'], 1, 'is raining', '"Look!" báo hiệu hành động đang diễn ra.'),
    fill('Water ___ (freeze) at 0°C.', ['freezes'], 'Sự thật khoa học → hiện tại đơn.'),
    fill('Listen! The children ___ (sing) in the garden.', ['are singing'], '"Listen!" → hiện tại tiếp diễn.'),
    fill('How often ___ you go to the gym?', ['do'], 'Câu hỏi hiện tại đơn với you dùng <b>do</b>.'),
    tr('Tôi thường đi học bằng xe đạp.', ['I usually go to school by bike.', 'I am usually going to school by bike.', 'I usually goes to school by bike.', 'I usual go to school by bike.'], 0, 'usually → hiện tại đơn.'),
    tr('Bây giờ anh ấy đang xem tivi.', ['He watches TV now.', 'He is watching TV now.', 'He watch TV now.', 'He is watch TV now.'], 1, 'now → tiếp diễn: is watching.'),
    ord(['Does', 'she', 'speak', 'French', 'at', 'home'], 'Does she speak French at home', 'Does + S + V nguyên mẫu.'),
    mcq('Chọn câu đúng.', ['He is having a car.', 'He has a car.', 'He is have a car.', 'He haves a car.'], 1, '<i>have</i> (sở hữu) không dùng tiếp diễn; ngôi he → has.'),
    mcq('"at the moment" thường đi với thì nào?', ['Hiện tại đơn', 'Hiện tại tiếp diễn', 'Quá khứ đơn', 'Hiện tại hoàn thành'], 1, 'at the moment = ngay lúc này.'),
    fill('We ___ (not/go) out tonight; we are tired.', ["aren't going", 'are not going'], 'Kế hoạch gần: tiếp diễn phủ định.'),
  ]);

  add('g02', [
    err(['I', 'have seen', 'that film', 'yesterday.'], 1, 'saw', 'yesterday → quá khứ đơn.'),
    err(['She', "didn't went", 'to school', 'last week.'], 1, "didn't go", 'did not + V nguyên mẫu.'),
    err(['They', 'have lived', 'here', 'since five years.'], 3, 'for five years', '<b>for</b> + khoảng thời gian; <b>since</b> + mốc thời gian.'),
    fill('I ___ (live) in Hue for ten years.', ['have lived'], 'for ten years → hiện tại hoàn thành.'),
    fill('She ___ (not/see) him since Monday.', ["hasn't seen", 'has not seen'], 'since Monday → hiện tại hoàn thành.'),
    fill('When ___ you buy this laptop?', ['did'], '"When" hỏi mốc quá khứ → did.'),
    tr('Tôi đã làm việc ở đây từ năm 2020.', ['I worked here since 2020.', 'I have worked here since 2020.', 'I am working here since 2020.', 'I work here since 2020.'], 1, 'since 2020 → have worked.'),
    tr('Chúng tôi đã đến Hà Nội năm ngoái.', ['We have gone to Hanoi last year.', 'We went to Hanoi last year.', 'We go to Hanoi last year.', 'We were going Hanoi last year.'], 1, 'last year → quá khứ đơn.'),
    mcq('Have you finished ___?', ['yet', 'ago', 'yesterday', 'last night'], 0, '<i>yet</i> dùng với hiện tại hoàn thành.'),
    mcq('Chọn câu đúng.', ['I have met her last week.', 'I met her last week.', 'I meet her last week.', 'I have meeting her last week.'], 1, 'last week là mốc xác định.'),
    ord(['How', 'long', 'have', 'you', 'studied', 'English'], 'How long have you studied English', 'How long + have + S + V3.'),
    mcq('She ___ already ___ the report.', ['has / written', 'have / wrote', 'did / write', 'is / writing'], 0, 'already → hiện tại hoàn thành: has written.'),
  ]);

  add('g03', [
    err(['If it', 'will rain', 'tomorrow,', 'we will stay at home.'], 1, 'rains', 'Mệnh đề If không dùng will.'),
    err(["If you don't hurry,", 'you', 'would', 'miss the bus.'], 2, 'will', 'Loại 1: vế chính dùng will.'),
    err(['Unless you', "don't study,", 'you will fail', 'the exam.'], 1, 'study', 'Unless đã mang nghĩa phủ định, không thêm not.'),
    fill('If you heat ice, it ___ (melt).', ['melts'], 'Loại 0: hiện tại đơn ở cả hai vế.'),
    fill('If I ___ (have) time tomorrow, I will call you.', ['have'], 'Mệnh đề If: hiện tại đơn.'),
    fill('She will be angry if you ___ (forget) her birthday.', ['forget'], 'If + hiện tại đơn.'),
    fill('___ you need help, call me.', ['if', 'If'], 'If + hiện tại đơn, mệnh lệnh.'),
    tr('Nếu ngày mai trời đẹp, chúng tôi sẽ đi biển.', ['If the weather will be nice tomorrow, we go to the beach.', 'If the weather is nice tomorrow, we will go to the beach.', 'If the weather is nice tomorrow, we would go to the beach.', 'If the weather were nice tomorrow, we will go to the beach.'], 1, 'Loại 1: If + hiện tại đơn, will + V.'),
    tr('Trừ khi bạn nhanh lên, bạn sẽ trễ.', ['Unless you hurry, you will be late.', "Unless you don't hurry, you will be late.", 'If you hurry, you will be late.', 'Unless you hurried, you would be late.'], 0, 'Unless + khẳng định.'),
    mcq('Chọn câu thuộc loại 0.', ['If I see her, I will say hello.', 'If you mix blue and yellow, you get green.', 'If I won, I would celebrate.', 'If I had won, I would have celebrated.'], 1, 'Sự thật khoa học.'),
    ord(['If', 'she', 'calls', 'me,', 'I', 'will', 'answer', 'the', 'phone'], 'If she calls me, I will answer the phone', 'Loại 1.'),
    mcq('Which is correct?', ['If he will come, I will be happy.', 'If he comes, I will be happy.', 'If he came, I will be happy.', 'If he comes, I would be happy.'], 1, 'If + hiện tại, will + V.'),
    mcq('"Take an umbrella in case it rains" nghĩa là:', ['Mang ô phòng khi trời mưa', 'Mang ô nếu chắc chắn trời mưa', 'Không mang ô', 'Mang ô vì đang mưa'], 0, '<b>in case</b> = phòng khi.'),
    fill("If you ___ (not/water) the plants, they will die.", ["don't water", 'do not water'], 'Phủ định trong If: don\'t + V.'),
  ]);

  add('g04', [
    err(['She', 'can to swim', 'very', 'well.'], 1, 'can swim', 'Modal + V nguyên mẫu (không "to").'),
    err(['This book is', 'more cheaper', 'than', 'that one.'], 1, 'cheaper', 'Chỉ dùng một dạng so sánh.'),
    err(['You', "mustn't", 'come tomorrow;', "it's optional."], 1, "don't have to", "mustn't = cấm; don't have to = không cần."),
    fill('He is the ___ (intelligent) student in my class.', ['most intelligent'], 'Tính từ dài → the most + adj.'),
    fill('She runs ___ (fast) than her brother.', ['faster'], 'So sánh hơn tính từ ngắn.'),
    fill('You look terrible. You ___ see a doctor.', ['should'], 'Lời khuyên → should.'),
    fill('He is as tall ___ his father.', ['as'], 'as … as.'),
    tr('Bạn nên uống nhiều nước hơn.', ['You should drinking more water.', 'You should drink more water.', 'You should to drink more water.', 'You should drinks more water.'], 1, 'should + V nguyên mẫu.'),
    mcq('"I have to work on Sunday" nghĩa là:', ['Tôi bắt buộc phải làm việc', 'Tôi bị cấm làm việc', 'Tôi có thể làm việc', 'Tôi không cần làm việc'], 0, 'have to = bắt buộc.'),
    mcq('Chọn câu đúng.', ['This is the most big house.', 'This is the biggest house.', 'This is the bigger house.', 'This is the most bigger house.'], 1, 'big → the biggest.'),
    mcq('"Could I use your phone?" là:', ['Xin phép lịch sự', 'Mệnh lệnh', 'Khả năng', 'Nghĩa vụ'], 0, 'Could = xin phép lịch sự.'),
    ord(['The', 'more', 'you', 'practise,', 'the', 'better', 'you', 'become'], 'The more you practise, the better you become', 'So sánh kép: the + so sánh hơn…, the + so sánh hơn…'),
  ]);

  add('g05', [
    err(['If I', 'would have', 'more money,', 'I would buy it.'], 1, 'had', 'Mệnh đề If loại 2: quá khứ đơn, không dùng would.'),
    err(['If I', 'am', 'you,', 'I would accept.'], 1, 'were', '"If I were you" – dùng were.'),
    err(['What would you do', 'if you', 'will win', 'the lottery?'], 2, 'won', 'If + quá khứ đơn.'),
    err(['If we', 'lived', 'closer,', 'we will meet more often.'], 3, 'we would meet', 'Vế chính loại 2: would + V.'),
    fill('If I ___ (know) his number, I would call him.', ['knew'], 'If + quá khứ đơn.'),
    fill('She would be happier if she ___ (have) more friends.', ['had'], 'If + quá khứ đơn.'),
    fill('If I ___ (be) taller, I would play basketball.', ['were'], 'were cho mọi ngôi.'),
    fill('If it ___ (not/be) so expensive, I would buy it.', ["weren't", 'were not', "wasn't", 'was not'], 'Phủ định loại 2.'),
    tr('Nếu tôi là bạn, tôi sẽ nói sự thật.', ['If I am you, I will tell the truth.', 'If I were you, I would tell the truth.', 'If I was you, I would told the truth.', 'If I were you, I will tell the truth.'], 1, 'If I were you, I would + V.'),
    tr('Nếu có nhiều thời gian hơn, tôi sẽ học thêm một ngôn ngữ.', ['If I had more time, I would learn another language.', 'If I have more time, I would learn another language.', 'If I had more time, I will learn another language.', 'If I would have more time, I learn another language.'], 0, 'If + quá khứ đơn, would + V.'),
    mcq('"If I won the lottery, I would quit my job" – tình huống là:', ['Có thể xảy ra ngay', 'Không có thật / khó xảy ra', 'Đã xảy ra', 'Thói quen'], 1, 'Loại 2 = giả định.'),
    mcq('Which is correct? (lịch sự)', ['It would be great if you can help me.', 'It would be great if you could help me.', 'It will be great if you could help me.', 'It would be great if you would can help me.'], 1, 'would … if + quá khứ (could).'),
    ord(['What', 'would', 'you', 'do', 'if', 'you', 'lost', 'your', 'job'], 'What would you do if you lost your job', 'Loại 2 dạng câu hỏi.'),
    mcq('He would be angry if he ___ the truth.', ['knows', 'knew', 'will know', 'had known'], 1, 'Loại 2: If + quá khứ đơn.'),
  ]);

  add('g06', [
    err(['If I', 'would have studied,', 'I would have passed', 'the exam.'], 1, 'had studied', 'Loại 3: If + had V3.'),
    err(['If she', 'had told', 'me,', 'I will have helped.'], 3, 'I would have helped', 'Loại 3: would have V3.'),
    err(['If they', "hadn't missed", 'the bus,', "they wouldn't be late yesterday."], 3, "they wouldn't have been late", 'Yesterday → would have V3.'),
    fill("If he ___ (listen), he wouldn't have made that mistake.", ['had listened'], 'If + had V3.'),
    fill('We would have won if we ___ (play) better.', ['had played'], 'If + had V3.'),
    fill('If you had asked, I ___ (help) you.', ['would have helped'], 'would have V3.'),
    fill('She ___ (not/be) angry if you had apologised.', ["wouldn't have been", 'would not have been'], 'would not have been.'),
    tr('Nếu hôm qua tôi biết, tôi đã giúp bạn.', ['If I knew yesterday, I would help you.', 'If I had known yesterday, I would have helped you.', 'If I have known, I will help you.', 'If I had known, I would help you yesterday.'], 1, 'Loại 3.'),
    tr('Nếu họ đi sớm hơn, họ đã không lỡ chuyến bay.', ['If they left earlier, they would not miss the flight.', 'If they had left earlier, they would not have missed the flight.', 'If they had left earlier, they would not miss the flight.', 'If they have left earlier, they would not have missed the flight.'], 1, 'If had V3, would not have V3.'),
    mcq('"If I had taken the job, I would have been rich." Thực tế:', ['Tôi đã nhận việc', 'Tôi đã không nhận việc', 'Tôi sẽ nhận việc', 'Tôi đang nhận việc'], 1, 'Loại 3 trái với thực tế quá khứ.'),
    mcq('"could have + V3" trong vế chính loại 3 diễn tả:', ['Khả năng đã có thể xảy ra', 'Khả năng tương lai', 'Thói quen', 'Nghĩa vụ'], 0, 'could have = đã có thể.'),
    ord(['If', 'I', 'had', 'known,', 'I', 'would', 'have', 'called', 'you'], 'If I had known, I would have called you', 'Loại 3.'),
  ]);

  add('g07', [
    err(['I', 'wish', 'I', 'can speak French.'], 3, 'could speak', 'Ước hiện tại: lùi thì can → could.'),
    err(['He wishes', 'he', "didn't say", 'that yesterday.'], 2, "hadn't said", 'Ước quá khứ: had V3.'),
    err(['I wish', 'it', 'will stop', 'raining.'], 2, 'would stop', 'Phàn nàn về hiện tại: wish + would.'),
    err(['If only', 'I', 'have', 'more time!'], 2, 'had', 'If only + quá khứ đơn.'),
    fill('I wish I ___ (be) younger.', ['were'], 'Ước hiện tại: were.'),
    fill('I wish I ___ (go) to the party last night.', ['had gone'], 'Ước quá khứ: had V3.'),
    fill('She wishes she ___ (can) drive.', ['could'], 'can → could.'),
    fill('If only I ___ (study) harder last year!', ['had studied'], 'Ước quá khứ.'),
    tr('Ước gì tôi có nhiều tiền hơn.', ['I wish I will have more money.', 'I wish I had more money.', 'I wish I have more money.', 'I wish I would have more money.'], 1, 'wish + quá khứ đơn.'),
    tr('Giá mà hôm qua tôi không nói thế.', ['I wish I did not say that yesterday.', "I wish I hadn't said that yesterday.", "I wish I wouldn't say that yesterday.", "I wish I haven't said that."], 1, 'wish + had V3.'),
    mcq('"I wish I lived near the sea" – thực tế:', ['Tôi sống gần biển', 'Tôi không sống gần biển', 'Tôi sẽ chuyển đến biển', 'Tôi đã sống ở đó'], 1, 'wish trái với thực tế.'),
    ord(['I', 'wish', 'I', 'could', 'fly', 'like', 'a', 'bird'], 'I wish I could fly like a bird', 'wish + could.'),
  ]);

  add('g08', [
    err(['The letter', 'was wrote', 'by my uncle', 'last week.'], 1, 'was written', 'V3 của write là written.'),
    err(['English', 'speaks', 'in', 'many countries.'], 1, 'is spoken', 'Bị động hiện tại: is + V3.'),
    err(['The results', 'will announce', 'next', 'week.'], 1, 'will be announced', 'will be + V3.'),
    fill('The window ___ (break) last night.', ['was broken'], 'Quá khứ bị động.'),
    fill('This room ___ (clean) every day.', ['is cleaned'], 'Hiện tại bị động.'),
    fill('A new bridge ___ (build) next year.', ['will be built'], 'Tương lai bị động.'),
    fill('The homework ___ (not/finish) yet.', ["hasn't been finished", 'has not been finished'], 'Hiện tại hoàn thành bị động.'),
    tr('Cây cầu này được xây vào năm 1995.', ['This bridge built in 1995.', 'This bridge was built in 1995.', 'This bridge is built in 1995.', 'This bridge has built in 1995.'], 1, 'was built.'),
    tr('Bài thi đã được nộp.', ['The test submitted.', 'The test has been submitted.', 'The test is submit.', 'The test have submitted.'], 1, 'has been + V3.'),
    mcq('Bị động của "They are repairing the road."', ['The road is repaired.', 'The road is being repaired.', 'The road was repairing.', 'The road has repaired.'], 1, 'Tiếp diễn bị động: is being + V3.'),
    mcq('"It is said that…" là cấu trúc:', ['Bị động không nhân xưng', 'Điều kiện', 'Câu ước', 'Tường thuật nhân xưng'], 0, 'It is said/believed that…'),
    ord(['The', 'report', 'must', 'be', 'finished', 'by', 'Friday'], 'The report must be finished by Friday', 'modal + be + V3.'),
  ]);

  add('g09', [
    err(['The man', 'which', 'lives next door', 'is a doctor.'], 1, 'who', 'Chỉ người → who.'),
    err(['This is', 'the house', 'who', 'I grew up in.'], 2, 'which / that', 'Chỉ vật → which/that.'),
    err(['My sister,', 'that', 'lives in Paris,', 'is a nurse.'], 1, 'who', 'Mệnh đề không xác định (có phẩy) không dùng that.'),
    err(['I know a girl', 'which', 'speaks', 'six languages.'], 1, 'who', 'Chỉ người → who.'),
    fill('The book ___ I borrowed was excellent.', ['which', 'that'], 'Chỉ vật.'),
    fill('That is the school ___ my father teaches.', ['where'], 'Nơi chốn → where.'),
    fill('The boy ___ bike was stolen is crying.', ['whose'], 'Sở hữu → whose.'),
    fill('I met a woman ___ works for NASA.', ['who', 'that'], 'Chỉ người làm chủ ngữ.'),
    tr('Người đàn ông mà tôi gặp hôm qua là giáo viên.', ['The man who I met yesterday is a teacher.', 'The man which I met yesterday is a teacher.', 'The man where I met yesterday is a teacher.', 'The man whose I met yesterday is a teacher.'], 0, 'who/whom.'),
    tr('Đây là quán cà phê nơi chúng tôi gặp nhau.', ['This is the cafe which we met.', 'This is the cafe where we met.', 'This is the cafe who we met.', 'This is the cafe whose we met.'], 1, 'where.'),
    mcq('Gộp: "I have a dog. It likes swimming."', ['I have a dog who likes swimming.', 'I have a dog which likes swimming.', 'I have a dog where likes swimming.', 'I have a dog whose likes swimming.'], 1, 'Vật → which.'),
    ord(['The', 'girl', 'who', 'won', 'the', 'prize', 'is', 'my', 'cousin'], 'The girl who won the prize is my cousin', 'Mệnh đề quan hệ xác định.'),
  ]);

  add('g10', [
    err(['If he', 'were more careful,', "he wouldn't make", 'that mistake yesterday.'], 2, "he wouldn't have made", 'Mixed 2→3: would have V3.'),
    err(['You can go out', 'unless', 'you finish', 'your homework.'], 1, 'provided that / as long as', 'unless = if not nên sai nghĩa.'),
    err(['Take a coat', 'if case', 'it gets', 'cold.'], 1, 'in case', 'in case = phòng khi.'),
    fill("___ it hadn't been for your help, I would have failed.", ['if', 'If'], 'If it hadn\'t been for + N.'),
    fill('I will lend you the money ___ you pay me back next week.', ['provided that', 'provided', 'providing', 'providing that', 'as long as'], 'Điều kiện: provided that.'),
    fill('Hurry up, ___ you will miss the train.', ['otherwise'], 'otherwise = nếu không thì.'),
    fill('Take your passport ___ they ask for ID.', ['in case'], 'in case = phòng khi.'),
    tr('Trừ khi trời mưa, chúng tôi sẽ đi cắm trại.', ['Unless it rains, we will go camping.', "Unless it doesn't rain, we will go camping.", 'If it rains, we will go camping.', 'Unless it rained, we would go camping.'], 0, 'Unless + khẳng định.'),
    tr('Nếu hồi đó tôi chăm hơn thì giờ tôi đã có việc tốt.', ['If I had been more diligent, I would have a good job now.', 'If I were more diligent, I would have a good job now.', 'If I was more diligent, I would had a good job now.', 'If I had been more diligent, I will have a good job now.'], 0, 'Mixed 3→2.'),
    mcq('"Even if it rains, we will go" nghĩa là:', ['Nếu mưa thì sẽ đi', 'Dù mưa vẫn đi', 'Vì mưa nên đi', 'Không đi vì mưa'], 1, 'even if = dù cho.'),
    mcq('"as long as" gần nghĩa nhất với:', ['miễn là', 'trừ khi', 'phòng khi', 'mặc dù'], 0, 'as long as = provided that.'),
    ord(['Supposing', 'you', 'won', 'the', 'lottery,', 'what', 'would', 'you', 'do'], 'Supposing you won the lottery, what would you do', 'Supposing + loại 2.'),
  ]);

  add('g11', [
    err(['I wish', 'you', 'will stop', 'making noise.'], 2, 'would stop', 'wish + would.'),
    err(["It's time", 'we', 'go', 'home.'], 2, 'went', "It's time + quá khứ đơn."),
    err(['I would rather', 'you', "don't smoke", 'here.'], 2, "didn't smoke", 'would rather + S + quá khứ đơn.'),
    fill("I'd rather you ___ (not/tell) anyone.", ["didn't tell", 'did not tell'], 'would rather + S + quá khứ.'),
    fill("It's about time you ___ (start) studying.", ['started'], 'It\'s time + S + V2.'),
    fill('He talks as if he ___ (be) the boss.', ['were', 'was'], 'as if + quá khứ (giả định).'),
    fill('I wish she ___ (stop) talking!', ['would stop'], 'wish + would.'),
    tr('Ước gì trời tạnh mưa.', ['I wish it stops raining.', 'I wish it would stop raining.', 'I wish it will stop raining.', 'I wish it stopped to rain.'], 1, 'wish + would.'),
    tr('Đã đến lúc chúng ta nên đi ngủ.', ['It is time we go to bed.', 'It is time we went to bed.', 'It is time we will go to bed.', 'It is time for we to go bed.'], 1, 'It is time + S + V2.'),
    mcq('"would rather + V" diễn tả:', ['Sở thích/lựa chọn', 'Nghĩa vụ', 'Khả năng', 'Thói quen quá khứ'], 0, 'I would rather stay = tôi thích ở lại hơn.'),
    mcq('"as if she had seen a ghost" nghĩa là:', ['Như thể cô ấy đã thấy ma', 'Cô ấy đã thấy ma thật', 'Cô ấy sẽ thấy ma', 'Nếu cô ấy thấy ma'], 0, 'as if + had V3 = giả định quá khứ.'),
    ord(['I', 'would', 'rather', 'you', 'stayed', 'at', 'home'], 'I would rather you stayed at home', 'would rather + S + V2.'),
  ]);

  add('g12', [
    err(['She said', 'that', 'she is', 'tired.'], 2, 'she was', 'Tường thuật: lùi thì.'),
    err(['He asked', 'me', 'where', 'did I live.'], 3, 'I lived', 'Câu hỏi gián tiếp không đảo ngữ.'),
    err(['She said', 'me', 'that she', 'would come.'], 1, 'told me (hoặc said to me)', 'say không đi trực tiếp với tân ngữ người.'),
    fill('"I will help you," he said. → He said he ___ help me.', ['would'], 'will → would.'),
    fill('"Are you tired?" she asked. → She asked ___ I was tired.', ['if', 'whether'], 'Yes/No question → if/whether.'),
    fill('"Don\'t be late," Mum said. → Mum told me ___ late.', ['not to be'], 'told + O + not to V.'),
    fill('"I have finished," he said. → He said he ___ finished.', ['had'], 'have → had.'),
    tr('Cô ấy bảo tôi đừng lo lắng.', ["She told me don't worry.", 'She told me not to worry.', 'She said me not worry.', 'She told me to not worrying.'], 1, 'told + O + not to V.'),
    tr('Anh ấy hỏi tôi đã ăn chưa.', ['He asked me if I had eaten.', 'He asked me did I eat.', 'He asked me that I have eaten.', 'He asked me if I have eaten yesterday.'], 0, 'if + had V3.'),
    mcq('"tomorrow" trong câu tường thuật đổi thành:', ['the next day', 'yesterday', 'today', 'the day before'], 0, 'tomorrow → the next day.'),
    mcq('advise + O + ?', ['to V', 'V-ing', 'V', 'that V'], 0, 'advise sb to V.'),
    ord(['She', 'suggested', 'going', 'to', 'the', 'cinema'], 'She suggested going to the cinema', 'suggest + V-ing.'),
  ]);

  add('g13', [
    err(['She', 'must been', 'very tired', 'last night.'], 1, 'must have been', 'must have + V3.'),
    err(['You', 'should of', 'told me', 'earlier.'], 1, 'should have', 'Không dùng "of".'),
    err(['They', 'must be', 'at home;', 'the lights are off.'], 1, "can't be", 'Đèn tắt → chắc là KHÔNG ở nhà.'),
    fill("He didn't answer. He ___ (must/sleep) already.", ['must have slept'], 'Suy đoán chắc chắn quá khứ.'),
    fill("I'm not sure, but she ___ (might/forget) the meeting.", ['might have forgotten'], 'might have + V3.'),
    fill('You ___ (should/call) me yesterday!', ['should have called'], 'Trách móc quá khứ.'),
    fill("It ___ (can't/be) Tom. He is abroad.", ["can't be", 'cannot be'], 'Chắc chắn không.'),
    tr('Có thể anh ấy đã lỡ xe buýt.', ['He might miss the bus.', 'He might have missed the bus.', 'He must miss the bus.', 'He might missed the bus.'], 1, 'might have + V3.'),
    tr('Lẽ ra bạn không nên nói thế.', ["You shouldn't say that.", "You shouldn't have said that.", "You mustn't have said that.", "You didn't should say that."], 1, "shouldn't have + V3."),
    mcq('"needn\'t have + V3" nghĩa là:', ['Đã làm nhưng không cần', 'Không cần làm', 'Không được làm', 'Nên làm'], 0, 'needn\'t have done.'),
    mcq('Mức chắc chắn cao nhất:', ['must have', 'might have', 'could have', 'may have'], 0, 'must have ~95%.'),
    ord(['He', 'could', 'have', 'been', 'stuck', 'in', 'traffic'], 'He could have been stuck in traffic', 'could have + V3.'),
  ]);

  add('g14', [
    err(['Never', 'I have', 'seen', 'such a view.'], 1, 'have I', 'Never + trợ động từ + S.'),
    err(['Hardly', 'he had', 'entered', 'when the phone rang.'], 1, 'had he', 'Hardly + had + S + V3.'),
    err(['Should', 'you', 'will need', 'help, call us.'], 2, 'need', 'Should you need…'),
    fill('___ I known, I would have helped.', ['had', 'Had'], 'Đảo ngữ loại 3.'),
    fill('Not only ___ she sing well, but she also dances.', ['does'], 'Not only + does + S + V.'),
    fill('Rarely ___ we see such talent.', ['do'], 'Rarely + do + S + V.'),
    fill('No sooner had he arrived ___ it started to rain.', ['than'], 'No sooner … than.'),
    tr('Chưa bao giờ tôi thấy cảnh đẹp thế.', ['Never I have seen such a view.', 'Never have I seen such a view.', 'Never did I have seen such a view.', 'I never have seen such a view.'], 1, 'Never have I seen.'),
    tr('Nếu bạn cần giúp đỡ, hãy liên hệ chúng tôi (trang trọng).', ['Should you need help, please contact us.', 'Would you need help, please contact us.', 'Had you need help, please contact us.', 'Were you need help, please contact us.'], 0, 'Should you need…'),
    mcq('Đảo ngữ của "If I were you,…" là:', ['Were I you,…', 'Was I you,…', 'Had I you,…', 'Should I you,…'], 0, 'Were I you.'),
    mcq('Viết lại: "If it hadn\'t been for him, we would have lost."', ['Had it not been for him, we would have lost.', "Hadn't it been for him, we would have lost.", 'Were it not for him, we would have lost.', 'Should it not been for him, we would have lost.'], 0, 'Had it not been for…'),
    ord(['Under', 'no', 'circumstances', 'should', 'you', 'open', 'this', 'door'], 'Under no circumstances should you open this door', 'Under no circumstances + trợ động từ + S.'),
  ]);

  add('g15', [
    err(['It was', 'yesterday', 'what', 'I met him.'], 2, 'that', 'It was + X + that…'),
    err(['What I need', 'are', 'a', 'holiday.'], 1, 'is', 'What-cleft + is.'),
    fill('___ she wants is a quiet life.', ['what', 'What'], 'What-cleft.'),
    fill('It was her kindness ___ impressed me.', ['that', 'which'], 'It was + N + that.'),
    fill('I ___ love this song! (nhấn mạnh)', ['do'], 'do + V nhấn mạnh.'),
    tr('Chính giáo dục định hình tương lai.', ['Education that shapes the future.', 'It is education that shapes the future.', 'It education is that shapes the future.', 'That is education which shape the future.'], 1, 'It is … that.'),
    mcq('"All I want is to sleep" có nghĩa:', ['Điều duy nhất tôi muốn là ngủ', 'Tôi muốn mọi thứ', 'Tôi không muốn ngủ', 'Tôi đã ngủ rồi'], 0, 'All I want is…'),
    mcq('Điền: "___ in 2020 that we met."', ['It was', 'What was', 'That was', 'This was'], 0, 'It was + thời gian + that.'),
    mcq('Câu nào SAI?', ['What I like is swimming.', 'It is swimming what I like.', 'It is swimming that I like.', 'What I like is to swim.'], 1, 'Sau It is … dùng that, không dùng what.'),
    ord(['What', 'matters', 'most', 'is', 'your', 'health'], 'What matters most is your health', 'What-cleft.'),
  ]);

  add('g16', [
    err(['Walking', 'down the street,', 'the rain', 'started.'], 2, 'I felt the rain (chủ ngữ phải là người đi bộ)', 'Chủ ngữ mệnh đề phân từ phải trùng với mệnh đề chính.'),
    err(['Having', 'finish', 'his work,', 'he left.'], 1, 'finished', 'Having + V3.'),
    fill('___ (see) the accident, he called the police.', ['seeing', 'Seeing'], 'V-ing chủ động.'),
    fill('The woman ___ (stand) at the door is my teacher.', ['standing'], 'who is standing → standing.'),
    fill('The cake ___ (make) by my mom was delicious.', ['made'], 'which was made → made.'),
    tr('Vì mệt nên cô ấy đi ngủ sớm.', ['Being tired, she went to bed early.', 'Be tired, she went to bed early.', 'Been tired, she went to bed early.', 'Tired being, she went early.'], 0, 'Being + adj.'),
    mcq('Rút gọn: "The boy who is playing there…"', ['The boy playing there…', 'The boy played there…', 'The boy to play there…', 'The boy who playing…'], 0, 'who is + V-ing → V-ing.'),
    mcq('"Not knowing what to do, he waited" thể hiện:', ['Lý do', 'Điều kiện', 'Mục đích', 'Nhượng bộ'], 0, 'Not knowing = because he did not know.'),
    mcq('"Having done" nghĩa là:', ['Sau khi đã làm xong', 'Đang làm', 'Sẽ làm', 'Bị làm'], 0, 'Having + V3 = hành động xảy ra trước.'),
    ord(['Having', 'eaten', 'lunch,', 'we', 'went', 'back', 'to', 'work'], 'Having eaten lunch, we went back to work', 'Having + V3.'),
  ]);

  add('g17', [
    mcq('Câu nào có hedging tốt hơn?', ['Everyone knows that homework is useless.', 'Homework may be of limited value for some students.', 'Homework is useless.', 'Obviously homework never helps.'], 1, 'may, some, limited → thận trọng.'),
    fill('Cities ___ (tend) to be more crowded than villages.', ['tend'], 'tend to.'),
    fill('It is ___ believed that exercise improves mood.', ['widely', 'generally', 'commonly'], 'widely/generally believed.'),
    fill('___ the economic crisis, the company grew.', ['despite', 'Despite', 'In spite of'], 'Despite + N.'),
    tr('Có bằng chứng cho thấy thức khuya ảnh hưởng đến trí nhớ.', ['There is evidence to suggest that staying up late affects memory.', 'It proves that staying up late must affect memory.', 'Everyone knows staying up late ruins memory.', 'Staying up late always destroys memory.'], 0, 'Hedging: evidence to suggest.'),
    mcq('Từ trang trọng thay "get":', ['obtain', 'grab', 'catch', 'take hold'], 0, 'obtain.'),
    mcq('Cụm trang trọng thay "a lot of problems":', ['numerous problems', 'tons of problems', 'lots problems', 'many many problems'], 0, 'numerous.'),
    mcq('Từ nối tương phản học thuật:', ['Nevertheless', 'Because', 'Moreover', 'Therefore'], 0, 'Nevertheless = tuy nhiên.'),
    mcq('Câu mở bài tốt cho Task 2 (opinion):', ['Nowadays, technology is developing fast; this essay will argue that it benefits society.', 'I will write about technology.', 'Technology is good. Everybody likes it.', 'Hello, today I talk about tech.'], 0, 'Có bối cảnh + quan điểm.'),
    ord(['It', 'could', 'be', 'argued', 'that', 'this', 'policy', 'is', 'unfair'], 'It could be argued that this policy is unfair', 'Cụm hedging.'),
  ]);
})();
