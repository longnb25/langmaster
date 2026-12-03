/* Test xếp lớp tiếng Anh: 15 câu, 3 câu mỗi cấp */
(function () {
  const { mcq, fill } = LM.Q; const P = LM.data.placement; const L = (n) => ({ level: n });
  P.push(
    mcq('She ___ to work by bus every day.', ['go', 'goes', 'is go', 'going'], 1, 'Thói quen → hiện tại đơn, ngôi she thêm -es.', L(1)),
    mcq('I ___ my homework yet.', ["didn't finish", "haven't finished", "don't finish", "wasn't finishing"], 1, '<i>yet</i> → hiện tại hoàn thành.', L(1)),
    mcq('There ___ some milk in the fridge.', ['are', 'is', 'were', 'be'], 1, 'milk không đếm được → is.', L(1)),
    mcq('If it rains tomorrow, we ___ at home.', ['stay', 'stayed', 'will stay', 'would stay'], 2, 'Điều kiện loại 1.', L(2)),
    mcq('You ___ smoke here. It is forbidden.', ["don't have to", "mustn't", "needn't", "shouldn't have"], 1, 'mustn\'t = cấm.', L(2)),
    mcq('This is the ___ film I have ever seen.', ['more good', 'better', 'best', 'most good'], 2, 'So sánh nhất của good: the best.', L(2)),
    mcq('If I ___ you, I would take the job.', ['am', 'was', 'were', 'will be'], 2, 'Điều kiện loại 2: were.', L(3)),
    mcq('The bridge ___ in 1990.', ['built', 'was built', 'has built', 'is building'], 1, 'Bị động quá khứ.', L(3)),
    mcq('I wish I ___ more time to study last month.', ['have', 'had', 'had had', 'would have'], 2, 'Ước quá khứ: had had.', L(3)),
    mcq('If she ___ the map, she wouldn\'t have got lost.', ['had checked', 'checked', 'would check', 'has checked'], 0, 'Loại 3: had + V3.', L(4)),
    mcq('He asked me where I ___ .', ['live', 'lived', 'do live', 'am living'], 1, 'Tường thuật: lùi thì, không đảo ngữ.', L(4)),
    mcq('She ___ have left already; her coat is gone.', ["can't", 'must', 'shouldn\'t', 'needn\'t'], 1, 'Suy đoán chắc chắn: must have + V3.', L(4)),
    mcq('___ I known about the delay, I would have left earlier.', ['If', 'Had', 'Have', 'Were'], 1, 'Đảo ngữ loại 3: Had I known.', L(5)),
    mcq('It is high time the government ___ action.', ['take', 'takes', 'took', 'will take'], 2, "It's high time + quá khứ đơn.", L(5)),
    mcq('Chọn câu mang văn phong học thuật phù hợp nhất:', ['Kids always waste time online.', 'Young people tend to spend considerable time online.', 'Everybody knows kids are lazy.', 'Online stuff is bad for kids, obviously.'], 1, 'Hedging: tend to, considerable.', L(5)),
  );
})();
