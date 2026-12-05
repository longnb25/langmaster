/* Bộ từ: Họ từ (word family) – học cùng lúc danh / động / tính / trạng từ của một gốc */
(function () {
  const mk = (id, level, title, sub, rows) => LM.addDeck({ id, level, title, sub, kind: 'vocab', cards: rows.map((r) => ({ f: r[0], r: r[1], b: r[2], ex: r[3] })) });

  mk('vwf1', 2, 'Họ từ 1: thành công · phát triển · kinh tế', 'Word family · N / V / Adj / Adv', [
    ['succeed', 'v', 'thành công', 'She succeeded in passing the exam.'], ['success', 'n', 'sự thành công', 'Hard work is the key to success.'], ['successful', 'adj', 'thành công', 'He is a successful lawyer.'], ['successfully', 'adv', 'một cách thành công', 'The rocket was launched successfully.'],
    ['develop', 'v', 'phát triển', 'Children develop quickly.'], ['development', 'n', 'sự phát triển', 'Economic development is important.'], ['developed', 'adj', 'phát triển (nước)', 'Japan is a developed country.'], ['developing', 'adj', 'đang phát triển', 'Vietnam is a developing country.'],
    ['economy', 'n', 'nền kinh tế', 'The economy is growing.'], ['economic', 'adj', 'thuộc kinh tế', 'There was an economic crisis.'], ['economical', 'adj', 'tiết kiệm', 'This car is economical.'], ['economist', 'n', 'nhà kinh tế học', 'The economist predicted a recession.'], ['economically', 'adv', 'về mặt kinh tế', 'The region is economically weak.'],
    ['compete', 'v', 'cạnh tranh', 'Small shops cannot compete with supermarkets.'], ['competition', 'n', 'sự cạnh tranh, cuộc thi', 'She won the singing competition.'], ['competitive', 'adj', 'cạnh tranh', 'The job market is very competitive.'], ['competitor', 'n', 'đối thủ', 'Our main competitor lowered its prices.'],
    ['respond', 'v', 'đáp lại', 'He did not respond to my email.'], ['response', 'n', 'sự phản hồi', 'I am still waiting for a response.'], ['responsible', 'adj', 'chịu trách nhiệm', 'Who is responsible for this mistake?'], ['responsibility', 'n', 'trách nhiệm', 'Protecting the environment is our responsibility.'], ['irresponsible', 'adj', 'vô trách nhiệm', 'It was irresponsible of him to leave.'],
    ['depend', 'v', 'phụ thuộc', 'It depends on the weather.'], ['dependent', 'adj', 'phụ thuộc', 'Many people are dependent on their phones.'], ['independent', 'adj', 'độc lập', 'She became financially independent.'], ['independence', 'n', 'sự độc lập', 'Teenagers want more independence.'],
    ['employ', 'v', 'thuê, tuyển dụng', 'The company employs 500 people.'], ['employer', 'n', 'người chủ, nhà tuyển dụng', 'My employer pays me well.'], ['employee', 'n', 'nhân viên', 'Each employee has a uniform.'], ['employment', 'n', 'việc làm', 'Finding employment is not easy.'], ['unemployment', 'n', 'nạn thất nghiệp', 'Unemployment has fallen this year.'], ['unemployed', 'adj', 'thất nghiệp', 'He has been unemployed for months.'],
    ['benefit', 'n', 'lợi ích', 'Exercise has many benefits.'], ['beneficial', 'adj', 'có lợi', 'Fresh air is beneficial to health.'],
    ['vary', 'v', 'thay đổi, khác nhau', 'Prices vary from shop to shop.'], ['variety', 'n', 'sự đa dạng', 'There is a wide variety of food.'], ['various', 'adj', 'khác nhau, nhiều loại', 'We discussed various topics.'],
  ]);

  mk('vwf2', 3, 'Họ từ 2: sáng tạo · ô nhiễm · bảo vệ · cảm xúc', 'Word family · tiền tố phủ định · cặp dễ nhầm', [
    ['create', 'v', 'tạo ra', 'The company created new jobs.'], ['creation', 'n', 'sự tạo ra', 'The creation of the website took a month.'], ['creative', 'adj', 'sáng tạo', 'She is a very creative designer.'], ['creativity', 'n', 'khả năng sáng tạo', 'Schools should encourage creativity.'],
    ['pollute', 'v', 'gây ô nhiễm', 'Factories pollute the river.'], ['pollution', 'n', 'sự ô nhiễm', 'Air pollution is a serious problem.'], ['polluted', 'adj', 'bị ô nhiễm', 'The lake is heavily polluted.'], ['pollutant', 'n', 'chất gây ô nhiễm', 'Cars release many pollutants.'],
    ['protect', 'v', 'bảo vệ', 'We must protect endangered animals.'], ['protection', 'n', 'sự bảo vệ', 'Sunscreen gives protection from the sun.'], ['protective', 'adj', 'bảo hộ, che chở', 'Wear protective glasses.'],
    ['inform', 'v', 'thông báo', 'Please inform us of any changes.'], ['information', 'n', 'thông tin', 'I need more information.'], ['informative', 'adj', 'bổ ích, nhiều thông tin', 'The lecture was very informative.'],
    ['strong', 'adj', 'mạnh', 'He is very strong.'], ['strength', 'n', 'sức mạnh, điểm mạnh', 'Patience is one of her strengths.'], ['strengthen', 'v', 'củng cố', 'Exercise strengthens your muscles.'],
    ['wide', 'adj', 'rộng', 'The river is very wide.'], ['width', 'n', 'chiều rộng', 'Measure the width of the room.'], ['widen', 'v', 'mở rộng', 'They plan to widen the road.'], ['widely', 'adv', 'rộng rãi', 'English is widely used.'],
    ['short', 'adj', 'ngắn, thiếu', 'We are short of time.'], ['shortage', 'n', 'sự thiếu hụt', 'There is a water shortage.'], ['shortly', 'adv', 'chẳng bao lâu nữa', 'The train will arrive shortly.'],
    ['anxious', 'adj', 'lo âu', 'She felt anxious before the exam.'], ['anxiety', 'n', 'sự lo âu', 'Exams can cause anxiety.'],
    ['convenient', 'adj', 'tiện lợi', 'Online shopping is convenient.'], ['convenience', 'n', 'sự tiện lợi', 'Please reply at your convenience.'], ['inconvenient', 'adj', 'bất tiện', 'Sorry for the inconvenient time.'],
    ['considerate', 'adj', 'chu đáo', 'It was considerate of you to call.'], ['considerable', 'adj', 'đáng kể', 'He spent a considerable amount of money.'],
    ['sensitive', 'adj', 'nhạy cảm', 'Her skin is very sensitive.'], ['sensible', 'adj', 'hợp lý, khôn ngoan', 'That is a sensible decision.'],
    ['respectful', 'adj', 'lễ phép, tôn trọng', 'Be respectful to older people.'], ['respectable', 'adj', 'đáng kính', 'He comes from a respectable family.'],
    ['industrial', 'adj', 'thuộc công nghiệp', 'This is an industrial area.'], ['industrious', 'adj', 'cần cù', 'She is an industrious student.'],
    ['illegal', 'adj', 'bất hợp pháp', 'Parking here is illegal.'], ['irregular', 'adj', 'bất quy tắc, không đều', '"Go" is an irregular verb.'], ['impatient', 'adj', 'thiếu kiên nhẫn', 'Don\'t be so impatient.'], ['dishonest', 'adj', 'không trung thực', 'It is dishonest to cheat.'], ['misunderstand', 'v', 'hiểu lầm', 'Please don\'t misunderstand me.'], ['renewable', 'adj', 'có thể tái tạo', 'Solar power is renewable energy.'], ['overpopulated', 'adj', 'quá đông dân', 'Many cities are overpopulated.'],
  ]);
})();
