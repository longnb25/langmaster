/* Ngữ pháp tiếng Anh – phần 4 (g23–g27): cấu trúc câu thường gặp trong đề thi (IELTS / THPT / TOEIC) */
(function () {
  const G = LM.data.grammar;

  G.push({ id: 'g23', level: 2, title: 'Liên từ & từ nối: tương phản · nguyên nhân · mục đích · kết quả', sub: 'despite / although / because of / so that / so…that · cấu trúc thi',
    html: `<p>Đây là nhóm cấu trúc <b>xuất hiện nhiều nhất trong đề thi</b>: chọn từ nối, viết lại câu, tìm lỗi. Mấu chốt luôn là: <b>sau từ nối là MỆNH ĐỀ (S + V) hay CỤM DANH TỪ / V-ing?</b></p>
<h3>1. Tương phản (mặc dù…)</h3>
<table><tr><th>+ Mệnh đề (S + V)</th><th>+ Cụm danh từ / V-ing</th></tr>
<tr><td><b>although / though / even though</b> it rained, …</td><td><b>despite / in spite of</b> the rain / raining, …</td></tr>
<tr><td>despite <b>the fact that</b> it rained (= although)</td><td>in spite of <b>being</b> tired (chủ ngữ trùng)</td></tr></table>
<span class="formula">Although + S + V, S + V &nbsp;=&nbsp; Despite / In spite of + N / V-ing, S + V</span>
<ul><li><b>However, …</b> / <b>Nevertheless, …</b> (trạng từ nối, đứng đầu câu/sau dấu chấm phẩy, có dấu phẩy sau).</li>
<li><b>whereas / while</b> = trong khi (đối chiếu hai vế): <i>Tom is tall, <b>whereas</b> his brother is short.</i></li>
<li><b>Adj/Adv + as/though + S + V</b> (nâng cao): <i><b>Tired as</b> he was, he kept working.</i></li>
<li><b>No matter how / However + adj + S + V</b>: <i>However hard he tried, he failed.</i></li></ul>
<div class="callout warn">❌ <i>Despite <b>it rained</b></i> · ❌ <i>Although <b>the rain</b></i> · ❌ <i>Although…, <b>but</b>…</i> (không dùng although và but trong cùng một câu) · ❌ <i>in spite <b>the rain</b></i> (thiếu <b>of</b>) · ❌ <i>despite <b>of</b></i>.</div>
<h3>2. Nguyên nhân (vì…)</h3>
<table><tr><th>+ Mệnh đề</th><th>+ Cụm danh từ / V-ing</th></tr>
<tr><td><b>because / since / as / now that</b> + S + V</td><td><b>because of / due to / owing to / on account of / thanks to</b> + N</td></tr></table>
<p><i>We stayed home <b>because</b> it was cold.</i> = <i>We stayed home <b>because of</b> the cold weather.</i> &nbsp; <b>thanks to</b> = nhờ (kết quả tốt).</p>
<h3>3. Mục đích (để…)</h3>
<table><tr><th>+ V nguyên mẫu</th><th>+ Mệnh đề</th></tr>
<tr><td><b>to / in order to / so as to</b> + V &nbsp;(phủ định: <b>in order not to / so as not to</b>)</td><td><b>so that / in order that</b> + S + can/could/will/would + V</td></tr></table>
<p><i>She studies hard <b>so as to</b> pass.</i> = <i>She studies hard <b>so that</b> she <b>can</b> pass.</i> &nbsp;·&nbsp; <b>for + N/V-ing</b> chỉ công dụng: <i>a knife <b>for cutting</b> bread</i>.</p>
<div class="callout warn">❌ <i>so as <b>not</b> to</i> đúng, nhưng ❌ <i>not to so as</i>; ❌ <i>to <b>not</b> be late</i> (văn trang trọng nên dùng <b>so as not to</b>).</div>
<h3>4. Kết quả: so / such … that; too / enough</h3>
<span class="formula">so + adj/adv + that … &nbsp;·&nbsp; such + (a/an) + adj + N + that … &nbsp;·&nbsp; so + many/much/few/little + N + that …</span>
<span class="formula">too + adj/adv + (for sb) + to V &nbsp;·&nbsp; adj/adv + enough + (for sb) + to V &nbsp;·&nbsp; enough + N + to V</span>
<p><i>The coffee was <b>so hot that</b> I couldn't drink it.</i> = <i>It was <b>such hot coffee that</b>…</i> = <i>The coffee was <b>too hot</b> (for me) <b>to drink</b>.</i> = <i>The coffee <b>wasn't cool enough to</b> drink.</i></p>
<div class="callout warn">Sau <b>too/enough + to V</b> KHÔNG lặp lại tân ngữ: ❌ <i>too hot to drink <b>it</b></i>. Vị trí: <b>enough đứng SAU tính từ</b> (old enough) nhưng <b>TRƯỚC danh từ</b> (enough money).</div>
<h3>5. Kết quả – trạng từ nối</h3>
<p><b>so</b> (, so + mệnh đề) · <b>therefore / consequently / as a result / thus</b> (đầu câu + dấu phẩy) · <b>As a result of + N</b>.</p>`,
    ex: [['Despite the heavy rain, the match went ahead.', 'Mặc dù mưa to, trận đấu vẫn diễn ra.'], ['Although he was tired, he finished the report.', 'Mặc dù mệt, anh ấy vẫn hoàn thành báo cáo.'], ['The flight was delayed due to bad weather.', 'Chuyến bay bị hoãn do thời tiết xấu.'], ['She saved money so that she could travel abroad.', 'Cô ấy tiết kiệm để có thể đi nước ngoài.'], ['He left early so as not to miss the train.', 'Anh ấy đi sớm để không lỡ chuyến tàu.'], ['It was such a good film that we watched it twice.', 'Bộ phim hay đến mức chúng tôi xem hai lần.'], ['The box is too heavy for me to lift.', 'Cái hộp quá nặng để tôi nhấc.'], ['She is old enough to drive.', 'Cô ấy đủ tuổi để lái xe.']], quiz: [] });

  G.push({ id: 'g24', level: 3, title: 'Cấu trúc động từ thường gặp trong đề thi', sub: 'used to · be/get used to · had better · would rather · It takes · spend · make/let/have · suggest',
    html: `<p>Mỗi động từ/cụm dưới đây <b>đi kèm một dạng cố định</b> (to V, V-ing hay V nguyên mẫu). Đề thi hay đánh lừa bằng cách đổi dạng đó.</p>
<h3>1. used to · be used to · get used to</h3>
<table><tr><th>Cấu trúc</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>used to + V</b></td><td>đã từng (thói quen quá khứ, nay không còn)</td><td>I <b>used to smoke</b>.</td></tr>
<tr><td><b>be used to + V-ing / N</b></td><td>quen với</td><td>I <b>am used to getting</b> up early.</td></tr>
<tr><td><b>get used to + V-ing / N</b></td><td>dần quen với</td><td>You'll <b>get used to driving</b> on the left.</td></tr></table>
<p>Phủ định / câu hỏi: <i>I <b>didn't use to</b> like coffee. <b>Did</b> you <b>use to</b> live here?</i></p>
<h3>2. had better · would rather · prefer</h3>
<ul><li><b>had better (not) + V</b> = tốt hơn nên: <i>You'd better <b>see</b> a doctor.</i></li>
<li><b>would rather (not) + V (than + V)</b>: <i>I'd rather <b>stay</b> home <b>than go</b> out.</i></li>
<li><b>would rather + S + V(quá khứ)</b> (muốn người khác làm): <i>I'd rather you <b>didn't</b> smoke here.</i></li>
<li><b>prefer + V-ing/N + to + V-ing/N</b>: <i>I prefer <b>reading to watching</b> TV.</i> &nbsp;·&nbsp; <b>would prefer + to V</b>.</li></ul>
<h3>3. Thời gian & công sức</h3>
<span class="formula">It takes (sb) + time + to V &nbsp;=&nbsp; S + spend(s) + time/money + V-ing (on + N)</span>
<p><i>It <b>took</b> me two hours <b>to finish</b> it.</i> = <i>I <b>spent</b> two hours <b>finishing</b> it.</i> &nbsp;·&nbsp; <b>waste time V-ing</b> · <b>be busy V-ing</b>.</p>
<h3>4. Động từ sai khiến (causative)</h3>
<table><tr><th>Chủ động</th><th>Bị động</th></tr>
<tr><td><b>make / let / have + sb + V</b> (không to)</td><td><b>have / get + sth + V3</b>: I had my hair <b>cut</b>.</td></tr>
<tr><td><b>get / ask / want / allow / force + sb + to V</b></td><td><b>be made to V</b>: He was made <b>to wait</b>. (bị động của make có <b>to</b>)</td></tr></table>
<h3>5. Đề nghị & yêu cầu (suggest, recommend, insist…)</h3>
<span class="formula">suggest / recommend + V-ing &nbsp;·&nbsp; suggest / recommend / insist / demand + that + S + (should) + V nguyên mẫu</span>
<p><i>She suggested <b>going</b> out.</i> · <i>He insisted that she <b>be</b> on time.</i> (V nguyên mẫu với mọi ngôi – thể giả định). &nbsp;❌ <i>suggest <b>to go</b></i>, ❌ <i>suggest <b>me</b> to…</i></p>
<h3>6. Cụm + V-ing hay gặp</h3>
<p><b>look forward to · be/get used to · object to · be accustomed to</b> (to là giới từ → V-ing) · <b>can't help · can't stand · it's no use · there's no point (in) · be worth · have difficulty (in) · feel like · mind · avoid · deny · admit</b> + V-ing.</p>
<div class="callout warn">❌ <i>I look forward to <b>hear</b> from you</i> → ✅ <i>to <b>hearing</b></i>. ❌ <i>This book is worth <b>to read</b></i> → ✅ <i>worth <b>reading</b></i>.</div>`,
    ex: [['I used to play football when I was young.', 'Hồi nhỏ tôi từng chơi bóng đá.'], ['She is used to working late.', 'Cô ấy quen với việc làm muộn.'], ['You had better take an umbrella.', 'Bạn nên mang ô.'], ['It took me three years to learn English.', 'Tôi mất ba năm để học tiếng Anh.'], ['I had my car repaired yesterday.', 'Hôm qua tôi đã nhờ sửa xe.'], ['The teacher made us rewrite the essay.', 'Cô giáo bắt chúng tôi viết lại bài luận.'], ['He suggested taking a taxi.', 'Anh ấy đề nghị đi taxi.'], ['I look forward to hearing from you.', 'Tôi mong nhận được hồi âm của bạn.']], quiz: [] });

  G.push({ id: 'g25', level: 3, title: 'So sánh nâng cao & cấu trúc song hành', sub: 'the more…the more · càng ngày càng · as…as · not only…but also · both/either/neither',
    html: `<h3>1. So sánh kép</h3>
<span class="formula">The + so sánh hơn + S + V, the + so sánh hơn + S + V</span>
<p><i><b>The more</b> you practise, <b>the better</b> you become.</i> &nbsp;·&nbsp; <i><b>The older</b> he gets, <b>the wiser</b> he is.</i> &nbsp;·&nbsp; <i><b>The more money</b> we earn, <b>the more</b> we spend.</i></p>
<span class="formula">So sánh hơn + and + so sánh hơn: càng ngày càng…</span>
<p><i>It's getting <b>colder and colder</b>.</i> · <i>Life is becoming <b>more and more expensive</b>.</i> (❌ <i>more expensive and more expensive</i>)</p>
<h3>2. Bằng / không bằng / gấp bao nhiêu lần</h3>
<ul><li><b>as + adj/adv + as</b> · <b>not as/so + adj + as</b>: <i>He isn't <b>as tall as</b> me.</i></li>
<li><b>as many/much + N + as</b>: <i>I don't have <b>as much money as</b> you.</i></li>
<li><b>twice / three times + as + adj + as</b>: <i>This room is <b>twice as big as</b> that one.</i></li>
<li><b>the same (N) as</b> · <b>similar to</b> · <b>different from</b>.</li></ul>
<h3>3. Nhấn mạnh so sánh</h3>
<p><b>much / far / a lot / even / significantly / slightly / a bit + so sánh hơn</b>: <i>far <b>better</b>, slightly <b>higher</b></i> (❌ <i>very better</i>). &nbsp; <b>by far + so sánh nhất</b>: <i>by far the best</i>.</p>
<h3>4. So sánh nhất & tính từ bất quy tắc</h3>
<p>good/well → better → the best · bad/badly → worse → the worst · far → farther/further → the farthest/furthest · little → less → the least · many/much → more → the most.</p>
<h3>5. Cấu trúc song hành (liên từ cặp)</h3>
<table><tr><th>Cấu trúc</th><th>Chia động từ theo</th></tr>
<tr><td><b>both A and B</b></td><td>số nhiều</td></tr>
<tr><td><b>either A or B / neither A nor B / not only A but also B</b></td><td><b>B</b> (chủ ngữ gần động từ nhất)</td></tr>
<tr><td><b>A as well as B / A along with B / A together with B</b></td><td><b>A</b></td></tr></table>
<p><i>Neither the teacher nor the <b>students were</b> ready.</i> · <i>The teacher, as well as the students, <b>was</b> ready.</i></p>
<div class="callout">Song hành: hai vế phải <b>cùng loại từ</b>: <i>She is <b>not only</b> clever <b>but also</b> kind.</i> (adj – adj) · ❌ <i>not only clever but also <b>kindness</b></i>.</div>
<p><b>Đảo ngữ với Not only:</b> <i><b>Not only did he</b> lie, <b>but he also</b> stole.</i></p>`,
    ex: [['The more you read, the more you learn.', 'Càng đọc nhiều, bạn càng học được nhiều.'], ['Houses are becoming more and more expensive.', 'Nhà ngày càng đắt.'], ['My room is twice as large as yours.', 'Phòng tôi rộng gấp đôi phòng bạn.'], ['This test is much easier than the last one.', 'Bài kiểm tra này dễ hơn nhiều so với bài trước.'], ['Neither Tom nor his parents were at home.', 'Cả Tom lẫn bố mẹ anh ấy đều không ở nhà.'], ['She is not only intelligent but also hard-working.', 'Cô ấy không những thông minh mà còn chăm chỉ.'], ['The manager, as well as his staff, was invited.', 'Người quản lý cũng như nhân viên đều được mời.'], ['It is by far the best hotel in town.', 'Đó là khách sạn tốt nhất thị trấn, hơn hẳn.']], quiz: [] });

  G.push({ id: 'g26', level: 2, title: 'Hòa hợp chủ ngữ – động từ & lượng từ', sub: 'a number of / the number of · each/every · there is/are · danh từ không đếm được',
    html: `<p>Lỗi hòa hợp chủ – vị là dạng <b>tìm lỗi sai</b> kinh điển và cũng trừ điểm Grammatical Range & Accuracy trong IELTS Writing.</p>
<h3>1. Quy tắc dễ nhầm</h3>
<table><tr><th>Chủ ngữ</th><th>Động từ</th><th>Ví dụ</th></tr>
<tr><td><b>A number of</b> + N số nhiều</td><td>số nhiều</td><td>A number of students <b>are</b> absent.</td></tr>
<tr><td><b>The number of</b> + N số nhiều</td><td>số ít</td><td>The number of students <b>is</b> rising.</td></tr>
<tr><td><b>Each / Every / Either / Neither</b> + N số ít</td><td>số ít</td><td>Every student <b>has</b> a book.</td></tr>
<tr><td><b>Each of / One of / Neither of</b> + N số nhiều</td><td>số ít</td><td>One of my friends <b>lives</b> abroad.</td></tr>
<tr><td><b>V-ing / To V / Mệnh đề</b> làm chủ ngữ</td><td>số ít</td><td>Learning languages <b>is</b> fun.</td></tr>
<tr><td>Danh từ không đếm được (information, advice, news, equipment, furniture, luggage, research, money)</td><td>số ít</td><td>The news <b>is</b> good.</td></tr>
<tr><td>Thời gian / tiền / khoảng cách (như một khối)</td><td>số ít</td><td>Ten years <b>is</b> a long time.</td></tr>
<tr><td><b>The + adj</b> (the rich, the poor, the elderly)</td><td>số nhiều</td><td>The rich <b>are</b> getting richer.</td></tr>
<tr><td>police, people, cattle</td><td>số nhiều</td><td>The police <b>are</b> investigating.</td></tr>
<tr><td>Môn học/bệnh tận cùng -s (mathematics, physics, news, measles)</td><td>số ít</td><td>Physics <b>is</b> difficult.</td></tr></table>
<h3>2. Chủ ngữ có cụm chen giữa</h3>
<p>Động từ hòa hợp với <b>danh từ chính</b>, bỏ qua cụm giới từ: <i>The quality <u>of the products</u> <b>has</b> improved.</i> · <i>The boxes <u>on the shelf</u> <b>are</b> heavy.</i></p>
<h3>3. There is / There are</h3>
<p>Theo danh từ <b>đứng ngay sau</b>: <i>There <b>is</b> a pen and two books.</i> · <i>There <b>are</b> two books and a pen.</i></p>
<h3>4. Lượng từ</h3>
<table><tr><th>Đếm được (số nhiều)</th><th>Không đếm được</th></tr>
<tr><td>many · (a) few · a number of · several</td><td>much · (a) little · a great deal of · an amount of</td></tr>
<tr><td colspan="2">Dùng cho cả hai: a lot of / lots of · some · any · plenty of · most · all</td></tr></table>
<p><b>few / little</b> = rất ít (tiêu cực) · <b>a few / a little</b> = một vài (tích cực) · <b>fewer</b> + N đếm được · <b>less</b> + N không đếm được.</p>
<div class="callout warn">❌ <i>informations, advices, equipments, researches</i> → luôn số ít. ❌ <i>The number of cars <b>are</b> increasing</i> → <b>is</b>.</div>`,
    ex: [['A number of people were injured in the accident.', 'Một số người bị thương trong vụ tai nạn.'], ['The number of tourists has doubled.', 'Số lượng khách du lịch đã tăng gấp đôi.'], ['Each of the rooms has a private bathroom.', 'Mỗi phòng đều có phòng tắm riêng.'], ['Learning a new language takes time.', 'Học một ngôn ngữ mới cần thời gian.'], ['The information you gave me was very useful.', 'Thông tin bạn đưa rất hữu ích.'], ['There are a few eggs left, but there is little milk.', 'Còn vài quả trứng nhưng sữa còn rất ít.'], ['The quality of the products has improved.', 'Chất lượng sản phẩm đã được cải thiện.'], ['The elderly need more support.', 'Người cao tuổi cần được hỗ trợ nhiều hơn.']], quiz: [] });

  G.push({ id: 'g27', level: 3, title: 'Giới từ đi kèm & Collocation hay thi', sub: 'interested in · depend on · responsible for · result in/from · impact on · make/do',
    html: `<p>Collocation (kết hợp từ cố định) giúp tăng điểm <b>Lexical Resource</b> và là dạng câu hỏi điền giới từ quen thuộc.</p>
<h3>1. Tính từ + giới từ</h3>
<table><tr><th>Giới từ</th><th>Tính từ</th></tr>
<tr><td><b>in</b></td><td>interested · involved · rich · successful · experienced</td></tr>
<tr><td><b>of</b></td><td>afraid · aware · capable · fond · full · proud · tired · jealous · short</td></tr>
<tr><td><b>at</b></td><td>good · bad · skilled · surprised (at/by) · amazed</td></tr>
<tr><td><b>for</b></td><td>responsible · famous · suitable · grateful (to sb for sth) · ready · late</td></tr>
<tr><td><b>to</b></td><td>similar · harmful · addicted · essential · equal · kind · married · accustomed</td></tr>
<tr><td><b>with</b></td><td>satisfied · bored · familiar · pleased · crowded · angry (with sb) · busy</td></tr>
<tr><td><b>from / on</b></td><td>different <b>from</b> · absent <b>from</b> · keen <b>on</b> · dependent <b>on</b></td></tr></table>
<h3>2. Động từ + giới từ</h3>
<p><b>depend on · rely on · concentrate on · insist on · focus on</b> · <b>result in</b> (gây ra) / <b>result from</b> (bắt nguồn từ) · <b>lead to · contribute to · object to · respond to · adapt to</b> · <b>cope with · deal with · comply with</b> · <b>apologise to sb for sth · blame sb for sth · prevent/stop sb from V-ing · succeed in V-ing · consist of · approve of · take part in · participate in</b>.</p>
<h3>3. Danh từ + giới từ</h3>
<p><b>an impact/effect/influence on</b> · <b>a solution/key/approach to</b> · <b>a reason/demand/need for</b> · <b>an increase/rise/decrease in</b> (lĩnh vực) / <b>of</b> (con số: a rise <b>of</b> 10%) · <b>access to</b> · <b>a cause of</b>.</p>
<h3>4. make vs do · collocation học thuật</h3>
<table><tr><th>make</th><th>do</th></tr>
<tr><td>a decision · a mistake · progress · an effort · money · a contribution · a difference · a suggestion</td><td>homework · research · business · harm · damage · your best · a favour · exercise</td></tr></table>
<p><b>pose a threat · play a role in · raise awareness of · take measures/steps to · meet the demand · reach a consensus · bridge the gap · have a negative impact on</b>.</p>
<div class="callout warn">❌ <i>discuss <b>about</b></i>, ❌ <i>emphasise <b>on</b></i>, ❌ <i>enter <b>into</b> the room</i>, ❌ <i>marry <b>with</b></i>, ❌ <i>reach <b>to</b></i> → các động từ này <b>không cần giới từ</b>.</div>`,
    ex: [['She is interested in environmental issues.', 'Cô ấy quan tâm đến các vấn đề môi trường.'], ['Success depends on hard work.', 'Thành công phụ thuộc vào sự chăm chỉ.'], ['Smoking can result in serious diseases.', 'Hút thuốc có thể gây ra những bệnh nghiêm trọng.'], ['Technology has a huge impact on education.', 'Công nghệ có tác động lớn đến giáo dục.'], ['We need a solution to this problem.', 'Chúng ta cần giải pháp cho vấn đề này.'], ['He is responsible for the marketing team.', 'Anh ấy chịu trách nhiệm đội marketing.'], ['She made a decision to study abroad.', 'Cô ấy đã quyết định đi du học.'], ['They discussed the plan in detail.', 'Họ đã thảo luận kế hoạch chi tiết.']], quiz: [] });
})();
