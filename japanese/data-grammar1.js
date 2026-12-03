/* Ngữ pháp tiếng Nhật – phần 1 (N5 → N3) */
(function () {
  const { mcq, fill, ord } = LM.Q; const G = LM.data.grammar;

  G.push({ id: 'j01', level: 1, title: 'Trợ từ cơ bản: は・が・を・に・で・へ・と・の', sub: 'N5 · 9 câu',
    html: `<p>Trợ từ là "chìa khoá" của tiếng Nhật: chúng cho biết <b>vai trò</b> của từ trong câu.</p>
<table><tr><th>Trợ từ</th><th>Chức năng</th><th>Ví dụ</th></tr>
<tr><td><b>は</b> (wa)</td><td>chủ đề của câu</td><td>私<b>は</b>学生です。</td></tr>
<tr><td><b>が</b></td><td>chủ ngữ (thông tin mới), thích/giỏi/có</td><td>犬<b>が</b>好きです。</td></tr>
<tr><td><b>を</b></td><td>tân ngữ (đối tượng của hành động)</td><td>パン<b>を</b>食べます。</td></tr>
<tr><td><b>に</b></td><td>đích đến, thời điểm, nơi tồn tại</td><td>学校<b>に</b>行きます。七時<b>に</b>起きます。</td></tr>
<tr><td><b>で</b></td><td>nơi diễn ra hành động; phương tiện</td><td>図書館<b>で</b>勉強します。バス<b>で</b>行きます。</td></tr>
<tr><td><b>へ</b> (e)</td><td>hướng đi</td><td>日本<b>へ</b>行きます。</td></tr>
<tr><td><b>と</b></td><td>cùng với; và</td><td>友達<b>と</b>映画を見ます。</td></tr>
<tr><td><b>の</b></td><td>sở hữu / bổ nghĩa</td><td>これは私<b>の</b>本です。</td></tr></table>
<div class="callout"><b>Mẹo phân biệt に và で:</b> hành động <i>diễn ra tại</i> một nơi → <b>で</b>; <i>đến/ở</i> một nơi → <b>に</b>. 公園<b>で</b>遊ぶ (chơi ở công viên) / 公園<b>に</b>行く (đi đến công viên).</div>`,
    ex: [['私は毎日コーヒーを飲みます。', 'Mỗi ngày tôi uống cà phê.', 'わたしはまいにちコーヒーをのみます。'], ['友達と図書館で勉強します。', 'Tôi học ở thư viện với bạn.', 'ともだちと　としょかんで　べんきょうします。'], ['バスで学校へ行きます。', 'Tôi đi đến trường bằng xe buýt.', 'バスでがっこうへいきます。'], ['これは先生の本です。', 'Đây là sách của thầy.', 'これはせんせいのほんです。']],
    quiz: [mcq('私（　）学生です。', ['は', 'を', 'に', 'で'], 0, '<b>は</b> đánh dấu chủ đề: 私は…です。'), mcq('パン（　）食べます。', ['が', 'を', 'に', 'で'], 1, 'Tân ngữ của 食べる → <b>を</b>.'), mcq('学校（　）行きます。', ['を', 'に', 'で', 'と'], 1, 'Đích đến của 行く → <b>に</b> (hoặc へ).'),
      mcq('図書館（　）勉強します。', ['に', 'を', 'で', 'が'], 2, 'Nơi diễn ra hành động → <b>で</b>.'), mcq('友達（　）映画を見ます。', ['と', 'を', 'が', 'は'], 0, 'Cùng với bạn → <b>と</b>.'), mcq('これは私（　）本です。', ['の', 'を', 'で', 'に'], 0, 'Sở hữu → <b>の</b>.'),
      fill('バス（　）学校へ行きます。', ['で'], 'Phương tiện → <b>で</b>.'), mcq('好きな食べ物（　）ラーメンです。', ['は', 'が', 'を', 'に'], 0, 'Chủ đề "món yêu thích" → <b>は</b>.'), ord(['私は', '毎日', 'コーヒーを', '飲みます'], '私は毎日コーヒーを飲みます', 'Chủ đề → thời gian → tân ngữ → động từ.')] });

  G.push({ id: 'j02', level: 1, title: 'Động từ: ます形 và て形', sub: 'N5 · 8 câu',
    html: `<p>Động từ tiếng Nhật chia thành <b>3 nhóm</b>. Nắm quy tắc <b>て形</b> là mở khoá hàng chục mẫu câu.</p>
<table><tr><th>Nhóm</th><th>Nhận biết</th><th>ます形</th><th>て形</th></tr>
<tr><td><b>1</b></td><td>kết thúc bằng う・つ・る・む・ぶ・ぬ・く・ぐ・す</td><td>書き<b>ます</b></td><td>書<b>いて</b></td></tr>
<tr><td><b>2</b></td><td>いる/える + る (食べる, 見る)</td><td>食べ<b>ます</b></td><td>食べ<b>て</b></td></tr>
<tr><td><b>3</b></td><td>する・くる</td><td>し<b>ます</b>・き<b>ます</b></td><td>し<b>て</b>・き<b>て</b></td></tr></table>
<h3>Quy tắc て形 nhóm 1</h3>
<table><tr><th>Đuôi</th><th>→</th><th>Ví dụ</th></tr><tr><td>う・つ・る</td><td><b>って</b></td><td>会う→会<b>って</b>、待つ→待<b>って</b></td></tr><tr><td>む・ぶ・ぬ</td><td><b>んで</b></td><td>飲む→飲<b>んで</b></td></tr><tr><td>く</td><td><b>いて</b></td><td>書く→書<b>いて</b> (ngoại lệ: 行く→行<b>って</b>)</td></tr><tr><td>ぐ</td><td><b>いで</b></td><td>泳ぐ→泳<b>いで</b></td></tr><tr><td>す</td><td><b>して</b></td><td>話す→話<b>して</b></td></tr></table>
<h3>Cách dùng て形</h3>
<ul><li><b>～てください</b>: xin hãy… <i>ここに名前を書いてください。</i></li><li><b>～ています</b>: đang… / trạng thái. <i>今、勉強しています。</i></li><li><b>～てから</b>: sau khi… <i>ご飯を食べてから、薬を飲みます。</i></li><li><b>～てもいいです</b>: được phép.</li></ul>`,
    ex: [['ここに名前を書いてください。', 'Hãy viết tên vào đây.', 'ここになまえをかいてください。'], ['今、日本語を勉強しています。', 'Bây giờ tôi đang học tiếng Nhật.', 'いま、にほんごをべんきょうしています。'], ['ご飯を食べてから、薬を飲みます。', 'Sau khi ăn cơm, tôi uống thuốc.', 'ごはんをたべてから、くすりをのみます。'], ['窓を開けてもいいですか。', 'Tôi mở cửa sổ được không?', 'まどをあけてもいいですか。']],
    quiz: [mcq('「飲む」のて形は？', ['飲いて', '飲んで', '飲って', '飲みて'], 1, 'む → <b>んで</b>.'), mcq('「書く」のて形は？', ['書いて', '書って', '書んで', '書きて'], 0, 'く → <b>いて</b>.'), mcq('「食べる」のて形は？', ['食べて', '食べって', '食べんで', '食べいて'], 0, 'Nhóm 2: bỏ る + <b>て</b>.'), mcq('「行く」のて形は？', ['行いて', '行って', '行んで', '行きて'], 1, 'Ngoại lệ: 行く → <b>行って</b>.'), mcq('「する」のて形は？', ['すて', 'して', 'しって', 'さて'], 1, 'する → <b>して</b>.'),
      mcq('ここに名前を（　）ください。（書く）', ['書いて', '書き', '書く', '書いた'], 0, '～て<b>ください</b>.'), mcq('今、勉強し（　）います。', ['て', 'で', 'た', 'ます'], 0, '～<b>ている</b> = đang.'), ord(['窓を', '開けて', 'ください'], '窓を開けてください', 'N + を + Vて + ください.')] });

  G.push({ id: 'j03', level: 1, title: 'ない形・た形・たい形', sub: 'N5 · 8 câu',
    html: `<h3>1. ない形 (phủ định thể thường)</h3>
<ul><li>Nhóm 1: đuôi → hàng <b>あ</b> + ない: 飲む→飲<b>まない</b>、書く→書<b>かない</b>、買う→買<b>わない</b></li><li>Nhóm 2: bỏ る + <b>ない</b>: 食べる→食べ<b>ない</b></li><li>Nhóm 3: する→<b>しない</b>、くる→<b>こない</b></li></ul>
<h3>2. た形 (quá khứ thể thường)</h3>
<p>Chia giống て形 nhưng thay て→<b>た</b>, で→<b>だ</b>: 飲んで→飲<b>んだ</b>、書いて→書<b>いた</b>、行って→行<b>った</b>.</p>
<h3>3. ～たい (muốn…)</h3>
<span class="formula">Vます (bỏ ます) + たい: 水を飲<b>みたい</b>です。日本へ行き<b>たい</b>です。</span>
<p>Với tân ngữ: có thể dùng <b>を</b> hoặc <b>が</b>: 水<b>が</b>飲みたい。</p>
<div class="callout">Lịch sự: 行き<b>ません</b> (phủ định) · 行き<b>ました</b> (quá khứ) · 行き<b>ませんでした</b>.</div>`,
    ex: [['昨日、映画を見ました。', 'Hôm qua tôi đã xem phim.', 'きのう、えいがをみました。'], ['明日は学校へ行きません。', 'Mai tôi không đến trường.', 'あしたはがっこうへいきません。'], ['水が飲みたいです。', 'Tôi muốn uống nước.', 'みずがのみたいです。'], ['日本へ行ったことがありません。', 'Tôi chưa từng đến Nhật.', 'にほんへいったことがありません。']],
    quiz: [mcq('「飲む」のない形は？', ['飲まない', '飲みない', '飲むない', '飲らない'], 0, 'Nhóm 1: む → <b>ま</b>ない.'), mcq('「食べる」のない形は？', ['食べない', '食べるない', '食べえない', '食べなくない'], 0, 'Nhóm 2: bỏ る + ない.'), mcq('昨日、映画を（　）。', ['見ます', '見ました', '見ません', '見ましょう'], 1, 'Quá khứ lịch sự: <b>～ました</b>.'), mcq('水が（　）です。（飲む＋たい）', ['飲みたい', '飲むたい', '飲んたい', '飲またい'], 0, 'Vます bỏ ます + たい.'),
      mcq('明日は学校へ（　）。', ['行きません', '行かません', '行くません', '行きない'], 0, 'Phủ định lịch sự: <b>～ません</b>.'), mcq('「行く」のた形は？', ['行いた', '行った', '行んだ', '行きた'], 1, 'Ngoại lệ 行く → 行った.'), mcq('日本へ（　）たいです。', ['行き', '行く', '行って', '行った'], 0, 'Dùng ます形 (bỏ ます) + たい.'), fill('「来る」のない形は？', ['こない', '来ない'], 'くる → <b>こない</b>.')] });

  G.push({ id: 'j04', level: 2, title: 'Câu điều kiện: ～と・～ば・～たら・～なら', sub: 'N4 · trọng tâm · 9 câu',
    html: `<p>Tiếng Nhật có <b>4 cách</b> nói "nếu/khi". Chọn đúng dựa vào <b>tính chất</b> của câu.</p>
<table><tr><th>Mẫu</th><th>Chia</th><th>Dùng khi</th><th>Ví dụ</th></tr>
<tr><td><b>～と</b></td><td>Vる / Aい / N だ + <b>と</b></td><td>Quy luật tự nhiên, thói quen, kết quả tất yếu. <b>Vế sau không dùng ý chí / mệnh lệnh / rủ rê.</b></td><td>春になる<b>と</b>、花が咲きます。</td></tr>
<tr><td><b>～ば</b></td><td>Vえ+ば / Aければ / Nなら(ば)</td><td>Điều kiện chung, giả định; nhấn vào điều kiện.</td><td>安けれ<b>ば</b>、買います。</td></tr>
<tr><td><b>～たら</b></td><td>Vた / Aかった / Nだった + <b>ら</b></td><td>Giả định + <b>khi/sau khi</b> việc xong. Vế sau tự do (ý chí, mong muốn, mệnh lệnh).</td><td>駅に着い<b>たら</b>、電話してください。</td></tr>
<tr><td><b>～なら</b></td><td>V/A thể thông thường / N + <b>なら</b></td><td>Dựa trên thông tin vừa nghe/ tình huống của người nói; đưa lời khuyên.</td><td>日本へ行く<b>なら</b>、京都がいいですよ。</td></tr></table>
<h3>Cách chia ば</h3>
<ul><li>Nhóm 1: đuôi u → <b>e</b> + ば: 行く→行<b>けば</b>、読む→読<b>めば</b></li><li>Nhóm 2: bỏ る + <b>れば</b>: 食べる→食べ<b>れば</b></li><li>する→<b>すれば</b>、くる→<b>くれば</b>; い-adj: 安い→安<b>ければ</b></li></ul>
<div class="callout warn"><b>Bẫy hay gặp:</b> ❌ ボタンを押す<u>と</u>、窓を閉めてください。(と + mệnh lệnh) → ✅ ボタンを押し<b>たら</b>、窓を閉めてください。</div>
<div class="callout ok"><b>Học nhanh:</b> không chắc → dùng <b>たら</b> (an toàn nhất, dùng được hầu hết tình huống). Cần quy luật → <b>と</b>. Gợi ý theo thông tin → <b>なら</b>.</div>
<p>Cũng có <b>もし～たら</b> = "nếu như…" (giả định không chắc chắn): <i>もし時間があったら、旅行したいです。</i></p>`,
    ex: [['春になると、桜が咲きます。', 'Khi mùa xuân đến thì hoa anh đào nở.', 'はるになると、さくらがさきます。'], ['安ければ、買います。', 'Nếu rẻ thì tôi mua.', 'やすければ、かいます。'], ['駅に着いたら、電話してください。', 'Khi đến ga thì hãy gọi cho tôi.', 'えきについたら、でんわしてください。'], ['日本へ行くなら、京都がおすすめです。', 'Nếu đi Nhật thì tôi gợi ý Kyoto.', 'にほんへいくなら、きょうとがおすすめです。'], ['もし時間があったら、旅行したいです。', 'Nếu có thời gian, tôi muốn đi du lịch.', 'もしじかんがあったら、りょこうしたいです。'], ['雨が降ったら、試合は中止です。', 'Nếu mưa thì trận đấu bị huỷ.', 'あめがふったら、しあいはちゅうしです。']],
    quiz: [mcq('春になる（　）、桜が咲きます。', ['と', 'たら', 'なら', 'が'], 0, 'Quy luật tự nhiên → <b>と</b>.'), mcq('駅に着いた（　）、電話してください。', ['と', 'ら', 'ば', 'なら'], 1, 'Vế sau là nhờ vả → <b>たら</b> (着いた+ら).'), mcq('安けれ（　）、買います。', ['ば', 'と', 'たら', 'なら'], 0, 'Aい → ければ.'), mcq('A「来週京都へ行きます」 B「京都へ行く（　）、清水寺がおすすめですよ」', ['と', 'なら', 'たら', 'ば'], 1, 'Dựa trên thông tin người kia nói → <b>なら</b>.'),
      mcq('時間があっ（　）、映画を見に行きます。', ['たら', 'ば', 'と', 'ても'], 0, 'ある→あった+<b>ら</b>.'), mcq('雨が降っ（　）、試合は中止です。', ['たら', 'と', 'なら', 'ば'], 0, '降った+ら.'), mcq('文法的に間違っている文はどれ？', ['ボタンを押すと、水が出ます。', 'ボタンを押したら、窓を閉めてください。', 'ボタンを押すと、窓を閉めてください。', 'ボタンを押せば、水が出ます。'], 2, '<b>と</b> không đi với mệnh lệnh/nhờ vả ở vế sau.'),
      ord(['もし', '時間が', 'あったら', '旅行したいです'], 'もし時間があったら旅行したいです', 'もし + V/たら + ý chí.'), mcq('「あなたが行くなら、私も行きます」の意味は？', ['Nếu bạn đi (như bạn nói) thì tôi cũng đi', 'Khi bạn đi thì tôi sẽ đi', 'Vì bạn đã đi nên tôi cũng đi', 'Dù bạn đi tôi cũng không đi'], 0, '<b>なら</b> = nếu đúng như thông tin/ý định của đối phương.')] });

  G.push({ id: 'j05', level: 2, title: 'Thể bị động & sai khiến', sub: 'N4 · 7 câu',
    html: `<table><tr><th>Nhóm</th><th>Bị động 受身</th><th>Sai khiến 使役</th></tr>
<tr><td>1</td><td>a-dan + <b>れる</b>: 書く→書か<b>れる</b></td><td>a-dan + <b>せる</b>: 書く→書か<b>せる</b></td></tr>
<tr><td>2</td><td>bỏ る + <b>られる</b>: 食べ<b>られる</b></td><td>bỏ る + <b>させる</b>: 食べ<b>させる</b></td></tr>
<tr><td>3</td><td>する→<b>される</b>、くる→<b>こられる</b></td><td>する→<b>させる</b>、くる→<b>こさせる</b></td></tr></table>
<h3>Cách dùng</h3>
<ul><li><b>Bị động:</b> A は B <b>に</b> Vられる — <i>私は先生<b>に</b>ほめられました。</i> (Tôi được thầy khen)</li><li><b>Bị động gây phiền (被害):</b> <i>隣の人に足を踏まれました。</i> (bị giẫm chân)</li><li><b>Sai khiến:</b> A は B <b>に/を</b> Vさせる — <i>母は子どもに野菜を食べさせます。</i> (Mẹ bắt/cho con ăn rau)</li><li><b>Sai khiến bị động:</b> <i>上司に残業をさせられました。</i> (bị bắt làm thêm)</li></ul>
<div class="callout"><b>Lưu ý:</b> người thực hiện hành động đi với <b>に</b> (hoặc から/によって).</div>`,
    ex: [['私は先生にほめられました。', 'Tôi được thầy khen.', 'わたしはせんせいにほめられました。'], ['隣の人に足を踏まれました。', 'Tôi bị người bên cạnh giẫm vào chân.', 'となりのひとにあしをふまれました。'], ['母は子どもに野菜を食べさせます。', 'Mẹ bắt con ăn rau.', 'はははこどもにやさいをたべさせます。'], ['上司に残業をさせられました。', 'Tôi bị sếp bắt làm thêm giờ.', 'じょうしにざんぎょうをさせられました。']],
    quiz: [mcq('「書く」の受身形は？', ['書かれる', '書ける', '書かせる', '書きれる'], 0, 'Nhóm 1: a-dan + れる.'), mcq('「食べる」の使役形は？', ['食べられる', '食べさせる', '食べせる', '食べれる'], 1, 'Nhóm 2: bỏ る + させる.'), mcq('私は先生（　）ほめられました。', ['に', 'を', 'で', 'と'], 0, 'Người tác động trong câu bị động → <b>に</b>.'), mcq('母は子どもに野菜を（　）。', ['食べさせます', '食べられます', '食べせます', '食べます'], 0, 'Sai khiến: 食べ<b>させ</b>ます.'),
      mcq('「する」の受身形は？', ['される', 'させる', 'しられる', 'すれる'], 0, 'する → <b>される</b>.'), mcq('隣の人に足を（　）。', ['踏まれました', '踏みました', '踏ませました', '踏めました'], 0, 'Bị giẫm → 踏<b>まれ</b>ました.'), ord(['私は', '上司に', '残業を', 'させられました'], '私は上司に残業をさせられました', 'Sai khiến + bị động = させられる.')] });

  G.push({ id: 'j06', level: 2, title: 'そうだ・ようだ・らしい (phỏng đoán & truyền đạt)', sub: 'N4 · 7 câu',
    html: `<table><tr><th>Mẫu</th><th>Chia</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>～そうだ</b> (dáng vẻ)</td><td>Vます(bỏ ます) / Aい(bỏ い) / Aな + そうだ</td><td>trông có vẻ / sắp</td><td>雨が降り<b>そうだ</b>。おいし<b>そうだ</b>。</td></tr>
<tr><td><b>～そうだ</b> (truyền đạt)</td><td>thể thông thường + そうだ</td><td>nghe nói</td><td>明日は雨が降る<b>そうだ</b>。</td></tr>
<tr><td><b>～ようだ</b></td><td>thể thông thường + ようだ / Nの / Aな</td><td>có vẻ (phán đoán từ cảm nhận của bản thân)</td><td>彼は疲れている<b>ようだ</b>。</td></tr>
<tr><td><b>～らしい</b></td><td>thể thông thường + らしい</td><td>hình như (dựa vào thông tin nghe được)</td><td>田中さんは来月結婚する<b>らしい</b>。</td></tr></table>
<div class="callout warn">Ngoại lệ: いい→<b>よさそう</b>、ない→<b>なさそう</b>. ❌ おいしいそう → ✅ おいし<b>そう</b>.</div>`,
    ex: [['空が暗い。今にも雨が降りそうです。', 'Trời tối, sắp mưa đến nơi.', 'そらがくらい。いまにもあめがふりそうです。'], ['このケーキはおいしそうですね。', 'Cái bánh này trông ngon nhỉ.', ''], ['天気予報によると、明日は雨が降るそうです。', 'Theo dự báo thời tiết, mai nghe nói sẽ mưa.', ''], ['彼は疲れているようだ。', 'Anh ấy có vẻ mệt.', ''], ['田中さんは来月結婚するらしい。', 'Nghe nói/hình như Tanaka sẽ kết hôn tháng sau.', '']],
    quiz: [mcq('空が暗い。今にも雨が（　）です。', ['降りそう', '降るそう', '降ったそう', '降るよう'], 0, 'Dáng vẻ sắp xảy ra: Vます bỏ ます + そう.'), mcq('天気予報によると、明日は雨が（　）そうです。', ['降り', '降る', '降った', '降って'], 1, 'Truyền đạt: thể thông thường + そうです.'), mcq('「おいしい」＋そうだ →', ['おいしいそう', 'おいしそう', 'おいしくそう', 'おいしなそう'], 1, 'Aい bỏ い + そう.'), mcq('「よい」＋そうだ →', ['よいそう', 'よそう', 'よさそう', 'よくそう'], 2, 'Ngoại lệ: <b>よさそう</b>.'),
      mcq('彼は疲れている（　）。顔色が悪い。', ['ようだ', 'べきだ', 'ことだ', 'わけだ'], 0, 'Phán đoán từ quan sát → <b>ようだ</b>.'), mcq('友達の話では、田中さんは来月結婚する（　）。', ['らしい', 'そうにない', 'ようにする', 'ばかり'], 0, 'Dựa trên thông tin nghe được → <b>らしい</b>.'), ord(['雨が', '降りそうです', 'ね'], '雨が降りそうですね', 'Vます bỏ ます + そうです.')] });

  G.push({ id: 'j07', level: 3, title: 'ように・ために・ことにする・ことになる', sub: 'N3 · 8 câu',
    html: `<h3>1. ために vs ように (mục đích)</h3>
<table><tr><th>ために</th><th>ように</th></tr><tr><td>V<b>ý chí</b> của người nói (V辞書形)<br>N + <b>の</b> + ために</td><td>V khả năng / không ý chí / thể phủ định<br>mong muốn đạt trạng thái nào đó</td></tr>
<tr><td>日本へ留学する<b>ために</b>、お金を貯めています。<br>健康の<b>ために</b>、走っています。</td><td>日本語が話せる<b>ように</b>、練習しています。<br>忘れない<b>ように</b>、メモを取ります。</td></tr></table>
<h3>2. ことにする vs ことになる</h3>
<ul><li><b>～ことにする:</b> <b>mình tự quyết định</b>. <i>来月から禁煙することにしました。</i></li><li><b>～ことになる:</b> <b>được quyết định / quy định</b> (do hoàn cảnh/người khác). <i>来年、大阪に転勤することになりました。</i></li><li><b>～ことにしている:</b> thói quen tự đặt ra. <i>毎朝走ることにしている。</i></li></ul>
<div class="callout"><b>Mẹo:</b> trong thư xin việc/công bố cá nhân, hay dùng <i>～ことになりました</i> để nghe khiêm tốn, khách quan.</div>`,
    ex: [['日本語が話せるように、毎日練習しています。', 'Tôi luyện mỗi ngày để có thể nói tiếng Nhật.', ''], ['日本へ留学するために、お金を貯めています。', 'Tôi tiết kiệm tiền để du học Nhật.', ''], ['来月から禁煙することにしました。', 'Tôi đã quyết định bỏ thuốc từ tháng sau.', ''], ['会社の都合で、来年大阪に転勤することになりました。', 'Do công ty, năm sau tôi được điều chuyển đến Osaka.', '']],
    quiz: [mcq('日本語が話せる（　）、毎日練習しています。', ['ように', 'ために', 'ことに', 'そうに'], 0, 'Động từ khả năng 話せる → <b>ように</b>.'), mcq('日本へ留学する（　）、お金を貯めています。', ['ように', 'ために', 'ことに', 'ばかり'], 1, 'Hành động có ý chí → <b>ために</b>.'), mcq('忘れない（　）、メモを取ります。', ['ために', 'ように', 'ことに', 'わけに'], 1, 'Phủ định ない → <b>ように</b>.'), mcq('来月から禁煙する（　）しました。', ['ことに', 'ように', 'ために', 'そうに'], 0, 'Tự quyết định → ことにする.'),
      mcq('会社の都合で、来年大阪に転勤する（　）なりました。', ['ことに', 'ように', 'ために', 'わけに'], 0, 'Được quyết định bởi hoàn cảnh → ことになる.'), mcq('「毎朝走ることにしている」の意味は？', ['Tự đặt thói quen chạy mỗi sáng', 'Được quyết định bởi người khác', 'Có vẻ sẽ chạy', 'Chưa quyết định'], 0, 'ことにしている = thói quen tự đặt ra.'), mcq('健康の（　）、毎朝走っています。', ['ために', 'ように', 'ことに', 'ばかり'], 0, 'N + の + ために.'), ord(['試験に', '合格できる', 'ように', '頑張ります'], '試験に合格できるように頑張ります', 'Vできる + ように + …')] });

  G.push({ id: 'j08', level: 3, title: 'はずだ・わけだ・わけではない・わけがない', sub: 'N3 · 7 câu',
    html: `<table><tr><th>Mẫu</th><th>Ý nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>～はずだ</b></td><td>chắc là (suy đoán có căn cứ)</td><td>約束したから、来る<b>はず</b>です。</td></tr>
<tr><td><b>～はずがない</b></td><td>không thể nào</td><td>彼がそんなことをする<b>はずがない</b>。</td></tr>
<tr><td><b>～わけだ</b></td><td>thảo nào / vì vậy nên (kết luận hợp lý)</td><td>十年日本に住んでいた。上手な<b>わけ</b>だ。</td></tr>
<tr><td><b>～わけではない</b></td><td>không hẳn là (phủ định một phần)</td><td>肉が嫌いな<b>わけではない</b>。</td></tr>
<tr><td><b>～わけがない</b></td><td>không thể nào (mạnh)</td><td>こんな簡単な問題ができない<b>わけがない</b>。</td></tr></table>
<div class="callout"><b>Phân biệt:</b> はずだ = dự đoán về <i>tương lai/hiện tại</i> dựa vào thông tin; わけだ = <i>giải thích</i> lý do cho điều đã biết.</div>`,
    ex: [['約束したから、来るはずです。', 'Đã hẹn rồi nên chắc là sẽ đến.', ''], ['彼がそんなことをするはずがない。', 'Anh ấy không thể nào làm chuyện như vậy.', ''], ['十年住んでいたなら、上手なわけだ。', 'Sống mười năm thì thảo nào giỏi.', ''], ['高いからといって、品質が良いわけではない。', 'Đắt không có nghĩa là chất lượng tốt.', '']],
    quiz: [mcq('「彼が犯人のわけがない」の意味は？', ['Chắc chắn là thủ phạm', 'Không thể nào là thủ phạm', 'Hình như là thủ phạm', 'Nên là thủ phạm'], 1, '<b>わけがない</b> = không thể nào.'), mcq('授業は三時に終わる（　）だから、もうすぐ来るでしょう。', ['はず', 'わけ', 'べき', 'ところ'], 0, 'Suy đoán có căn cứ → <b>はず</b>.'), mcq('高いからといって、品質が良い（　）ではありません。', ['わけ', 'はず', 'べき', 'ばかり'], 0, '<b>わけではない</b> = không hẳn.'), mcq('A「彼は十年日本に住んでいたそうです」 B「ああ、だから日本語が上手な（　）ですね」', ['わけ', 'ところ', 'ばかり', 'ほど'], 0, 'Thảo nào → <b>わけだ</b>.'),
      mcq('私は肉が嫌いな（　）ではないが、あまり食べない。', ['わけ', 'はず', 'もの', 'ため'], 0, 'Không hẳn ghét → わけではない.'), mcq('こんな簡単な問題、できない（　）がない。', ['わけ', 'ところ', 'ばかり', 'ほど'], 0, 'できないわけがない = không thể nào không làm được.'), ord(['約束した', 'から', '来る', 'はずです'], '約束したから来るはずです', 'Vる + はずです.')] });

  G.push({ id: 'j09', level: 3, title: 'ところだ・ばかり・ながら・ば～ほど・ついでに', sub: 'N3 · 7 câu',
    html: `<h3>1. ～ところだ – giai đoạn của hành động</h3>
<table><tr><th>Dạng</th><th>Ý nghĩa</th><th>Ví dụ</th></tr><tr><td>Vる + ところだ</td><td>sắp…</td><td>今から出かける<b>ところ</b>です。</td></tr><tr><td>Vている + ところだ</td><td>đang…</td><td>今、ご飯を食べている<b>ところ</b>です。</td></tr><tr><td>Vた + ところだ</td><td>vừa mới… (ngay lúc này)</td><td>家を出た<b>ところ</b>です。</td></tr></table>
<h3>2. Vた + ばかり – vừa mới (cảm nhận chủ quan)</h3>
<p>彼は日本に来た<b>ばかり</b>で、まだ日本語が上手ではありません。 (khoảng thời gian có thể dài vài tuần)</p>
<h3>3. Khác</h3>
<ul><li><b>V1ます + ながら V2:</b> vừa… vừa… <i>音楽を聞きながら勉強します。</i></li><li><b>V1ば V1る ほど:</b> càng… càng… <i>練習すればするほど上手になります。</i></li><li><b>Nの/Vる + ついでに:</b> nhân tiện. <i>買い物のついでに郵便局に寄ります。</i></li></ul>`,
    ex: [['今、ご飯を食べているところです。', 'Bây giờ tôi đang ăn cơm.', ''], ['家を出たところです。', 'Tôi vừa mới ra khỏi nhà.', ''], ['彼は日本に来たばかりです。', 'Anh ấy vừa mới đến Nhật.', ''], ['練習すればするほど、上手になります。', 'Càng luyện tập càng giỏi.', ''], ['買い物のついでに、郵便局に寄ります。', 'Nhân tiện mua sắm, tôi ghé bưu điện.', '']],
    quiz: [mcq('今、ご飯を食べている（　）です。', ['ところ', 'ばかり', 'ばかりに', 'ほど'], 0, 'Đang làm → ている + ところ.'), mcq('彼は日本に来た（　）で、まだ日本語が上手ではありません。', ['ばかり', 'ところ', 'ほど', 'ながら'], 0, 'Vừa mới (chủ quan) → たばかり.'), mcq('今から出かける（　）です。', ['ところ', 'ばかり', 'ほど', 'ついで'], 0, 'Sắp làm → Vる + ところ.'), mcq('練習すれば（　）、上手になります。', ['するほど', 'するばかり', 'するところ', 'するのに'], 0, 'Vば + Vる + ほど.'),
      mcq('音楽を聞き（　）、勉強します。', ['ながら', 'たり', 'ところ', 'ばかり'], 0, 'Đồng thời → ～ながら.'), mcq('買い物の（　）に、郵便局に寄ります。', ['ついで', 'ところ', 'ばかり', 'ほど'], 0, 'Nhân tiện → ついでに.'), ord(['家を', '出た', 'ところ', 'です'], '家を出たところです', 'Vた + ところです.')] });

  G.push({ id: 'j10', level: 3, title: '敬語 – Kính ngữ (尊敬語・謙譲語・丁寧語)', sub: 'N3–N2 · 8 câu',
    html: `<p>Kính ngữ gồm 3 loại: <b>尊敬語</b> (nâng người đối diện lên), <b>謙譲語</b> (hạ mình xuống), <b>丁寧語</b> (lịch sự: です・ます).</p>
<table><tr><th>Từ gốc</th><th>尊敬語 (người trên)</th><th>謙譲語 (mình)</th></tr>
<tr><td>行く・来る・いる</td><td><b>いらっしゃる</b></td><td><b>参る</b> (まいる)、おる</td></tr>
<tr><td>言う</td><td><b>おっしゃる</b></td><td><b>申す・申し上げる</b></td></tr>
<tr><td>食べる・飲む</td><td><b>召し上がる</b></td><td><b>いただく</b></td></tr>
<tr><td>見る</td><td><b>ご覧になる</b></td><td><b>拝見する</b></td></tr>
<tr><td>する</td><td><b>なさる</b></td><td><b>いたす</b></td></tr>
<tr><td>訪問する・聞く</td><td>—</td><td><b>伺う</b> (うかがう)</td></tr>
<tr><td>知っている</td><td>ご存じだ</td><td>存じている</td></tr></table>
<h3>Công thức chung</h3>
<ul><li><b>尊敬:</b> <b>お＋Vます＋になる</b> (お待ちになる) · <b>Vれる/られる</b> (書かれる)</li><li><b>謙譲:</b> <b>お＋Vます＋する/いたす</b> (お持ちします) · <b>ご＋N＋する</b> (ご案内します)</li><li><b>依頼:</b> <b>お＋Vます＋ください</b> (お座りください)</li></ul>
<div class="callout warn">Không dùng 尊敬語 cho hành động của chính mình, và không dùng 謙譲語 cho người trên. ❌ 私は先生に「いらっしゃいます」→ ✅ 先生のお宅に<b>伺います</b>。</div>`,
    ex: [['先生はお茶を召し上がります。', 'Thầy dùng trà.', ''], ['明日、先生のお宅に伺います。', 'Ngày mai tôi đến thăm nhà thầy.', ''], ['私は田中と申します。', 'Tôi tên là Tanaka.', ''], ['こちらの資料を拝見します。', 'Tôi xin xem tài liệu này.', ''], ['こちらでお待ちください。', 'Xin vui lòng đợi ở đây.', '']],
    quiz: [mcq('先生はお茶を（　）。', ['召し上がります', 'いただきます', '申します', '拝見します'], 0, 'Người trên ăn/uống → <b>召し上がる</b>.'), mcq('私は明日、先生のお宅に（　）。', ['いらっしゃいます', '伺います', 'おっしゃいます', 'なさいます'], 1, 'Mình đến thăm → <b>伺う</b>.'), mcq('社長が「そう（　）」。', ['申しました', 'おっしゃいました', '伺いました', 'いたしました'], 1, 'Người trên nói → <b>おっしゃる</b>.'), mcq('私が資料を（　）。', ['ご覧になります', '拝見します', '召し上がります', 'いらっしゃいます'], 1, 'Mình xem → <b>拝見する</b>.'),
      mcq('お客様、こちらでお待ち（　）ください。', ['になって', 'して', 'なさって', 'いたして'], 0, 'お待ちになってください / お待ちください.'), mcq('私は田中と（　）。', ['申します', 'おっしゃいます', '言われます', '召し上がります'], 0, 'Mình nói tên → <b>申す</b>.'), mcq('部長は今、席に（　）か。', ['いらっしゃいます', 'おります', 'まいります', 'いたします'], 0, 'Người trên đang ở → <b>いらっしゃる</b>.'), ord(['私が', 'ご案内', 'いたします'], '私がご案内いたします', 'ご + N + いたします (謙譲).')] });
})();
