/* Ngữ pháp tiếng Anh – phần 5 (g28–g29): Từ loại – chọn danh / động / tính / trạng từ điền vào chỗ trống */
(function () {
  const G = LM.data.grammar;

  G.push({ id: 'g28', level: 2, title: 'Từ loại: chọn danh từ · động từ · tính từ · trạng từ (Word form)', sub: 'Nhìn vị trí → đoán loại từ → chọn đuôi · dạng bài “điền dạng đúng của từ”',
    html: `<p>Dạng <b>Word form</b> (cho từ gốc trong ngoặc, điền dạng đúng) luôn có trong đề thi. Làm theo <b>3 bước</b>:</p>
<div class="callout"><b>① Nhìn vị trí</b> trước/sau chỗ trống → <b>② Xác định loại từ cần</b> (N / V / Adj / Adv) → <b>③ Chọn đuôi</b> + kiểm tra <b>nghĩa</b> (khẳng định / phủ định, số ít / số nhiều, người / vật).</div>
<h3>1. Bước ① – Vị trí quyết định loại từ</h3>
<table><tr><th>Cần</th><th>Dấu hiệu vị trí</th><th>Ví dụ</th></tr>
<tr><td><b>Danh từ (N)</b></td><td>sau <b>a / an / the / my / his / this / some / many…</b>; sau <b>tính từ</b>; sau <b>giới từ</b> (in, of, for…); làm <b>chủ ngữ</b>; sau <b>động từ</b> làm tân ngữ</td><td>the <u>development</u> of · a great <u>success</u> · interested in <u>science</u></td></tr>
<tr><td><b>Tính từ (Adj)</b></td><td><b>trước danh từ</b>; sau <b>be / become / get / seem / look / feel / sound / taste / remain / stay</b> (động từ nối); sau <b>very / so / too / quite / extremely</b>; cấu trúc <b>make/find + O + adj</b></td><td>a <u>beautiful</u> view · She seems <u>happy</u> · very <u>careful</u> · find it <u>difficult</u></td></tr>
<tr><td><b>Trạng từ (Adv)</b></td><td>bổ nghĩa cho <b>động từ thường</b> (thường đứng sau V / sau tân ngữ); <b>trước tính từ</b>; <b>trước trạng từ khác</b>; <b>đầu câu</b> + dấu phẩy; giữa <b>trợ động từ và V</b></td><td>drive <u>carefully</u> · <u>extremely</u> hot · <u>Unfortunately</u>, … · has <u>recently</u> changed</td></tr>
<tr><td><b>Động từ (V)</b></td><td>sau <b>chủ ngữ</b>; sau <b>to</b>; sau <b>can / will / should / must</b>; sau <b>do / does / did</b></td><td>We must <u>reduce</u> waste · to <u>strengthen</u></td></tr></table>
<h3>2. Bước ③ – Đuôi đặc trưng</h3>
<table><tr><th>Loại</th><th>Đuôi thường gặp</th></tr>
<tr><td>Danh từ (vật/khái niệm)</td><td>-tion / -sion · -ment · -ness · -ity · -ance / -ence · -ure · -ism · -hood · -ship · -th (growth, width) · -age</td></tr>
<tr><td>Danh từ (người)</td><td>-er / -or · -ist · -ant / -ent · -ee (employee: người được thuê) · -ian</td></tr>
<tr><td>Tính từ</td><td>-ful · -less · -ous · -ive · -able / -ible · -al · -ic · -y · -ish · -ent / -ant · -ed / -ing</td></tr>
<tr><td>Động từ</td><td>-ise / -ize · -ify · -en (widen, strengthen) · en- (enable, enlarge) · -ate</td></tr>
<tr><td>Trạng từ</td><td>Adj + <b>-ly</b> (careful → carefully; happy → happily; possible → possibly; basic → basic<b>ally</b>)</td></tr></table>
<h3>3. Bẫy hay gặp</h3>
<ul><li><b>-ed vs -ing:</b> người <b>cảm thấy</b> → <i>-ed</i> (I'm <b>bored</b>); vật/người <b>gây ra</b> cảm giác → <i>-ing</i> (a <b>boring</b> film).</li>
<li><b>Động từ nối + Adj</b>, không phải Adv: <i>The soup tastes <b>good</b></i> (❌ well) · <i>She looks <b>happy</b></i> (❌ happily).</li>
<li><b>Tính từ đuôi -ly</b> (không phải trạng từ): <i>friendly, lovely, lonely, likely, costly, elderly, daily, weekly</i> → muốn làm trạng từ: <i>in a friendly way</i>.</li>
<li><b>Trạng từ không thêm -ly / đổi nghĩa:</b> <i>hard</i> (chăm chỉ) ≠ <i>hardly</i> (hầu như không) · <i>late</i> (muộn) ≠ <i>lately</i> (gần đây) · <i>high</i> ≠ <i>highly</i> (rất) · <i>near</i> ≠ <i>nearly</i> (gần như) · <i>fast</i>, <i>well</i> (good → well).</li>
<li><b>Danh từ người hay vật?</b> <i>a famous <b>economist</b></i> (người) vs <i>the <b>economy</b></i> (nền kinh tế) — nhìn mạo từ và nghĩa.</li>
<li><b>Phủ định:</b> nghĩa câu tiêu cực → thêm tiền tố: <i>un- / in- / im- / ir- / il- / dis-</i> (unhappy, impossible, irregular, illegal, dishonest) hoặc hậu tố <i>-less</i>.</li>
<li><b>Số nhiều:</b> sau <i>many / several / a number of / these</i> → danh từ thêm <b>-s</b>.</li></ul>
<div class="callout warn">Mẹo làm bài: gạch chân <b>từ đứng ngay trước và ngay sau</b> chỗ trống. Hai từ đó gần như luôn cho biết loại từ cần điền.</div>`,
    ex: [['The development of technology has changed our lives.', 'Sự phát triển công nghệ đã thay đổi cuộc sống.'], ['She is a very careful driver.', 'Cô ấy là một tài xế rất cẩn thận.'], ['She drives carefully.', 'Cô ấy lái xe cẩn thận.'], ['The film was boring, so we were bored.', 'Phim chán nên chúng tôi thấy chán.'], ['The soup tastes good.', 'Món súp có vị ngon.'], ['He hardly ever eats meat.', 'Anh ấy hầu như không bao giờ ăn thịt.'], ['We must strengthen our economy.', 'Chúng ta phải củng cố nền kinh tế.'], ['Unfortunately, the event was cancelled.', 'Thật không may, sự kiện đã bị huỷ.']], quiz: [] });

  G.push({ id: 'g29', level: 3, title: 'Họ từ thi nhiều (Word families) & tiền tố phủ định', sub: '120+ từ học thuật: economy → economic / economical / economist · tiền tố un- / in- / dis- / mis- / over-',
    html: `<p>Học từ vựng theo <b>họ từ</b> (một gốc → nhiều loại từ) là cách nhanh nhất để vừa làm tốt dạng Word form vừa tăng điểm <b>Lexical Resource</b>.</p>
<h3>1. Họ từ học thuật hay ra</h3>
<table><tr><th>Động từ</th><th>Danh từ (vật / người)</th><th>Tính từ</th><th>Trạng từ</th></tr>
<tr><td>succeed (thành công)</td><td>success / successor</td><td>successful (≠ unsuccessful)</td><td>successfully</td></tr>
<tr><td>develop (phát triển)</td><td>development / developer</td><td>developed · developing</td><td>—</td></tr>
<tr><td>compete (cạnh tranh)</td><td>competition / competitor</td><td>competitive</td><td>competitively</td></tr>
<tr><td>economise (tiết kiệm)</td><td>economy · economics · economist</td><td>economic (thuộc kinh tế) · economical (tiết kiệm)</td><td>economically</td></tr>
<tr><td>respond (đáp lại)</td><td>response · responsibility</td><td>responsible (≠ irresponsible) · responsive</td><td>responsibly</td></tr>
<tr><td>depend (phụ thuộc)</td><td>dependence · independence</td><td>dependent · independent</td><td>independently</td></tr>
<tr><td>benefit (có lợi)</td><td>benefit · beneficiary</td><td>beneficial</td><td>beneficially</td></tr>
<tr><td>vary (thay đổi)</td><td>variety · variation</td><td>various · variable</td><td>variously</td></tr>
<tr><td>create (tạo ra)</td><td>creation · creativity · creator</td><td>creative</td><td>creatively</td></tr>
<tr><td>pollute (ô nhiễm)</td><td>pollution · pollutant</td><td>polluted</td><td>—</td></tr>
<tr><td>protect (bảo vệ)</td><td>protection</td><td>protective</td><td>protectively</td></tr>
<tr><td>inform (thông báo)</td><td>information</td><td>informative</td><td>—</td></tr>
<tr><td>widen · strengthen · shorten</td><td>width · strength · shortage</td><td>wide · strong · short</td><td>widely · strongly · shortly (sớm)</td></tr>
<tr><td>simplify · clarify · justify</td><td>simplicity · clarity · justice</td><td>simple · clear · just/justifiable</td><td>simply · clearly</td></tr>
<tr><td>apply</td><td>application · applicant</td><td>applicable</td><td>—</td></tr>
<tr><td>employ</td><td>employment · employer · employee · unemployment</td><td>employed · unemployed</td><td>—</td></tr></table>
<h3>2. Tiền tố đổi nghĩa (không đổi loại từ)</h3>
<table><tr><th>Tiền tố</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td>un- / in- / dis-</td><td>không</td><td>unemployed, inexpensive, dishonest</td></tr>
<tr><td>im- (trước m, p) · ir- (trước r) · il- (trước l)</td><td>không</td><td>impatient, impossible · irregular · illegal</td></tr>
<tr><td>mis-</td><td>sai</td><td>misunderstand, mislead</td></tr>
<tr><td>over- / under-</td><td>quá / chưa đủ</td><td>overpopulated, underestimate</td></tr>
<tr><td>re-</td><td>lại</td><td>rebuild, renewable</td></tr>
<tr><td>inter- / multi- / non-</td><td>giữa / nhiều / không</td><td>international, multinational, non-profit</td></tr></table>
<div class="callout warn">Cặp dễ nhầm: <b>economic</b> (kinh tế) / <b>economical</b> (tiết kiệm) · <b>historic</b> (mang tính lịch sử) / <b>historical</b> (thuộc lịch sử) · <b>sensible</b> (hợp lý) / <b>sensitive</b> (nhạy cảm) · <b>considerable</b> (đáng kể) / <b>considerate</b> (chu đáo) · <b>respectable</b> (đáng kính) / <b>respectful</b> (lễ phép) · <b>industrial</b> (công nghiệp) / <b>industrious</b> (cần cù).</div>`,
    ex: [['She runs a successful business.', 'Cô ấy điều hành một doanh nghiệp thành công.'], ['The economic situation is improving.', 'Tình hình kinh tế đang cải thiện.'], ['This car is very economical.', 'Chiếc xe này rất tiết kiệm (nhiên liệu).'], ['Children should become more independent.', 'Trẻ em nên trở nên độc lập hơn.'], ['Exercise is beneficial to health.', 'Tập thể dục có lợi cho sức khoẻ.'], ['Unemployment is a serious problem.', 'Thất nghiệp là một vấn đề nghiêm trọng.'], ['It is illegal to drive without a licence.', 'Lái xe không bằng là bất hợp pháp.'], ['Please be considerate of others.', 'Hãy chu đáo / nghĩ cho người khác.']], quiz: [] });
})();

/* g30–g31: Word form nâng cao (Band 6.5 → 8.0) */
(function () {
  const G = LM.data.grammar;
  G.push({ id: 'g30', level: 4, title: 'Word form nâng cao: bẫy khó & danh từ ghép', sub: 'Band 6.5+ · người/vật · số nhiều · phủ định theo nghĩa · danh từ ghép · trạng từ bổ nghĩa cả câu',
    html: `<p>Ở mức khó, đề không còn hỏi "danh từ hay tính từ" đơn thuần mà kết hợp <b>2–3 điều kiện cùng lúc</b>: loại từ + nghĩa (khẳng định/phủ định) + người/vật + số ít/số nhiều.</p>
<h3>1. Checklist 5 câu hỏi cho mỗi chỗ trống</h3>
<ol><li><b>Loại từ?</b> (vị trí trước/sau)</li><li><b>Người hay vật?</b> → -er/-or/-ist/-ant/-ee/-ian (người) vs -tion/-ment/-ity (vật)</li><li><b>Số ít hay số nhiều?</b> (a/an, many, several, động từ chia gì)</li><li><b>Khẳng định hay phủ định?</b> (but, although, without, unfortunately, nghĩa câu)</li><li><b>Chủ động hay bị động / cảm thấy hay gây ra?</b> (-ing vs -ed)</li></ol>
<h3>2. Danh từ ghép (N + N): từ đầu là danh từ làm "tính từ"</h3>
<p><i>air <b>pollution</b>, <b>traffic</b> jam, <b>job</b> satisfaction, <b>energy</b> consumption, <b>population</b> growth, <b>climate</b> change, <b>safety</b> regulations, <b>labour</b> shortage</i>. Danh từ đứng trước <b>không thêm -s</b> (❌ <i>cars park</i> → ✅ <i>car park</i>).</p>
<h3>3. Trạng từ bổ nghĩa cho cả câu / tính từ</h3>
<p><i><b>Surprisingly</b>, … · <b>Arguably</b>, … · <b>Interestingly</b>, … · <b>environmentally</b> friendly · <b>financially</b> independent · <b>technologically</b> advanced · <b>highly</b> competitive · <b>increasingly</b> popular</i> (Adv + Adj).</p>
<h3>4. Danh từ người dễ nhầm</h3>
<table><tr><th>Gốc</th><th>Người làm</th><th>Người nhận / khác</th></tr>
<tr><td>employ</td><td>employer</td><td>employee</td></tr><tr><td>train</td><td>trainer</td><td>trainee</td></tr><tr><td>interview</td><td>interviewer</td><td>interviewee</td></tr>
<tr><td>apply</td><td>applicant</td><td>—</td></tr><tr><td>participate</td><td>participant</td><td>—</td></tr><tr><td>inhabit</td><td>inhabitant</td><td>—</td></tr>
<tr><td>science</td><td>scientist</td><td>—</td></tr><tr><td>library</td><td>librarian</td><td>—</td></tr><tr><td>economy / psychology</td><td>economist / psychologist</td><td>—</td></tr></table>
<h3>5. Tính từ phân từ & tính từ đặc biệt</h3>
<p><i>a <b>developing</b> country</i> (đang phát triển) vs <i>a <b>developed</b> country</i> · <i><b>increasing</b> numbers</i> · <i><b>skilled</b> workers</i> · <i><b>well-paid</b> jobs</i> · <i><b>long-term</b> effects</i> · <i><b>time-consuming</b> tasks</i> · <i><b>world-famous</b></i>.</p>
<div class="callout warn">Bẫy lớn nhất ở mức Band 7: đáp án đúng loại từ nhưng <b>sai nghĩa</b> (economic ↔ economical, sensitive ↔ sensible) hoặc <b>thiếu tiền tố phủ định</b> khi câu có "but / although / without".</div>`,
    ex: [['Surprisingly, the cheaper phone performed better.', 'Đáng ngạc nhiên là chiếc điện thoại rẻ hơn lại chạy tốt hơn.'], ['We need more environmentally friendly products.', 'Chúng ta cần nhiều sản phẩm thân thiện với môi trường hơn.'], ['The trainees were taught by an experienced trainer.', 'Các học viên được dạy bởi một huấn luyện viên giàu kinh nghiệm.'], ['Energy consumption has risen sharply.', 'Mức tiêu thụ năng lượng đã tăng mạnh.'], ['Smartphones are becoming increasingly popular among the elderly.', 'Điện thoại thông minh ngày càng phổ biến với người cao tuổi.'], ['Despite his efforts, the plan was unsuccessful.', 'Dù đã cố gắng, kế hoạch vẫn không thành công.']], quiz: [] });

  G.push({ id: 'g31', level: 5, title: 'Họ từ học thuật Band 7–8 (Academic word families)', sub: 'sustain · prevail · deteriorate · justify · emphasise · analyse… · dùng cho Writing Task 2',
    html: `<p>Đây là các từ thuộc <b>Academic Word List</b> hay xuất hiện trong bài đọc IELTS và giúp bài viết đạt Band 7+. Học <b>cả họ từ</b> để biến đổi linh hoạt khi paraphrase.</p>
<table><tr><th>Động từ</th><th>Danh từ</th><th>Tính từ</th><th>Trạng từ</th><th>Nghĩa</th></tr>
<tr><td>sustain</td><td>sustainability</td><td>sustainable / unsustainable</td><td>sustainably</td><td>duy trì, bền vững</td></tr>
<tr><td>prevail</td><td>prevalence</td><td>prevalent</td><td>—</td><td>phổ biến, thịnh hành</td></tr>
<tr><td>deteriorate</td><td>deterioration</td><td>—</td><td>—</td><td>xấu đi</td></tr>
<tr><td>justify</td><td>justification</td><td>justifiable / unjustified</td><td>justifiably</td><td>biện minh</td></tr>
<tr><td>emphasise</td><td>emphasis</td><td>emphatic</td><td>emphatically</td><td>nhấn mạnh</td></tr>
<tr><td>analyse</td><td>analysis / analyst</td><td>analytical</td><td>analytically</td><td>phân tích</td></tr>
<tr><td>signify</td><td>significance</td><td>significant / insignificant</td><td>significantly</td><td>có ý nghĩa, đáng kể</td></tr>
<tr><td>consume</td><td>consumption / consumer</td><td>—</td><td>—</td><td>tiêu thụ</td></tr>
<tr><td>innovate</td><td>innovation / innovator</td><td>innovative</td><td>innovatively</td><td>đổi mới</td></tr>
<tr><td>accommodate</td><td>accommodation</td><td>accommodating</td><td>—</td><td>chứa, cung cấp chỗ ở</td></tr>
<tr><td>hesitate</td><td>hesitation</td><td>hesitant</td><td>hesitantly</td><td>do dự</td></tr>
<tr><td>persuade</td><td>persuasion</td><td>persuasive</td><td>persuasively</td><td>thuyết phục</td></tr>
<tr><td>maintain</td><td>maintenance</td><td>—</td><td>—</td><td>duy trì, bảo dưỡng</td></tr>
<tr><td>vary</td><td>variation / variability</td><td>variable</td><td>—</td><td>biến đổi</td></tr>
<tr><td>urbanise</td><td>urbanisation</td><td>urban</td><td>—</td><td>đô thị hoá</td></tr>
<tr><td>industrialise</td><td>industrialisation</td><td>industrial</td><td>industrially</td><td>công nghiệp hoá</td></tr>
<tr><td>globalise</td><td>globalisation</td><td>global</td><td>globally</td><td>toàn cầu hoá</td></tr>
<tr><td>afford</td><td>affordability</td><td>affordable</td><td>affordably</td><td>đủ khả năng chi trả</td></tr>
<tr><td>access</td><td>access / accessibility</td><td>accessible / inaccessible</td><td>—</td><td>tiếp cận</td></tr>
<tr><td>enforce</td><td>enforcement</td><td>enforceable</td><td>—</td><td>thi hành (luật)</td></tr>
<tr><td>compel</td><td>compulsion</td><td>compulsory</td><td>compulsorily</td><td>bắt buộc</td></tr>
<tr><td>diversify</td><td>diversity</td><td>diverse</td><td>—</td><td>đa dạng</td></tr>
<tr><td>reside</td><td>residence / resident</td><td>residential</td><td>—</td><td>cư trú</td></tr>
<tr><td>exploit</td><td>exploitation</td><td>exploitative</td><td>—</td><td>khai thác, bóc lột</td></tr></table>
<div class="callout">Paraphrase bằng họ từ: <i>Cities are <b>growing rapidly</b></i> → <i><b>Rapid urban growth</b></i> → <i>The <b>rapid urbanisation</b> of …</i>. Đổi động từ ↔ danh từ là kỹ thuật "nominalisation" giúp văn phong học thuật hơn.</div>`,
    ex: [['Sustainable development is essential for future generations.', 'Phát triển bền vững là thiết yếu cho các thế hệ tương lai.'], ['Obesity is becoming increasingly prevalent.', 'Béo phì ngày càng phổ biến.'], ['There has been a deterioration in air quality.', 'Chất lượng không khí đã xấu đi.'], ['Rapid urbanisation has put pressure on housing.', 'Đô thị hoá nhanh đã gây áp lực lên nhà ở.'], ['Education should be accessible to everyone.', 'Giáo dục nên dễ tiếp cận với mọi người.'], ['Wearing seat belts is compulsory.', 'Thắt dây an toàn là bắt buộc.']], quiz: [] });
})();
