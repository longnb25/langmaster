/* Ngữ pháp tiếng Nhật – phần 4 (j21–j25): cấu trúc hay ra trong JLPT N3–N2 */
(function () {
  const G = LM.data.grammar;

  G.push({ id: 'j21', level: 3, title: '接続詞 – Từ nối câu: しかし・ところが・そのため・つまり・ただし…', sub: 'Đọc hiểu & 文法 (文の文法2) luôn có',
    html: `<p>Trong JLPT, câu hỏi <b>chọn từ nối</b> xuất hiện ở cả phần 文法 (文章の文法) và 読解. Hãy nhớ <b>chức năng</b> của từng nhóm, không dịch từng từ.</p>
<table><tr><th>Chức năng</th><th>Từ nối</th><th>Ví dụ</th></tr>
<tr><td>Nghịch (trái mong đợi)</td><td><b>しかし・だが・けれども</b> (trung tính) · <b>ところが</b> (bất ngờ, chỉ dùng cho sự việc đã xảy ra) · <b>それなのに</b> (bất mãn) · <b>にもかかわらず</b></td><td>急いだ。<b>ところが</b>、電車は出た後だった。</td></tr>
<tr><td>Thuận (kết quả)</td><td><b>だから・それで</b> (khẩu ngữ) · <b>そのため・したがって・よって</b> (văn viết)</td><td>雪が降った。<b>そのため</b>、電車が遅れた。</td></tr>
<tr><td>Thêm vào</td><td><b>それに・そのうえ・しかも・また・さらに</b></td><td>安い。<b>しかも</b>おいしい。</td></tr>
<tr><td>Diễn đạt lại / tóm lại</td><td><b>つまり・すなわち・要するに</b></td><td>母の兄、<b>つまり</b>おじだ。</td></tr>
<tr><td>Ví dụ</td><td><b>例えば</b></td><td></td></tr>
<tr><td>Bổ sung điều kiện / ghi chú</td><td><b>ただし</b> (ngoại lệ, điều kiện) · <b>なお</b> (thông tin thêm)</td><td>入場無料。<b>ただし</b>、子どもは保護者同伴。</td></tr>
<tr><td>Lựa chọn</td><td><b>または・あるいは・それとも</b> (câu hỏi)</td><td>コーヒー<b>それとも</b>紅茶？</td></tr>
<tr><td>Chuyển chủ đề</td><td><b>ところで・さて</b></td><td></td></tr>
<tr><td>Lý do (đứng sau)</td><td><b>なぜなら(～からだ)</b></td><td><b>なぜなら</b>、時間がないからだ。</td></tr></table>
<div class="callout warn">⚠ <b>ところが</b> không dùng cho ý chí/mệnh lệnh của người nói ở vế sau. ⚠ <b>それとも</b> chỉ dùng trong câu hỏi lựa chọn. ⚠ <b>なぜなら</b> thường đi với <b>～からだ / ～ためだ</b> ở cuối câu.</div>`,
    ex: [['急いで駅へ行った。ところが、電車はもう出ていた。', 'Tôi vội ra ga. Thế nhưng tàu đã chạy mất rồi.'], ['大雪が降った。そのため、学校が休みになった。', 'Tuyết rơi dày. Vì thế trường được nghỉ.'], ['この店は安い。しかも、おいしい。', 'Quán này rẻ. Hơn nữa lại ngon.'], ['父の妹、つまり私のおばです。', 'Em gái của bố, tức là cô tôi.'], ['参加は自由です。ただし、申し込みが必要です。', 'Tham gia tự do. Tuy nhiên cần đăng ký.'], ['コーヒーにしますか。それとも、紅茶にしますか。', 'Bạn dùng cà phê hay trà?']], quiz: [] });

  G.push({ id: 'j22', level: 3, title: '～ばかりか・～だけでなく・～うえ(に)・～はもちろん・～さえ', sub: 'Thêm ý & mức độ (không những… mà còn)',
    html: `<h3>1. Không những… mà còn…</h3>
<table><tr><th>Mẫu</th><th>Nối với</th><th>Sắc thái</th></tr>
<tr><td><b>～ばかりか / ～ばかりでなく</b></td><td>V/イA普通形・ナA な・N</td><td>văn viết, vế sau thường mạnh hơn (～も/～まで/～さえ)</td></tr>
<tr><td><b>～だけでなく</b></td><td>như trên</td><td>trung tính, khẩu ngữ</td></tr>
<tr><td><b>～うえ(に)</b></td><td>V/イA普通形・ナA な/である・N の/である</td><td>thêm điều <b>cùng chiều</b> (tốt + tốt / xấu + xấu)</td></tr>
<tr><td><b>～はもちろん / ～はもとより</b></td><td>N</td><td>A là đương nhiên, ngay cả B cũng…</td></tr></table>
<p><i>彼は英語<b>ばかりか</b>中国語<b>も</b>話せる。</i> · <i>この部屋は広い<b>うえに</b>、日当たりもいい。</i> · <i>漢字<b>はもちろん</b>、ひらがな<b>も</b>書けない。</i></p>
<h3>2. Ngay cả… (mức độ cực đoan)</h3>
<ul><li><b>N(＋助詞)＋さえ</b> = ngay cả: <i>子ども<b>さえ</b>知っている。</i></li>
<li><b>～さえ～ば</b> = chỉ cần… là: <i>お金<b>さえ</b>あれ<b>ば</b>、何でもできる。</i> · <i>薬を飲み<b>さえ</b>すれ<b>ば</b>治る。</i></li>
<li><b>～すら</b> (văn viết) ≈ さえ · <b>～まで</b> = đến cả (vượt quá mong đợi).</li></ul>
<div class="callout warn">⚠ <b>うえに</b> không dùng khi hai vế ngược chiều (tốt + xấu) → dùng <b>が・けれど</b>. ⚠ Sau <b>ばかりか</b> không dùng câu mệnh lệnh/ý chí.</div>`,
    ex: [['彼は英語ばかりか、フランス語も話せる。', 'Anh ấy không những nói được tiếng Anh mà còn cả tiếng Pháp.'], ['この店は安いうえに、サービスもいい。', 'Quán này đã rẻ lại còn phục vụ tốt.'], ['日本人はもちろん、外国人にも人気がある。', 'Không chỉ người Nhật mà người nước ngoài cũng thích.'], ['忙しくて、昼ご飯を食べる時間さえない。', 'Bận đến mức không có cả thời gian ăn trưa.'], ['お金さえあれば、旅行に行ける。', 'Chỉ cần có tiền là đi du lịch được.']], quiz: [] });

  G.push({ id: 'j23', level: 4, title: '～につれて・～にしたがって・～とともに・～に応じて・～次第', sub: 'Thay đổi theo & tương ứng',
    html: `<h3>1. Thay đổi song song (càng… càng…)</h3>
<table><tr><th>Mẫu</th><th>Nối với</th><th>Ghi chú</th></tr>
<tr><td><b>～につれて</b></td><td>V辞書形・N</td><td>hai sự thay đổi tự nhiên đi cùng nhau</td></tr>
<tr><td><b>～にしたがって</b></td><td>V辞書形・N</td><td>như につれて; còn nghĩa “theo (chỉ thị, quy tắc)”</td></tr>
<tr><td><b>～とともに</b></td><td>V辞書形・N</td><td>cùng với (thay đổi / cùng lúc / cùng ai)</td></tr>
<tr><td><b>～に伴って</b></td><td>V辞書形＋の・N</td><td>văn viết, kéo theo</td></tr></table>
<p><i>年をとる<b>につれて</b>、体力が落ちる。</i> · <i>規則<b>にしたがって</b>、ごみを出す。</i> · <i>人口の増加<b>に伴って</b>、住宅問題が深刻になった。</i></p>
<div class="callout warn">⚠ Vế trước và vế sau của <b>につれて</b> đều phải là <b>sự thay đổi</b>: ❌ <i>年をとるにつれて、旅行した。</i></div>
<h3>2. Tương ứng / tuỳ theo</h3>
<ul><li><b>N＋に応じて</b> = tương ứng với: <i>収入<b>に応じて</b>税金が決まる。</i></li>
<li><b>N＋によって</b> = tuỳ theo (khác nhau): <i>国<b>によって</b>習慣が違う。</i></li>
<li><b>N / Vます＋次第</b> = tuỳ vào / ngay khi: <i>結果<b>次第で</b>決める。</i> · <i>着き<b>次第</b>、連絡します。</i></li></ul>`,
    ex: [['年をとるにつれて、体が弱くなる。', 'Càng có tuổi, cơ thể càng yếu đi.'], ['上に行くにしたがって、気温が下がる。', 'Càng lên cao nhiệt độ càng giảm.'], ['時代とともに、言葉も変わる。', 'Cùng với thời đại, ngôn ngữ cũng thay đổi.'], ['予算に応じて、プランを選んでください。', 'Hãy chọn gói phù hợp với ngân sách.'], ['国によって、文化が違う。', 'Tuỳ quốc gia mà văn hoá khác nhau.'], ['駅に着き次第、電話します。', 'Đến ga là tôi gọi ngay.']], quiz: [] });

  G.push({ id: 'j24', level: 4, title: '～しかない・～ほかない・～ないことはない・～ずに済む・～までもない・～とは限らない', sub: 'Phủ định đặc biệt & lựa chọn duy nhất',
    html: `<table><tr><th>Mẫu</th><th>Nối với</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td><b>～しかない / ～ほかない / ～よりほかない</b></td><td>V辞書形</td><td>chỉ còn cách</td><td>電車がないから、歩く<b>しかない</b>。</td></tr>
<tr><td><b>～ないことはない / ～ないこともない</b></td><td>Vない・イAくない・ナAでない</td><td>không phải là không (có thể, nhưng…)</td></tr>
<tr><td><b>～ずに済む / ～ないで済む</b></td><td>Vない(する→せず)</td><td>khỏi phải, không cần… mà xong</td><td>友達が貸してくれたので、買わ<b>ずに済んだ</b>。</td></tr>
<tr><td><b>～までもない</b></td><td>V辞書形</td><td>không cần thiết đến mức</td><td>言う<b>までもなく</b>、健康は大切だ。</td></tr>
<tr><td><b>～とは限らない</b></td><td>普通形</td><td>không hẳn, chưa chắc</td><td>高い物がいい<b>とは限らない</b>。</td></tr>
<tr><td><b>～どころか</b></td><td>普通形 (ナA/N: ×だ)</td><td>chẳng những không… mà ngược lại</td><td>休む<b>どころか</b>、寝る時間もない。</td></tr>
<tr><td><b>～ことはない</b></td><td>V辞書形</td><td>không cần phải</td><td>心配する<b>ことはない</b>。</td></tr></table>
<div class="callout warn">⚠ <b>する → せずに済む</b> (không phải しずに). ⚠ <b>しかない</b> đứng sau động từ thể từ điển: ❌ 歩いたしかない.</div>`,
    ex: [['終電に乗り遅れたので、タクシーで帰るしかない。', 'Lỡ chuyến tàu cuối nên chỉ còn cách về bằng taxi.'], ['刺身は食べられないことはないが、あまり好きではない。', 'Không phải không ăn được sashimi, nhưng không thích lắm.'], ['近いので、バスに乗らずに済んだ。', 'Gần nên khỏi phải đi xe buýt.'], ['言うまでもなく、時間は大切だ。', 'Không cần phải nói, thời gian rất quý.'], ['値段が高いからといって、品質がいいとは限らない。', 'Đắt không hẳn là chất lượng tốt.'], ['雨はやむどころか、ますます強くなった。', 'Mưa chẳng những không tạnh mà còn to hơn.']], quiz: [] });

  G.push({ id: 'j25', level: 4, title: '～わりに・～にしては・～だけあって・～からには・～以上(は)・～だけに', sub: 'Đánh giá & lập luận',
    html: `<h3>1. So với… thì (khác dự đoán)</h3>
<ul><li><b>～わりに(は)</b> (普通形・ナAな・Nの): <i>この店は値段の<b>わりに</b>おいしい。</i> (khen hoặc chê đều được)</li>
<li><b>～にしては</b> (普通形・N, không dùng với ナA な): <i>初めて<b>にしては</b>上手だ。</i> (tiêu chuẩn cụ thể của người/vật đó)</li></ul>
<h3>2. Đúng là… (xứng đáng)</h3>
<p><b>～だけあって / ～だけのことはある</b>: <i>プロ<b>だけあって</b>、うまい。</i> · <b>～だけに</b>: chính vì… nên càng: <i>期待していた<b>だけに</b>、がっかりした。</i></p>
<h3>3. Đã… thì phải… (quyết tâm / nghĩa vụ)</h3>
<table><tr><th>Mẫu</th><th>Nối với</th><th>Vế sau</th></tr>
<tr><td><b>～からには</b></td><td>普通形 (ナA/N: である)</td><td>ý chí, nghĩa vụ: ～たい / ～つもりだ / ～べきだ / ～なければならない</td></tr>
<tr><td><b>～以上(は)</b></td><td>như trên</td><td>như trên (văn trang trọng hơn)</td></tr>
<tr><td><b>～上は</b></td><td>V辞書形/た形</td><td>văn viết</td></tr></table>
<p><i>約束した<b>からには</b>、守らなければならない。</i> · <i>学生である<b>以上</b>、勉強するべきだ。</i></p>
<div class="callout warn">⚠ Vế sau của <b>からには / 以上</b> phải là ý chí, nghĩa vụ hoặc phán đoán của người nói, không dùng câu tả sự thật trung tính.</div>`,
    ex: [['この料理は安いわりに、量が多い。', 'Món này rẻ mà lượng lại nhiều.'], ['初めてにしては、上手に書けている。', 'Lần đầu mà viết khá đấy.'], ['さすがプロだけあって、説明が分かりやすい。', 'Đúng là dân chuyên nghiệp, giải thích dễ hiểu.'], ['やると決めたからには、最後までやる。', 'Đã quyết làm thì làm đến cùng.'], ['引き受けた以上、責任を持たなければならない。', 'Đã nhận thì phải có trách nhiệm.'], ['楽しみにしていただけに、中止は残念だ。', 'Chính vì mong đợi nên huỷ thì càng tiếc.']], quiz: [] });
})();
