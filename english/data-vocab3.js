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

/* Họ từ nâng cao (Band 6.5–8) */
(function () {
  const mk = (id, level, title, sub, rows) => LM.addDeck({ id, level, title, sub, kind: 'vocab', cards: rows.map((r) => ({ f: r[0], r: r[1], b: r[2], ex: r[3] })) });

  mk('vwf3', 4, 'Họ từ 3: người & vật · danh từ ghép', 'Word family nâng cao · -er/-ee/-ant/-ist · N + N', [
    ['interviewer', 'n', 'người phỏng vấn', 'The interviewer asked difficult questions.'], ['interviewee', 'n', 'người được phỏng vấn', 'The interviewee seemed nervous.'], ['trainer', 'n', 'huấn luyện viên', 'My trainer is very strict.'], ['trainee', 'n', 'thực tập sinh, học viên', 'The trainees start work on Monday.'],
    ['participant', 'n', 'người tham gia', 'Each participant received a certificate.'], ['participation', 'n', 'sự tham gia', 'Participation in the survey is voluntary.'], ['inhabitant', 'n', 'cư dân', 'The town has 20,000 inhabitants.'], ['habitat', 'n', 'môi trường sống', 'Pandas are losing their habitat.'],
    ['critic', 'n', 'nhà phê bình', 'The critic praised the film.'], ['criticism', 'n', 'sự chỉ trích', 'The plan faced strong criticism.'], ['critical', 'adj', 'chỉ trích; quan trọng', 'Sleep is critical for good health.'], ['criticise', 'v', 'chỉ trích', 'Don\'t criticise others in public.'],
    ['produce', 'v', 'sản xuất', 'The factory produces cars.'], ['production', 'n', 'sự sản xuất, sản lượng', 'Production increased by 10%.'], ['productivity', 'n', 'năng suất', 'Breaks can improve productivity.'], ['productive', 'adj', 'năng suất, hiệu quả', 'I had a productive morning.'], ['unproductive', 'adj', 'không hiệu quả', 'Long meetings are often unproductive.'],
    ['convince', 'v', 'thuyết phục', 'She convinced me to stay.'], ['convincing', 'adj', 'thuyết phục (gây ra)', 'He gave a convincing argument.'], ['convinced', 'adj', 'tin chắc (cảm thấy)', 'I am convinced that he is right.'],
    ['compare', 'v', 'so sánh', 'Compare the two charts.'], ['comparison', 'n', 'sự so sánh', 'There is no comparison between them.'], ['comparable', 'adj', 'có thể so sánh, tương đương', 'Prices are comparable to last year.'], ['comparatively', 'adv', 'tương đối', 'The test was comparatively easy.'],
    ['supervise', 'v', 'giám sát', 'Teachers supervise the students.'], ['supervisor', 'n', 'người giám sát', 'Ask your supervisor for help.'], ['supervision', 'n', 'sự giám sát', 'Children need constant supervision.'],
    ['impress', 'v', 'gây ấn tượng', 'Her speech impressed everyone.'], ['impression', 'n', 'ấn tượng', 'First impressions are important.'], ['impressive', 'adj', 'ấn tượng', 'The results are impressive.'],
    ['energy consumption', 'n', 'mức tiêu thụ năng lượng', 'Energy consumption is rising.'], ['population growth', 'n', 'sự tăng dân số', 'Population growth is slowing down.'], ['job satisfaction', 'n', 'sự hài lòng trong công việc', 'Job satisfaction matters more than pay.'], ['labour shortage', 'n', 'sự thiếu lao động', 'There is a labour shortage in farming.'], ['traffic congestion', 'n', 'ùn tắc giao thông', 'Traffic congestion wastes time.'],
    ['time-consuming', 'adj', 'tốn thời gian', 'Writing by hand is time-consuming.'], ['long-term', 'adj', 'lâu dài', 'Smoking has long-term effects.'], ['well-paid', 'adj', 'được trả lương cao', 'She has a well-paid job.'], ['environmentally friendly', 'adj', 'thân thiện với môi trường', 'Bikes are environmentally friendly.'], ['increasingly', 'adv', 'ngày càng', 'Online learning is increasingly popular.'],
  ]);

  mk('vwf4', 5, 'Họ từ 4: học thuật Band 7 (AWL) – phần 1', 'sustain · prevail · deteriorate · justify · analyse…', [
    ['sustain', 'v', 'duy trì', 'We cannot sustain this growth.'], ['sustainable', 'adj', 'bền vững', 'Sustainable energy is the future.'], ['sustainability', 'n', 'tính bền vững', 'The firm focuses on sustainability.'], ['unsustainable', 'adj', 'không bền vững', 'This level of fishing is unsustainable.'],
    ['prevail', 'v', 'thịnh hành, chiếm ưu thế', 'Justice will prevail.'], ['prevalent', 'adj', 'phổ biến', 'Obesity is prevalent among children.'], ['prevalence', 'n', 'mức độ phổ biến', 'The prevalence of diabetes is rising.'],
    ['deteriorate', 'v', 'xấu đi', 'His health deteriorated quickly.'], ['deterioration', 'n', 'sự xuống cấp', 'There was a deterioration in air quality.'],
    ['justify', 'v', 'biện minh', 'Nothing can justify violence.'], ['justification', 'n', 'lý do chính đáng', 'There is no justification for it.'], ['justifiable', 'adj', 'có thể biện minh', 'His anger was justifiable.'], ['unjustified', 'adj', 'vô căn cứ', 'Their fears were unjustified.'],
    ['emphasise', 'v', 'nhấn mạnh', 'The teacher emphasised grammar.'], ['emphasis', 'n', 'sự nhấn mạnh', 'Schools place emphasis on exams.'], ['emphatic', 'adj', 'dứt khoát', 'He gave an emphatic answer.'],
    ['analyse', 'v', 'phân tích', 'Scientists analysed the samples.'], ['analysis', 'n', 'sự phân tích', 'A careful analysis is needed.'], ['analyst', 'n', 'nhà phân tích', 'The analyst predicted a fall.'], ['analytical', 'adj', 'có tính phân tích', 'She has strong analytical skills.'],
    ['signify', 'v', 'biểu thị', 'A red light signifies danger.'], ['significance', 'n', 'tầm quan trọng', 'Few understood the significance of the event.'], ['insignificant', 'adj', 'không đáng kể', 'The difference was insignificant.'],
    ['consume', 'v', 'tiêu thụ', 'Cars consume a lot of fuel.'], ['consumer', 'n', 'người tiêu dùng', 'Consumers want cheaper products.'], ['consumption', 'n', 'sự tiêu thụ', 'Meat consumption is falling.'],
    ['innovate', 'v', 'đổi mới', 'Companies must innovate to survive.'], ['innovation', 'n', 'sự đổi mới', 'Innovation drives growth.'], ['innovative', 'adj', 'sáng tạo, đột phá', 'They had an innovative idea.'],
    ['persuade', 'v', 'thuyết phục', 'He persuaded me to join.'], ['persuasive', 'adj', 'có sức thuyết phục', 'It was a persuasive essay.'], ['persuasion', 'n', 'sự thuyết phục', 'It took a lot of persuasion.'],
    ['hesitate', 'v', 'do dự', 'Don\'t hesitate to ask.'], ['hesitant', 'adj', 'ngập ngừng', 'She was hesitant to speak.'], ['hesitation', 'n', 'sự do dự', 'He agreed without hesitation.'],
    ['maintain', 'v', 'duy trì, bảo dưỡng', 'It is hard to maintain old buildings.'], ['maintenance', 'n', 'sự bảo dưỡng', 'The car needs regular maintenance.'],
  ]);

  mk('vwf5', 5, 'Họ từ 5: học thuật Band 7–8 (AWL) – phần 2', 'urbanise · globalise · afford · compel · diversify · reside…', [
    ['urban', 'adj', 'thuộc đô thị', 'Urban areas are crowded.'], ['urbanisation', 'n', 'đô thị hoá', 'Urbanisation creates housing problems.'], ['industrialisation', 'n', 'công nghiệp hoá', 'Industrialisation changed the economy.'], ['globalisation', 'n', 'toàn cầu hoá', 'Globalisation has benefits and drawbacks.'], ['globally', 'adv', 'trên toàn cầu', 'The brand is known globally.'],
    ['afford', 'v', 'đủ khả năng chi trả', 'Many people cannot afford a house.'], ['affordable', 'adj', 'giá phải chăng', 'We need more affordable housing.'], ['affordability', 'n', 'khả năng chi trả', 'Affordability is a major concern.'],
    ['accessible', 'adj', 'dễ tiếp cận', 'The building is accessible to wheelchairs.'], ['inaccessible', 'adj', 'không thể tiếp cận', 'The village is inaccessible in winter.'], ['accessibility', 'n', 'khả năng tiếp cận', 'Website accessibility matters.'],
    ['enforce', 'v', 'thi hành (luật)', 'Police enforce the law.'], ['enforcement', 'n', 'sự thi hành', 'Law enforcement must be stricter.'],
    ['compel', 'v', 'bắt buộc, ép', 'The rain compelled us to stay inside.'], ['compulsory', 'adj', 'bắt buộc', 'Education is compulsory until 16.'],
    ['diverse', 'adj', 'đa dạng', 'London is a diverse city.'], ['diversity', 'n', 'sự đa dạng', 'We celebrate cultural diversity.'], ['diversify', 'v', 'đa dạng hoá', 'Farmers should diversify their crops.'],
    ['reside', 'v', 'cư trú', 'He resides in Hanoi.'], ['resident', 'n', 'cư dân', 'Residents complained about the noise.'], ['residence', 'n', 'nơi cư trú', 'This is the president\'s residence.'], ['residential', 'adj', 'thuộc khu dân cư', 'It is a quiet residential area.'],
    ['exploit', 'v', 'khai thác, bóc lột', 'Some companies exploit workers.'], ['exploitation', 'n', 'sự bóc lột', 'Child labour is exploitation.'],
    ['accommodate', 'v', 'cung cấp chỗ, đáp ứng', 'The hall can accommodate 300 people.'], ['accommodation', 'n', 'chỗ ở', 'Students need cheap accommodation.'],
    ['decisive', 'adj', 'quyết đoán, quyết định', 'The government took decisive action.'], ['potential', 'adj', 'tiềm năng, tiềm tàng', 'This is a potential risk.'], ['potentially', 'adv', 'có khả năng', 'The disease is potentially fatal.'],
    ['widespread', 'adj', 'lan rộng', 'There is widespread concern about pollution.'], ['endangered', 'adj', 'có nguy cơ tuyệt chủng', 'Tigers are endangered.'], ['endanger', 'v', 'gây nguy hiểm', 'Pollution endangers wildlife.'],
    ['subsidy', 'n', 'trợ cấp', 'Farmers receive subsidies.'], ['subsidise', 'v', 'trợ cấp', 'The government subsidises public transport.'],
    ['recognise', 'v', 'công nhận, nhận ra', 'We recognise the problem.'], ['recognition', 'n', 'sự công nhận', 'She received recognition for her work.'],
    ['reluctant', 'adj', 'miễn cưỡng', 'He was reluctant to help.'], ['reluctance', 'n', 'sự miễn cưỡng', 'She showed reluctance to change.'],
  ]);
})();
