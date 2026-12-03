/* Hạt giống câu hỏi (A): g04, g06, g07, g08, g09 — mỗi hạt giống sinh nhiều dạng: trắc nghiệm, điền, chọn câu đúng, tìm lỗi, xếp câu */
(function () {
  const S = LM.bank.seeds;

  /* g04 – Modal verbs & So sánh */
  S('g04', [
    ["You ___ wear a seat belt. It is the law.", "must", "might|needn't|may not", "Luật bắt buộc → <b>must</b>."],
    ["I ___ swim when I was five, but I can't swim now.", "could", "can|must|should", "Khả năng trong quá khứ → <b>could</b>."],
    ["You ___ see a doctor. You look really ill.", "should", "can't|needn't|used to", "Lời khuyên → <b>should</b>."],
    ["We have plenty of time, so you ___ hurry.", "don't have to/needn't", "mustn't|can't|shouldn't have to", "Không cần thiết → don't have to / needn't."],
    ["Visitors ___ feed the animals. It is strictly forbidden.", "must not/mustn't", "needn't|don't have to|might not", "Cấm đoán → <b>must not</b>; <i>don't have to</i> = không cần."],
    ["___ I borrow your pen, please?", "May/Can/Could", "Must to|Should to|Ought", "Xin phép lịch sự → may / can / could."],
    ["It's cloudy. It ___ rain later, so take an umbrella.", "might/may/could", "must|should|has to", "Khả năng xảy ra (không chắc) → might / may / could."],
    ["Tom is the ___ student in our class. He always gets top marks.", "best", "better|most good|goodest", "good → better → <b>the best</b>.", "good"],
    ["This laptop is ___ than the one I bought last year.", "more expensive", "expensiver|most expensive|more expensiver", "Tính từ dài → <b>more + adj + than</b>.", "expensive"],
    ["Of all the cities I've visited, Hanoi is ___ interesting.", "the most", "more|most|the more", "So sánh nhất của tính từ dài → <b>the most</b> + adj."],
    ["She isn't ___ tall as her brother.", "as", "so than|more|that", "Không bằng → <b>not as ... as</b>."],
    ["The harder you work, ___ you will be.", "the more successful", "more successful|the most successful|so successful", "So sánh kép: <b>the + so sánh hơn, the + so sánh hơn</b>."],
    ["My new flat is much ___ than my old one. It has two bedrooms.", "bigger", "more big|biggest|the bigger", "Tính từ ngắn → adj + <b>-er</b> + than (gấp đôi phụ âm: big → bigger).", "big"],
    ["He drives ___ than his father. He has never had an accident.", "more carefully", "more careful|carefullier|most carefully", "Trạng từ dài → <b>more + adv + than</b>.", "careful"],
    ["You ___ to see a dentist; your tooth has been aching for a week.", "ought", "must to|should to|could to", "<b>ought to</b> + V (lời khuyên)."],
    ["She ___ be at work – I saw her car outside her house a minute ago.", "can't", "mustn't|needn't|shouldn't", "Suy đoán chắc chắn là KHÔNG → <b>can't</b>."],
    ["It was ___ the hottest summer in ten years.", "by far", "very|much more|by most", "<b>by far the + so sánh nhất</b> = vượt trội hẳn."],
    ["Do I ___ show my passport at the entrance?", "have to", "must to|ought|should to", "Câu hỏi về sự bắt buộc → <b>Do I have to ...?</b>"],
  ]);

  /* g06 – Điều kiện loại 3 */
  S('g06', [
    ["If I ___ harder, I would have passed the exam.", "had studied", "studied|have studied|would study", "Loại 3: If + <b>had V3</b>, would have V3.", "study"],
    ["If she had taken the earlier train, she ___ late.", "wouldn't have been", "wouldn't be|hadn't been|won't be", "Loại 3 → would (not) have + V3.", "be"],
    ["We would have won the match if we ___ so many chances.", "hadn't missed", "didn't miss|wouldn't miss|haven't missed", "Mệnh đề If loại 3 dùng <b>had + V3</b>.", "miss"],
    ["If you had told me about the problem, I ___ you.", "would have helped", "would help|had helped|will help", "Hệ quả trong quá khứ → would have V3.", "help"],
    ["Had I known about the traffic, I ___ earlier.", "would have left", "would leave|had left|left", "Đảo ngữ loại 3: <b>Had + S + V3</b>, would have V3.", "leave"],
    ["If they ___ the map, they wouldn't have got lost.", "had brought", "brought|would bring|have brought", "If + had V3.", "bring"],
    ["He wouldn't have been fired if he ___ so rude to the manager.", "hadn't been", "wasn't|weren't|wouldn't be", "If + had not V3 → <b>hadn't been</b>.", "be"],
    ["If it ___ so cold yesterday, we would have gone to the beach.", "hadn't been", "wasn't|isn't|weren't", "Thực tế hôm qua lạnh → If it hadn't been..."],
    ["If I ___ your message, I would have called you back.", "had received", "received|would receive|have received", "Loại 3: had V3.", "receive"],
    ["What ___ if you had missed the flight?", "would you have done", "would you do|did you do|will you do", "Câu hỏi loại 3: What would you have done...?", "do"],
    ["If the company had invested more in training, it ___ so many staff.", "wouldn't have lost", "wouldn't lose|hadn't lost|won't lose", "Loại 3.", "lose"],
    ["She would have been very upset if she ___ the truth.", "had known", "knew|would know|has known", "If + had V3.", "know"],
    ["If I hadn't eaten so much, I ___ so sick last night.", "wouldn't have felt", "wouldn't feel|hadn't felt|didn't feel", "Loại 3.", "feel"],
    ["Were you at the party? If I had known, I ___ too.", "would have come", "would come|had come|came", "Loại 3.", "come"],
  ]);

  /* g07 – Câu ước hiện tại & quá khứ */
  S('g07', [
    ["I wish I ___ a car. Then I could drive to work.", "had", "have|would have|had had", "Ước điều trái với hiện tại → wish + <b>quá khứ đơn</b>.", "have"],
    ["I wish I ___ the answer to this question.", "knew", "know|would know|had known", "Hiện tại không biết → wish + quá khứ đơn.", "know"],
    ["She wishes she ___ taller. She wants to be a model.", "were", "is|would be|has been", "Wish + <b>were</b> (dùng cho mọi ngôi).", "be"],
    ["If only I ___ more money, I could buy that house.", "had", "have|would have|will have", "If only + quá khứ đơn (ước hiện tại).", "have"],
    ["I wish I ___ to the party last night. I missed all the fun.", "had gone", "went|would go|have gone", "Ước về quá khứ → wish + <b>had V3</b>.", "go"],
    ["He wishes he ___ the job offer. Now he is unemployed.", "had accepted", "accepted|would accept|has accepted", "Hối tiếc quá khứ → had V3.", "accept"],
    ["If only I ___ you the truth yesterday!", "had told", "told|would tell|have told", "If only + had V3.", "tell"],
    ["I wish I ___ so tired. I can't concentrate.", "weren't", "wasn't being|am not|hadn't been", "Hiện tại mệt → wish + were (not)."],
    ["We wish we ___ in a bigger house now.", "lived", "live|had lived|would live", "Ước hiện tại → quá khứ đơn.", "live"],
    ["I wish I ___ spent so much money on clothes last month.", "hadn't", "didn't|wouldn't|haven't", "Hối tiếc đã làm → wish + hadn't + V3."],
    ["She wishes she ___ speak French fluently.", "could", "can|would|will", "Wish + could (khả năng hiện tại không có)."],
    ["They wish they ___ the exam last week. They failed.", "had passed", "passed|would pass|have passed", "Quá khứ → had V3.", "pass"],
    ["I wish I ___ play the piano, but I never had lessons.", "could", "can|had|would", "Khả năng không có → wish + could."],
    ["If only it ___ raining. We could go for a walk.", "stopped/would stop", "stops|would stopped|had stopped", "Ước hiện tại → quá khứ đơn (hoặc would stop).", "stop"],
    ["I wish I ___ the keys. Now I can't open the door.", "hadn't lost", "didn't lose|wouldn't lose|haven't lost", "Hối tiếc quá khứ → hadn't + V3.", "lose"],
    ["Do you ever wish you ___ born in another country?", "had been", "were being|was be|have been", "Ước quá khứ → had been."],
    ["He wishes he ___ more time to spend with his family.", "had", "has|would have|will have", "Ước hiện tại → had.", "have"],
    ["I wish you ___ me earlier. I could have helped.", "had asked", "asked|would ask|have asked", "Quá khứ → had V3.", "ask"],
    ["She isn't here. I wish she ___ here with us now.", "were", "is|will be|had been", "Hiện tại → were."],
    ["If only I ___ studied harder at school!", "had", "have|would|did", "If only + had + V3 (quá khứ)."],
    ["I wish I ___ so shy. I find it hard to make friends.", "weren't", "wasn't being|am not|hadn't", "Hiện tại → weren't."],
    ["My neighbours are noisy. I wish they ___ stop playing loud music.", "would", "will|could be|had", "Phàn nàn hành vi hiện tại → wish + <b>would</b>."],
    ["We wish we ___ the earlier flight. We missed the meeting.", "had taken", "took|would take|have taken", "Quá khứ → had V3.", "take"],
    ["I wish I ___ what to say to him.", "knew", "know|had known|would know", "Hiện tại → knew.", "know"],
    ["If only I ___ that email last night. It was a huge mistake.", "hadn't sent", "didn't send|wouldn't send|haven't sent", "Hối tiếc → hadn't + V3.", "send"],
    ["He wishes he ___ a better salary so that he could move out.", "earned", "earns|had earned|would earned", "Ước hiện tại → quá khứ đơn.", "earn"],
    ["I wish it ___ summer all year round.", "were", "is|will be|has been", "Ước hiện tại → were."],
    ["She wishes she ___ the first prize last year.", "had won", "won|would win|has won", "Quá khứ → had V3.", "win"],
  ]);

  /* g08 – Bị động */
  S('g08', [
    ["The bridge ___ in 1998.", "was built", "built|is built|has built", "Quá khứ đơn bị động: was/were + V3.", "build"],
    ["English ___ all over the world.", "is spoken", "speaks|is speaking|spoken", "Hiện tại đơn bị động: am/is/are + V3.", "speak"],
    ["The report ___ by the end of this week.", "will be finished/is going to be finished", "will finish|is finishing|finished", "Tương lai bị động: will be + V3.", "finish"],
    ["My car ___ at the moment, so I'm taking the bus.", "is being repaired", "is repaired|repairs|has repaired", "Hiện tại tiếp diễn bị động: is/are being + V3.", "repair"],
    ["The thief ___ by the police yesterday.", "was arrested", "arrested|was arresting|has arrested", "Quá khứ đơn bị động.", "arrest"],
    ["All the tickets ___ sold already.", "have been", "have|were been|has been", "Hiện tại hoàn thành bị động: have/has <b>been</b> + V3."],
    ["The room ___ every day by the cleaner.", "is cleaned", "cleans|is cleaning|cleaned", "Thói quen → hiện tại đơn bị động.", "clean"],
    ["The project must ___ before Friday.", "be completed", "been completed|being completed|completed", "Modal bị động: modal + <b>be + V3</b>.", "complete"],
    ["The old theatre ___ down next year.", "will be pulled/is going to be pulled", "will pull|pulled|is pulling", "Tương lai bị động.", "pull"],
    ["The house ___ when we arrived.", "was being painted", "was painted being|painted|had paint", "Quá khứ tiếp diễn bị động: was/were being + V3."],
    ["I had my hair ___ yesterday.", "cut", "cutting|to cut|cutted", "Cấu trúc nhờ vả: have + O + <b>V3</b>.", "cut"],
    ["She got ___ at the airport because of her bag.", "stopped", "stop|stopping|to stop", "get + V3 = bị/được (bị động thân mật).", "stop"],
    ["The winners ___ at the end of the ceremony.", "will be announced/are going to be announced", "will announce|are announcing|announced", "Tương lai bị động.", "announce"],
    ["This email ___ to all employees yesterday morning.", "was sent", "sent|was sending|has sent", "Quá khứ bị động.", "send"],
    ["Many trees ___ by the storm last night.", "were destroyed", "destroyed|was destroyed|have destroyed", "Chủ ngữ số nhiều → <b>were</b> + V3.", "destroy"],
    ["The new law ___ next month.", "is going to be introduced", "is going to introduce|introduces|is introduced going", "Be going to bị động: is going to be + V3.", "introduce"],
  ]);

  /* g09 – Mệnh đề quan hệ */
  S('g09', [
    ["The woman ___ lives next door is a doctor.", "who/that", "which|whose|where", "Người (chủ ngữ) → <b>who/that</b>."],
    ["I like the book ___ you gave me for my birthday.", "which/that", "who|whose|where", "Vật → which/that."],
    ["This is the restaurant ___ we had our first date.", "where", "which|who|whose", "Nơi chốn → <b>where</b> (= in which)."],
    ["That's the man ___ car was stolen last week.", "whose", "who|which|that", "Sở hữu → <b>whose</b> + danh từ."],
    ["I'll never forget the day ___ we met.", "when/that", "where|who|whose", "Thời gian → when (= on which)."],
    ["My brother, ___ lives in Canada, is visiting us next month.", "who", "that|whom is|which", "Mệnh đề không xác định (có dấu phẩy) không dùng that → who."],
    ["The film, ___ was released last year, won three awards.", "which", "that|who|where", "Có dấu phẩy → which (không dùng that)."],
    ["She is the teacher ___ I admire most.", "whom/who/that", "whose|which|where", "Tân ngữ chỉ người → whom/who/that."],
    ["The company ___ I work for is expanding.", "which/that", "who|whose|where", "Vật → which/that; giới từ <i>for</i> ở cuối."],
    ["The people ___ live upstairs are very noisy.", "who/that", "which|whose|where", "Người số nhiều → who/that."],
    ["Everything ___ he said was true.", "that/which", "what|who|whose", "Sau <b>everything/all/anything</b> dùng <b>that</b>."],
    ["I have a friend ___ father is a famous actor.", "whose", "who|which|whom", "Sở hữu → whose."],
    ["This is the house in ___ Shakespeare was born.", "which", "that|where|whom", "Giới từ + <b>which</b> (không dùng that)."],
    ["The man ___ I spoke to was very helpful.", "whom/who/that", "whose|which|where", "Tân ngữ chỉ người."],
    ["Is this the bag ___ you lost yesterday?", "which/that", "who|whose|where", "Vật làm tân ngữ."],
    ["The reason ___ he left is still unclear.", "why/that", "which|where|who", "Lý do → <b>why</b> (hoặc that)."],
    ["She didn't tell me ___ she was going, so I couldn't find her.", "where", "which|whose|who", "Mệnh đề danh từ chỉ nơi chốn → where."],
    ["The students ___ passed the exam will receive a certificate.", "who/that", "whose|where|whom", "Chủ ngữ chỉ người → who/that."],
    ["He lost the watch ___ his grandfather had given him.", "which/that", "who|whose|where", "Vật → which/that."],
    ["The town ___ I grew up has changed a lot.", "where", "who|whose|what", "Nơi chốn → where."],
    ["There was nobody ___ could answer the question.", "who/that", "whose|where|whom", "Chủ ngữ chỉ người → who/that."],
    ["She wore a dress ___ colour was bright red.", "whose", "which|who|that", "Sở hữu → whose + danh từ."],
    ["The book ___ I borrowed from the library is overdue.", "which/that", "who|whose|where", "Vật → which/that."],
    ["That is the girl ___ won the national chess championship.", "who/that", "whose|where|which", "Người → who/that."],
  ]);
})();
