/* Ngữ pháp tiếng Anh – phần 2 (g10–g17): trình độ B2 → Band 7 */
(function () {
  const { mcq, fill, ord } = LM.Q; const G = LM.data.grammar;

  G.push({ id: 'g10', level: 4, title: 'Điều kiện hỗn hợp & các biến thể của If', sub: 'mixed · unless · provided that · 9 câu',
    html: `<h3>1. Điều kiện hỗn hợp (Mixed conditionals)</h3>
<p>Khi <b>nguyên nhân ở một thời điểm, kết quả ở thời điểm khác</b>, ta trộn hai loại:</p>
<table><tr><th>Kiểu</th><th>Công thức</th><th>Ví dụ</th></tr>
<tr><td><b>3 → 2</b><br>(quá khứ → hiện tại)</td><td>If + <b>had V3</b>, would + V</td><td>If I <b>had taken</b> that job, I <b>would be</b> rich now.</td></tr>
<tr><td><b>2 → 3</b><br>(bản chất → quá khứ)</td><td>If + <b>V2/were</b>, would <b>have V3</b></td><td>If he <b>were</b> more careful, he <b>wouldn't have made</b> that mistake.</td></tr></table>
<h3>2. Những từ thay thế "if"</h3>
<table><tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>unless</b></td><td>nếu không (= if … not)</td><td>Unless you hurry, you will be late.</td></tr>
<tr><td><b>provided / providing (that)<br>as long as · on condition that</b></td><td>miễn là, với điều kiện</td><td>You can go out <b>provided that</b> you finish your homework.</td></tr>
<tr><td><b>in case</b></td><td>phòng khi</td><td>Take an umbrella <b>in case</b> it rains.</td></tr>
<tr><td><b>otherwise</b></td><td>nếu không thì</td><td>Hurry up, <b>otherwise</b> you'll miss the train.</td></tr>
<tr><td><b>even if</b></td><td>kể cả khi</td><td><b>Even if</b> it rains, we will go camping.</td></tr>
<tr><td><b>If it weren't for / If it hadn't been for</b></td><td>nếu không có…</td><td><b>If it hadn't been for</b> your help, I would have failed.</td></tr>
<tr><td><b>Suppose / Supposing</b></td><td>giả sử</td><td><b>Supposing</b> you won, what would you do?</td></tr></table>
<div class="callout"><b>Mẹo viết:</b> trong IELTS Writing, dùng <i>provided that</i>, <i>unless</i>, <i>if … were to</i> ở 1–2 chỗ cho đa dạng, nhưng đừng lạm dụng.</div>`,
    ex: [['If I had taken that job, I would be rich now.', 'Nếu tôi đã nhận việc đó thì giờ tôi giàu rồi.'], ['If he were more careful, he wouldn\'t have made that mistake.', 'Nếu anh ta cẩn thận hơn thì đã không mắc lỗi đó.'], ['You can borrow my car provided that you drive carefully.', 'Bạn có thể mượn xe tôi miễn là lái cẩn thận.'], ['If it hadn\'t been for your help, I would have failed.', 'Nếu không có sự giúp đỡ của bạn, tôi đã trượt.'], ['Even if it rains, we will go camping.', 'Dù trời mưa, chúng tôi vẫn đi cắm trại.']],
    quiz: [mcq('If I had taken that job, I ___ rich now.', ['would be', 'would have been', 'will be', 'am'], 0, 'Nguyên nhân ở quá khứ (had taken), kết quả ở hiện tại (now) → <b>would + V</b>.'),
      mcq('If he were more careful, he ___ that mistake yesterday.', ['wouldn\'t make', "wouldn't have made", "won't make", "hadn't made"], 1, 'Bản chất hiện tại (were), kết quả quá khứ → <b>would have V3</b>.'),
      mcq('You can borrow my car ___ you drive carefully.', ['unless', 'provided that', 'otherwise', 'in case'], 1, '<b>provided that</b> = miễn là, với điều kiện.'),
      mcq('Take an umbrella ___ it rains.', ['unless', 'in case', 'providing', 'otherwise'], 1, '<b>in case</b> = phòng khi (chuẩn bị trước).'),
      mcq('Hurry up, ___ you\'ll miss the train.', ['otherwise', 'unless', 'provided', 'as long as'], 0, '<b>otherwise</b> = nếu không thì.'),
      fill('If it ___ (not/be) for your help, I would have failed.', ['had not been', "hadn't been"], 'If it hadn\'t been for + N = nếu không nhờ…'),
      mcq('"Unless you study, you will fail" nghĩa là:', ['If you study, you will fail', "If you don't study, you will fail", 'If you studied, you would fail', 'If you had studied, you failed'], 1, '<b>Unless = if … not</b>.'),
      mcq('___ if it rains, we will go camping.', ['Even', 'Unless', 'Only', 'Provided'], 0, '<b>Even if</b> = kể cả khi.'),
      ord(['If', 'she', 'had', 'studied', 'medicine,', 'she', 'would', 'be', 'a', 'doctor', 'now'], 'If she had studied medicine, she would be a doctor now', 'Hỗn hợp 3 → 2.')] });

  G.push({ id: 'g11', level: 4, title: 'Câu ước nâng cao: wish + would, as if, it\'s time, would rather', sub: 'giả định nâng cao · 9 câu',
    html: `<h3>1. wish + would – than phiền / mong người khác thay đổi</h3>
<p><i>I wish you <b>would stop</b> making so much noise.</i> · <i>I wish it <b>would stop</b> raining.</i></p>
<div class="callout warn">Không dùng với cùng chủ ngữ: ❌ <i>I wish I would…</i> → ✅ <i>I wish I could…</i></div>
<h3>2. as if / as though – như thể</h3>
<ul><li>Không có thật ở hiện tại → <b>quá khứ đơn</b>: <i>He talks <b>as if</b> he <b>knew</b> everything.</i></li><li>Không có thật ở quá khứ → <b>had V3</b>: <i>She looked <b>as if</b> she <b>hadn't slept</b> for days.</i></li></ul>
<h3>3. It's (high / about) time + quá khứ đơn</h3>
<p><i>It's time we <b>left</b>.</i> (Đã đến lúc chúng ta nên đi rồi.) · <i>It's high time the government <b>took</b> action.</i></p>
<h3>4. would rather</h3>
<ul><li>Cùng chủ ngữ: <b>would rather + V</b>: <i>I'd rather <b>stay</b> at home.</i></li><li>Khác chủ ngữ: <b>would rather + S + quá khứ đơn</b>: <i>I'd rather you <b>stayed</b> here.</i></li></ul>
<table><tr><th>Cấu trúc</th><th>Động từ theo sau</th></tr><tr><td>wish + would</td><td>would + V</td></tr><tr><td>as if / as though</td><td>V2 (hiện tại giả) / had V3 (quá khứ giả)</td></tr><tr><td>It's time + S</td><td>V2</td></tr><tr><td>would rather + S</td><td>V2</td></tr></table>`,
    ex: [['I wish you would stop smoking.', 'Tôi ước bạn bỏ hút thuốc.'], ['He talks as if he knew everything.', 'Anh ta nói cứ như thể biết tuốt mọi thứ.'], ['It\'s high time the government took action.', 'Đã đến lúc chính phủ phải hành động.'], ['I\'d rather you stayed here tonight.', 'Tôi muốn bạn ở lại đây tối nay hơn.']],
    quiz: [mcq('I wish you ___ stop making so much noise.', ['will', 'would', 'can', 'did'], 1, 'Than phiền hành vi người khác → <b>wish + would</b>.'),
      mcq('He talks as if he ___ everything.', ['knows', 'knew', 'will know', 'has known'], 1, 'Giả định không thật ở hiện tại → quá khứ đơn <b>knew</b>.'),
      mcq("It's time we ___ home.", ['go', 'went', 'will go', 'going'], 1, 'It\'s time + S + <b>V2</b>.'),
      mcq("I'd rather you ___ here.", ['stay', 'stayed', 'will stay', 'to stay'], 1, 'would rather + S (khác chủ ngữ) + <b>V2</b>.'),
      fill('She looks as if she ___ (not/sleep) for days.', ['had not slept', "hadn't slept"], 'Giả định về quá khứ: <b>had + V3</b>.'),
      mcq("I'd rather ___ at home tonight.", ['stay', 'to stay', 'stayed', 'staying'], 0, 'Cùng chủ ngữ: would rather + <b>V nguyên mẫu</b>.'),
      mcq('Chọn câu đúng.', ['I wish I would have more time.', 'I wish I had more time.', 'I wish I have more time.', 'I wish I will have more time.'], 1, 'Ước hiện tại: wish + quá khứ đơn.'),
      mcq('Câu nào thể hiện sự khó chịu về hành vi của ai đó?', ['I wish he would stop interrupting me.', 'I wish he stopped being tall.', 'I wish he had a car.', 'If only he is here.'], 0, '<b>wish + would</b> = phàn nàn hành vi.'),
      ord(['It', 'is', 'high', 'time', 'the', 'government', 'took', 'action'], 'It is high time the government took action', 'It is high time + S + V2.')] });

  G.push({ id: 'g12', level: 4, title: 'Câu tường thuật (Reported speech)', sub: 'lùi thì · động từ tường thuật · 8 câu',
    html: `<p>Dùng để kể lại lời người khác. Quy tắc: <b>lùi một thì</b>, đổi đại từ và trạng từ chỉ thời gian/nơi chốn.</p>
<table><tr><th>Trực tiếp</th><th>Tường thuật</th></tr><tr><td>am/is/are · hiện tại đơn</td><td>was/were · quá khứ đơn</td></tr><tr><td>quá khứ đơn · hiện tại hoàn thành</td><td>quá khứ hoàn thành (had V3)</td></tr><tr><td>will / can / may</td><td>would / could / might</td></tr></table>
<table><tr><th>now</th><th>today</th><th>tomorrow</th><th>yesterday</th><th>here</th><th>ago</th></tr><tr><td>then</td><td>that day</td><td>the next day</td><td>the day before</td><td>there</td><td>before</td></tr></table>
<h3>Ba loại câu</h3>
<ul><li><b>Câu kể:</b> <i>"I am tired," she said.</i> → She said (that) she <b>was</b> tired.</li><li><b>Câu hỏi:</b> Yes/No → <b>if / whether</b>; Wh- giữ từ hỏi, <b>không đảo ngữ</b>: <i>"Where do you live?"</i> → She asked where I <b>lived</b>.</li><li><b>Mệnh lệnh/yêu cầu:</b> <b>told/asked + O + (not) to V</b>: <i>"Don't touch it!"</i> → He told me <b>not to touch</b> it.</li></ul>
<h3>Động từ tường thuật nâng cao (ăn điểm Writing/Speaking)</h3>
<ul><li>advise/ask/warn/invite + O + <b>to V</b> · suggest + <b>V-ing / that S (should) V</b></li><li>admit/deny/regret + <b>V-ing</b> · promise/offer/refuse/agree + <b>to V</b></li></ul>`,
    ex: [['She said she was tired.', 'Cô ấy nói cô ấy mệt.'], ['He said he would call me the next day.', 'Anh ấy nói ngày hôm sau sẽ gọi tôi.'], ['She asked me where I lived.', 'Cô ấy hỏi tôi sống ở đâu.'], ['He told me not to touch it.', 'Anh ấy bảo tôi đừng chạm vào.'], ['She admitted breaking the vase.', 'Cô ấy thừa nhận đã làm vỡ chiếc bình.']],
    quiz: [mcq('"I am tired," she said. → She said she ___ tired.', ['is', 'was', 'were', 'has been'], 1, 'am → <b>was</b>.'),
      mcq('"I will call you tomorrow," he said. → He said he ___ me the next day.', ['will call', 'would call', 'called', 'calls'], 1, 'will → <b>would</b>; tomorrow → the next day.'),
      mcq('"Where do you live?" she asked me. → She asked me where I ___ .', ['live', 'lived', 'do live', 'did I live'], 1, 'Lùi thì và <b>không đảo ngữ</b>: where I lived.'),
      mcq('"Do you like pizza?" he asked. → He asked me ___ I liked pizza.', ['that', 'if', 'what', 'which'], 1, 'Yes/No question → <b>if/whether</b>.'),
      fill('"Don\'t touch it!" he told me. → He told me ___ touch it.', ['not to'], 'Mệnh lệnh phủ định: <b>not to + V</b>.'),
      mcq('He advised me ___ more water.', ['drinking', 'to drink', 'drink', 'drank'], 1, 'advise + O + <b>to V</b>.'),
      mcq('She admitted ___ the vase.', ['to break', 'breaking', 'break', 'that break'], 1, 'admit + <b>V-ing</b>.'),
      mcq('"I have finished," he said. → He said he ___ finished.', ['has', 'had', 'have', 'was'], 1, 'Hiện tại hoàn thành → <b>had V3</b>.')] });

  G.push({ id: 'g13', level: 4, title: 'Modal phỏng đoán & hối tiếc (must have, should have…)', sub: 'suy đoán · phê phán · 8 câu',
    html: `<h3>1. Suy đoán chắc chắn mức độ (hiện tại)</h3>
<table><tr><th>Mức chắc chắn</th><th>Hiện tại</th><th>Quá khứ</th></tr><tr><td>~ 95% chắc là đúng</td><td><b>must</b> + V</td><td><b>must have</b> + V3</td></tr><tr><td>~ 50%</td><td><b>might / may / could</b> + V</td><td><b>might / may / could have</b> + V3</td></tr><tr><td>~ 95% chắc là sai</td><td><b>can't / couldn't</b> + V</td><td><b>can't / couldn't have</b> + V3</td></tr></table>
<ul><li><i>He has been working since 6 a.m. He <b>must be</b> exhausted.</i></li><li><i>She <b>can't have taken</b> my bag – she wasn't even here.</i></li><li><i>I <b>might have left</b> my keys at the office.</i></li></ul>
<h3>2. Phê phán & tiếc nuối trong quá khứ</h3>
<ul><li><b>should have + V3</b>: lẽ ra nên (nhưng đã không): <i>You <b>should have told</b> me earlier!</i></li><li><b>shouldn't have + V3</b>: lẽ ra không nên: <i>I <b>shouldn't have eaten</b> so much.</i></li><li><b>needn't have + V3</b>: đã làm nhưng không cần thiết: <i>I <b>needn't have brought</b> an umbrella.</i></li></ul>
<div class="callout">Hai cấu trúc này kết hợp với câu điều kiện loại 3 để diễn tả quá khứ rất tự nhiên – rất hữu ích cho Speaking Part 2.</div>`,
    ex: [['He has been working all day. He must be exhausted.', 'Anh ấy làm cả ngày; chắc mệt lắm.'], ['She can\'t have taken your bag; she wasn\'t here.', 'Không thể nào cô ấy lấy túi bạn; cô ấy đâu có ở đây.'], ['I might have left my keys at the office.', 'Có thể tôi đã để quên chìa khoá ở văn phòng.'], ['You should have told me earlier!', 'Lẽ ra bạn nên nói với tôi sớm hơn!']],
    quiz: [mcq('He has been working since 6 a.m. He ___ be exhausted.', ['must', "can't", 'might not', "shouldn't"], 0, 'Suy đoán rất chắc chắn → <b>must</b>.'),
      mcq("She ___ have taken my bag; she wasn't even here.", ['must', "can't", 'might', 'should'], 1, 'Chắc chắn là KHÔNG → <b>can\'t have + V3</b>.'),
      mcq("I can't find my keys. I ___ have left them at the office.", ['might', "mustn't", "can't", "shouldn't"], 0, 'Chưa chắc → <b>might have V3</b>.'),
      mcq('You ___ have told me earlier! Now it\'s too late.', ['must', 'should', "can't", 'might'], 1, 'Trách móc/tiếc nuối → <b>should have V3</b>.'),
      fill('He didn\'t come. He ___ (forget) about the meeting. (must)', ['must have forgotten'], 'Suy đoán chắc chắn quá khứ: <b>must have + V3</b>.'),
      mcq("I ___ have brought an umbrella – it didn't rain at all.", ["needn't", "mustn't", "can't", "shouldn't"], 0, '<b>needn\'t have V3</b> = đã làm nhưng không cần thiết.'),
      mcq('"He might have missed the bus" nghĩa là:', ['Chắc chắn anh ấy đã lỡ xe', 'Có lẽ anh ấy đã lỡ xe', 'Anh ấy nên lỡ xe', 'Anh ấy không thể lỡ xe'], 1, '<b>might have</b> = có thể đã (không chắc).'),
      ord(['She', 'must', 'have', 'been', 'very', 'tired'], 'She must have been very tired', 'must have + V3.')] });

  G.push({ id: 'g14', level: 5, title: 'Đảo ngữ: điều kiện & phủ định (Were I…, Had I…, Never have I…)', sub: 'văn phong trang trọng · 8 câu',
    html: `<p>Đảo ngữ khiến câu <b>trang trọng và nhấn mạnh</b>. Trong IELTS, dùng <b>1–2 lần mỗi bài</b> là đủ gây ấn tượng.</p>
<h3>1. Đảo ngữ thay "if" (bỏ if, đảo trợ động từ lên trước)</h3>
<table><tr><th>Loại</th><th>Thường</th><th>Đảo ngữ</th></tr>
<tr><td>1</td><td>If you <b>need</b> help, call me.</td><td><b>Should you need</b> help, call me.</td></tr>
<tr><td>2</td><td>If I <b>were</b> you, I'd accept.</td><td><b>Were I</b> you, I would accept.</td></tr>
<tr><td>3</td><td>If I <b>had known</b>, I'd have helped.</td><td><b>Had I known</b>, I would have helped.</td></tr></table>
<p>Phủ định: <i><b>Had it not been</b> for your help, I would have failed.</i></p>
<h3>2. Đảo ngữ sau trạng từ phủ định / hạn chế</h3>
<span class="formula">Never / Rarely / Seldom / Hardly … when / No sooner … than / Not only … but also / Little / Only when → <b>trợ động từ + S + V</b></span>
<ul><li><i><b>Never have I seen</b> such a beautiful view.</i></li><li><i><b>Hardly had he entered</b> the room when the phone rang.</i></li><li><i><b>Not only did she win</b> the prize, but she also broke the record.</i></li><li><i><b>Rarely do people</b> change their habits overnight.</i></li></ul>
<div class="callout warn">Không đảo ngữ ở vế "but she also…". Và đừng dùng quá nhiều: cố ý, đúng chỗ, đúng ngữ pháp.</div>`,
    ex: [['Were I you, I would accept the offer.', 'Nếu tôi là bạn, tôi sẽ nhận lời đề nghị.'], ['Had I known about the problem, I would have helped.', 'Giá tôi biết về vấn đề, tôi đã giúp.'], ['Should you need any help, please contact us.', 'Nếu bạn cần giúp đỡ, vui lòng liên hệ chúng tôi.'], ['Never have I seen such a beautiful view.', 'Chưa bao giờ tôi thấy cảnh đẹp như vậy.'], ['Not only did she win, but she also broke the record.', 'Cô ấy không những thắng mà còn phá kỷ lục.']],
    quiz: [mcq('___ I you, I would accept the offer.', ['Was', 'Were', 'If', 'Had'], 1, 'Loại 2 đảo ngữ: <b>Were I…</b>'),
      mcq('___ I known about the problem, I would have helped.', ['Have', 'Had', 'Did', 'Would'], 1, 'Loại 3 đảo ngữ: <b>Had I known</b>.'),
      mcq('___ you need any help, please contact us.', ['Should', 'Would', 'Were', 'Had'], 0, 'Loại 1 trang trọng: <b>Should you need</b>.'),
      mcq('Never ___ such a beautiful view.', ['I have seen', 'have I seen', 'I saw', 'did I seen'], 1, 'Never + trợ động từ + S + V3: <b>have I seen</b>.'),
      mcq('Hardly ___ the room when the phone rang.', ['he entered', 'had he entered', 'he had entered', 'did he enter'], 1, 'Hardly + <b>had + S + V3</b> … when.'),
      fill('Not only ___ (she/win) the prize, but she also broke the record.', ['did she win'], 'Not only + <b>did + S + V</b>.'),
      mcq('Viết lại bằng If: "Had she studied, she would have passed."', ['If she studied, …', 'If she had studied, …', 'If she would study, …', 'If she has studied, …'], 1, 'Đảo ngữ loại 3 ↔ <b>If she had studied</b>.'),
      ord(['Were', 'I', 'you,', 'I', 'would', 'tell', 'the', 'truth'], 'Were I you, I would tell the truth', 'Were I you = If I were you.')] });

  G.push({ id: 'g15', level: 5, title: 'Câu chẻ & cấu trúc nhấn mạnh (cleft sentences)', sub: 'It is… that… · What I need is… · 7 câu',
    html: `<p>Câu chẻ giúp <b>nhấn mạnh một thành phần</b> – cách tạo sự đa dạng cho văn nói và viết.</p>
<h3>1. It is/was + [thành phần nhấn mạnh] + that/who + …</h3>
<ul><li>Gốc: <i>John broke the window.</i></li><li>Nhấn người làm: <i>It was <b>John</b> who/that broke the window.</i></li><li>Nhấn vật: <i>It was <b>the window</b> that John broke.</i></li><li>Nhấn thời gian: <i>It was <b>in 2019</b> that I moved to Hanoi.</i></li></ul>
<h3>2. What-cleft (pseudo-cleft)</h3>
<span class="formula">What + S + V + is/was + [thành phần]</span>
<ul><li><i><b>What I need is</b> a good night's sleep.</i></li><li><i><b>All I want is</b> to pass this exam.</i></li><li><i><b>The reason why</b> I'm late <b>is that</b> the traffic was terrible.</i></li></ul>
<h3>3. Trợ động từ nhấn mạnh</h3>
<p><i>I <b>did</b> tell you about the meeting!</i> · <i>She <b>does</b> love chocolate.</i> (do/does/did + V nguyên mẫu)</p>
<div class="callout"><b>Dùng trong Writing:</b> <i>It is education that shapes a nation's future.</i> · <i>What matters most is not wealth but health.</i></div>`,
    ex: [['It was John who broke the window.', 'Chính John là người làm vỡ cửa sổ.'], ['What I need is a good night\'s sleep.', 'Điều tôi cần là một giấc ngủ ngon.'], ['It was in 2019 that I moved to Hanoi.', 'Chính năm 2019 tôi chuyển ra Hà Nội.'], ['I did tell you about the meeting!', 'Tôi ĐÃ nói với bạn về cuộc họp rồi mà!']],
    quiz: [mcq('It was ___ the window. (nhấn mạnh John)', ['John that broke', 'that John broke', 'John who it broke', 'John broke that'], 0, 'It was + John + that/who + broke the window.'),
      mcq('___ I need is a good night\'s sleep.', ['That', 'Which', 'What', 'Who'], 2, 'What-cleft: <b>What I need is…</b>'),
      mcq('It was in 2019 ___ I moved to Hanoi.', ['that', 'what', 'which', 'where'], 0, 'It was + thời gian + <b>that</b>…'),
      mcq("The reason I'm late ___ the traffic was terrible.", ['is because', 'is that', 'is why', 'because that'], 1, 'The reason … <b>is that</b>… (tránh "is because" trong văn trang trọng).'),
      fill('I ___ tell you about the meeting! (nhấn mạnh, quá khứ)', ['did'], 'Trợ động từ nhấn mạnh: <b>did + V</b>.'),
      mcq('Nhấn mạnh "She prefers tea."', ['What she prefers is tea.', 'What is tea she prefers.', 'It prefers tea that she.', 'Tea what she prefers.'], 0, 'What + S + V + is + N.'),
      ord(['It', 'is', 'education', 'that', 'shapes', 'a', 'nation'], 'It is education that shapes a nation', 'It is + X + that + V.')] });

  G.push({ id: 'g16', level: 5, title: 'Mệnh đề phân từ & rút gọn mệnh đề', sub: 'V-ing · V3 · Having V3 · 7 câu',
    html: `<p>Rút gọn mệnh đề giúp câu <b>gọn, tự nhiên, học thuật</b> – dấu hiệu của Band 7.</p>
<h3>1. V-ing – chủ động, cùng lúc hoặc nguyên nhân</h3>
<p><i><b>Hearing</b> the news, she burst into tears.</i> (= When she heard…) · <i><b>Not knowing</b> the answer, he stayed silent.</i></p>
<h3>2. V3 – bị động</h3>
<p><i><b>Written</b> in 1925, the novel remains popular.</i> (= Because it was written…) · <i>The report, <b>published</b> last year, is still useful.</i></p>
<h3>3. Having + V3 – hành động xảy ra trước</h3>
<p><i><b>Having finished</b> his homework, he went out.</i> (= After he had finished…)</p>
<h3>4. Rút gọn mệnh đề quan hệ</h3>
<ul><li>Chủ động: <i>The man <b>standing</b> there is my uncle.</i> (= who is standing)</li><li>Bị động: <i>The book <b>written</b> by Orwell is famous.</i> (= which was written)</li></ul>
<div class="callout warn"><b>Quy tắc vàng:</b> chủ ngữ của mệnh đề phân từ phải <b>trùng</b> với chủ ngữ của mệnh đề chính. ❌ <i>Walking down the street, the rain started.</i> → ✅ <i>Walking down the street, <b>I</b> felt the rain start.</i></div>`,
    ex: [['Hearing the news, she burst into tears.', 'Nghe tin, cô ấy bật khóc.'], ['Having finished his homework, he went out.', 'Làm xong bài tập, anh ấy ra ngoài.'], ['Written in 1925, the novel remains popular.', 'Viết năm 1925, cuốn tiểu thuyết vẫn được yêu thích.'], ['The man standing there is my uncle.', 'Người đàn ông đang đứng đó là chú tôi.']],
    quiz: [mcq('___ the news, she burst into tears.', ['Hear', 'Hearing', 'Heard', 'To hear'], 1, 'Chủ động, cùng lúc/nguyên nhân → <b>V-ing</b>.'),
      mcq('The report, ___ last year, is still useful.', ['writing', 'wrote', 'written', 'was written'], 2, 'Bị động rút gọn → <b>V3</b>.'),
      mcq('___ finished his homework, he went out.', ['Have', 'Having', 'Had', 'Has'], 1, '<b>Having + V3</b> = đã làm xong trước.'),
      mcq('The girl ___ next to me is my sister.', ['sat', 'sitting', 'sits', 'to sit'], 1, 'Rút gọn "who is sitting" → <b>sitting</b>.'),
      fill('___ (not/know) the answer, he stayed silent.', ['not knowing', 'Not knowing'], 'Phủ định: <b>Not + V-ing</b>.'),
      mcq('Rút gọn: "The students who are studying abroad…"', ['The students studying abroad', 'The students studied abroad', 'The students to study abroad', 'The students who studying abroad'], 0, 'who + be + V-ing → <b>V-ing</b>.'),
      mcq('"Because she was tired, she went to bed early." → ___ tired, she went to bed early.', ['Being', 'Been', 'Be', 'Is'], 0, 'Being tired = Because she was tired.')] });

  G.push({ id: 'g17', level: 5, title: 'Văn phong học thuật & Hedging (viết/nói thận trọng)', sub: 'Writing Task 2 · 8 câu',
    html: `<p>Giám khảo Band 7 tìm: <b>lập luận có chừng mực, từ vựng chính xác, không tuyệt đối hoá</b>. Hedging = giảm độ chắc chắn bằng ngôn ngữ phù hợp.</p>
<h3>1. Công cụ hedging</h3>
<table><tr><th>Loại</th><th>Ví dụ</th></tr><tr><td>Modal</td><td>may, might, could → <i>Technology <b>may</b> reduce face-to-face contact.</i></td></tr><tr><td>Động từ</td><td>seem, appear, tend to, suggest, indicate</td></tr><tr><td>Trạng từ</td><td>generally, often, arguably, relatively, largely, perhaps</td></tr><tr><td>Cụm</td><td>It could be argued that… · There is evidence to suggest that… · It is likely that…</td></tr></table>
<div class="callout bad">❌ <i>Technology <b>always</b> makes people lazy.</i> → ✅ <i>Technology <b>tends to</b> make some people less active.</i><br>Tránh: always, never, all, everyone, definitely, obviously.</div>
<h3>2. Nhượng bộ (concession)</h3>
<ul><li><b>Although / While / Whereas</b> + S + V, S + V: <i><b>Whereas</b> some prefer cities, others favour rural life.</i></li><li><b>Despite / In spite of</b> + N/V-ing: <i><b>Despite</b> the high cost, many still buy cars.</i></li></ul>
<h3>3. Từ trang trọng thay từ thường</h3>
<table><tr><th>Thường</th><th>Học thuật</th></tr><tr><td>a lot of</td><td>numerous / a great deal of</td></tr><tr><td>get</td><td>obtain / receive</td></tr><tr><td>show</td><td>demonstrate / indicate</td></tr><tr><td>think</td><td>argue / consider / maintain</td></tr><tr><td>big problem</td><td>significant challenge</td></tr></table>
<h3>4. Kết bài mẫu</h3>
<p><i>To sum up, the benefits of this policy appear to outweigh the drawbacks, although careful implementation is essential.</i></p>`,
    ex: [['It could be argued that homework improves discipline.', 'Có thể lập luận rằng bài tập về nhà cải thiện tính kỷ luật.'], ['Young people tend to spend more time online than older generations.', 'Người trẻ có xu hướng dành nhiều thời gian trực tuyến hơn thế hệ lớn tuổi.'], ['Whereas some people prefer cities, others favour rural life.', 'Trong khi có người thích thành phố, người khác lại ưa nông thôn.'], ['There is evidence to suggest that sleep affects memory.', 'Có bằng chứng cho thấy giấc ngủ ảnh hưởng đến trí nhớ.']],
    quiz: [mcq('Chọn câu học thuật hơn (có hedging).', ['Technology always makes people lazy.', 'Technology may make some people less active.', 'Technology is bad for everyone.', 'Technology will definitely destroy society.'], 1, 'Dùng <b>may</b> + <b>some</b> thay vì tuyệt đối hoá.'),
      mcq('It ___ be argued that homework improves discipline.', ['must', 'could', 'will', 'shall'], 1, '<b>It could be argued that</b> – cụm hedging điển hình.'),
      mcq('Young people ___ to spend more time online than older generations.', ['tend', 'tends', 'are tend', 'tending'], 0, 'Chủ ngữ số nhiều: <b>tend to</b>.'),
      mcq('___ the high cost, many people still buy cars.', ['Despite', 'Although', 'However', 'Because'], 0, '<b>Despite + N</b>.'),
      mcq('___ some people prefer cities, others favour rural life.', ['Despite', 'Whereas', 'Because of', 'In spite'], 1, '<b>Whereas</b> đối lập hai vế.'),
      fill('There is evidence to ___ that sleep affects memory.', ['suggest', 'indicate'], 'There is evidence to <b>suggest/indicate</b> that…'),
      mcq('Từ nào phù hợp nhất thay "a lot of" trong bài luận trang trọng?', ['numerous', 'lots of', 'tons of', 'heaps of'], 0, '<b>numerous</b> là từ trang trọng.'),
      mcq('Câu kết bài nào tốt nhất?', ['In conclusion, I think it is ok.', 'To sum up, the benefits of this policy appear to outweigh the drawbacks.', "So yeah that's all.", 'Finally I want to say bye.'], 1, 'Trang trọng, có hedging (<i>appear to</i>), nêu quan điểm rõ.')] });
})();
