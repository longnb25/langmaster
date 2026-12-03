/* LangMaster UI: khung, điều hướng, tổng quan, lộ trình, phân tích, sổ lỗi, cài đặt */
(function () {
  'use strict';
  const LM = window.LM; const { $, $$, esc } = LM; const S = LM.S;
  const routeOf = (sk) => (sk === 'vocab' ? 'cards' : sk);
  LM.routeOf = routeOf;
  LM.spk = (text, lang) => '<button class="spk" data-act="say" data-t="' + esc(text) + '"' + (lang ? ' data-lang="' + lang + '"' : '') + ' title="Nghe">🔊</button>';
  LM.actions.say = (el) => LM.tts.speak(el.dataset.t, { lang: el.dataset.lang || LM.cfg.lang });
  LM.go = (h) => { location.hash = h; };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]'); if (!t) return;
    const f = LM.actions[t.dataset.act]; if (f) { f(t, e); }
  });

  /* ---------- shell ---------- */
  LM.boot = async function (cfg) {
    LM.cfg = cfg; document.body.classList.toggle('jp', !!cfg.jp);
    document.title = cfg.name;
    await LM.Store.init(cfg.id);
    document.documentElement.dataset.theme = S().settings.theme || 'light';
    const nav = cfg.nav.map((n) => n.sep ? '<div class="sep">' + n.sep + '</div>' : '<a href="#/' + n.id + '" data-nav="' + n.id + '"><span class="ic">' + n.ic + '</span>' + n.t + '</a>').join('');
    document.body.innerHTML = '<div class="app"><aside class="side" id="side"><div class="brand"><div class="logo">' + cfg.logo + '</div><div>' + cfg.name + '<div class="muted small" style="font-weight:500">' + cfg.tag + '</div></div></div><nav class="nav" id="nav">' + nav + '</nav><div class="side-foot" id="sfoot"></div></aside><main class="main"><header class="top"><button class="btn sm burger" data-act="burger">☰</button><div class="grow"><b id="ttl"></b></div><span class="chip warn" id="stk"></span><a class="btn sm" href="../index.html">🏠 Trang chủ</a><button class="btn sm" data-act="theme" title="Sáng/Tối">🌓</button></header><div id="view"></div></main></div>';
    LM.actions.burger = () => $('#side').classList.toggle('open');
    LM.actions.theme = () => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark'; S().settings.theme = d.dataset.theme; LM.Store.save(); };
    addEventListener('hashchange', LM.route);
    LM.route();
  };
  LM.refreshChrome = () => {
    const st = LM.streak(); const el = $('#stk'); if (el) el.textContent = '🔥 ' + st + ' ngày';
    const day = LM.dayDiff(S().startDate, LM.today()) + 1; const f = $('#sfoot');
    if (f) f.innerHTML = 'Ngày <b>' + day + '</b>/365 · Tuần <b>' + Math.min(52, Math.ceil(day / 7)) + '</b>/52<div class="prog mt" style="margin-top:6px"><i style="width:' + Math.min(100, (day / 365) * 100) + '%"></i></div>';
  };
  LM.route = () => {
    if (LM.syncMine) LM.syncMine();
    LM.tts.stop(); if (LM.cleanup) { try { LM.cleanup(); } catch (e) {} LM.cleanup = null; }
    const parts = (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/').map(decodeURIComponent);
    const name = parts[0]; const root = $('#view'); $('#side').classList.remove('open');
    $$('#nav a').forEach((a) => a.classList.toggle('on', a.dataset.nav === name));
    const n = LM.cfg.nav.find((x) => x.id === name); $('#ttl').textContent = n ? n.t : '';
    LM.refreshChrome();
    const v = LM.views[name];
    if (v) { root.innerHTML = ''; try { v(parts.slice(1), root); } catch (e) { root.innerHTML = '<div class="card"><h2>Lỗi hiển thị</h2><pre>' + esc(e.stack || e) + '</pre></div>'; console.error(e); } }
    else root.innerHTML = '<div class="card">Không tìm thấy trang.</div>';
    window.scrollTo(0, 0);
  };

  /* ---------- helpers ---------- */
  const lvBadge = (l) => '<span class="chip">' + LM.lvLabel(l) + '</span>';
  LM.lvBadge = lvBadge;
  const estimate = () => LM.cfg.estimate();
  function weekdayIdx() { return (new Date().getDay() + 6) % 7; }
  LM.currentWeek = () => Math.min(52, Math.max(1, Math.ceil((LM.dayDiff(S().startDate, LM.today()) + 1) / 7)));

  function planTasks() {
    const cfg = LM.cfg; const sk = cfg.dayPlan[weekdayIdx()]; const tasks = [];
    sk.forEach((k) => {
      if (k === 'mock') { tasks.push({ k, icon: '📝', t: 'Đề thi mini / tổng ôn tuần', s: 'Đo lại trình độ & lưu kết quả', href: '#/mock' }); return; }
      if (k === 'vocab') { const due = dueCount(); tasks.push({ k, icon: cfg.icons.vocab, t: cfg.skillNames.vocab + ' (SRS)', s: due ? due + ' thẻ đến hạn ôn + thẻ mới' : 'Học thẻ mới hôm nay', href: '#/cards' }); return; }
      if (k === 'review') { const n = Object.keys(S().mistakes).length; tasks.push({ k, icon: '🧯', t: 'Ôn sổ lỗi sai', s: n ? n + ' câu cần luyện lại' : 'Chưa có lỗi nào – tuyệt!', href: '#/mistakes' }); return; }
      const r = LM.recommend(k); if (!r) return;
      tasks.push({ k, icon: cfg.icons[k], t: cfg.skillNames[k] + ': ' + r.title, s: 'Gợi ý theo cấp hiện tại · ' + lvBadge(r.level).replace(/<[^>]+>/g, ''), href: '#/' + routeOf(k) + '/' + r.id });
    });
    return tasks;
  }
  function dueCount() {
    let n = 0; LM.data.cards.forEach((d) => d.cards.forEach((c, i) => { const id = LM.cid(d, i); const x = S().srs[id]; if (x && x.due <= LM.today()) n++; }));
    return n;
  }
  LM.dueCount = dueCount;

  /* ---------- Dashboard ---------- */
  LM.views.dashboard = (p, root) => {
    const cfg = LM.cfg; const s = S(); const day = LM.dayDiff(s.startDate, LM.today()) + 1; const wk = LM.currentWeek();
    const tasks = planTasks(); const doneN = tasks.filter((t) => LM.doneToday(t.k === 'mock' ? 'mock' : t.k)).length;
    const d7 = Array.from({ length: 7 }, (_, i) => (s.daily[LM.addDays(LM.today(), -i)] || { sec: 0 }).sec).reduce((a, b) => a + b, 0);
    const todaySec = (s.daily[LM.today()] || { sec: 0 }).sec;
    const mon = roadmapWeek(wk);
    // heatmap
    const base = new Date(); base.setHours(0, 0, 0, 0); const off = (base.getDay() + 6) % 7; base.setDate(base.getDate() - off - 13 * 7);
    let heat = ''; for (let i = 0; i < 14 * 7; i++) { const d = new Date(base); d.setDate(base.getDate() + i); const k = LM.dstr(d); if (k > LM.today()) { heat += '<i style="visibility:hidden"></i>'; continue; } const x = s.daily[k]; const sec = x ? x.sec : 0; const l = !x ? '' : sec >= 3600 ? 'l4' : sec >= 1800 ? 'l3' : sec >= 600 ? 'l2' : x.n || sec ? 'l1' : ''; heat += '<i class="' + l + '" title="' + k + ': ' + Math.round(sec / 60) + ' phút"></i>'; }
    const bars = cfg.skills.map((k) => { const l = LM.level(k); const acc = LM.skillAcc(k); return '<div class="bar-row"><div>' + cfg.icons[k] + ' ' + cfg.skillNames[k] + '</div><div class="prog"><i style="width:' + (l / LM.maxLv()) * 100 + '%"></i></div><div class="small"><b>' + LM.lvLabel(l) + '</b>' + (acc != null ? ' · ' + Math.round(acc * 100) + '%' : '') + '</div></div>'; }).join('');
    const weak = LM.weakTags().filter((w) => w.pct < 0.7).slice(0, 3);
    const gl = LM.data.grammar.reduce((m, g) => ((m[g.id] = g.title), m), {});
    root.innerHTML = `
    <div class="hero"><div class="row between"><div><h1>${cfg.greet()}</h1><p>Ngày <b>${day}</b>/365 · Tuần <b>${wk}</b>/52 · Mục tiêu: <b>${cfg.goal}</b></p><p class="small" style="margin-top:8px">📌 Tuần này: ${mon ? mon.text : ''}</p></div>
    <div class="row"><a class="btn pri" href="#/${tasks[0] ? tasks[0].href.slice(2) : 'roadmap'}">▶ Bắt đầu bài hôm nay</a>${s.placed ? '' : '<a class="btn" href="#/placement">🎯 Test xếp lớp</a>'}</div></div></div>
    <div class="grid g4 mt">
      <div class="card stat"><b>🔥 ${LM.streak()}</b><span>ngày liên tiếp</span></div>
      <div class="card stat"><b>${Math.round(todaySec / 60)}′</b><span>học hôm nay · 7 ngày: ${(d7 / 3600).toFixed(1)}h (mục tiêu ${cfg.weeklyHours}h)</span></div>
      <div class="card stat"><b>${estimate()}</b><span>trình độ ước lượng hiện tại</span></div>
      <div class="card stat"><b>${dueCount()}</b><span>thẻ từ đến hạn ôn</span></div>
    </div>
    <div class="grid g2 mt">
      <div class="card"><div class="row between"><h2>📅 Việc hôm nay (${doneN}/${tasks.length})</h2><span class="chip">${['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'][weekdayIdx()]}</span></div>
        <div class="grid" style="gap:10px">${tasks.map((t) => `<a class="task ${LM.doneToday(t.k) ? 'done' : ''}" href="${t.href}" style="color:inherit"><div class="ck">${LM.doneToday(t.k) ? '✓' : ''}</div><div style="flex:1"><div style="font-weight:650">${t.icon} ${esc(t.t)}</div><div class="muted small">${esc(t.s)}</div></div><span>›</span></a>`).join('')}</div>
        <p class="muted small mt">Bài gợi ý tự đổi theo cấp độ của bạn: làm tốt (≥80% hai lần liên tiếp) → lên cấp; sai nhiều → hạ nhẹ để củng cố.</p></div>
      <div class="card"><h2>📈 Cấp độ từng kỹ năng</h2>${bars}
        ${weak.length ? '<div class="callout warn"><b>Điểm yếu cần ôn:</b><br>' + weak.map((w) => '• ' + esc(gl[w.tag] || w.tag) + ' (' + Math.round(w.pct * 100) + '%)').join('<br>') + '<br><a href="#/analysis">Xem phân tích chi tiết →</a></div>' : '<p class="muted small">Làm vài bài để mình phân tích điểm yếu của bạn.</p>'}</div>
    </div>
    <div class="card mt"><h2>🗓️ Lịch học 14 tuần gần nhất</h2><div style="overflow:auto"><div class="heat">${heat}</div></div></div>`;
  };

  /* ---------- Roadmap ---------- */
  function roadmapWeek(n) { let c = 0; for (const m of LM.cfg.roadmap) for (const w of m.weeks) { c++; if (c === n) return { text: w, month: m }; } return null; }
  LM.views.roadmap = (p, root) => {
    const cfg = LM.cfg; const cur = LM.currentWeek(); let c = 0;
    const months = cfg.roadmap.map((m, mi) => {
      const first = c + 1; const rows = m.weeks.map((w) => { c++; const st = c < cur ? 'past' : c === cur ? 'cur' : ''; return '<div class="week ' + st + '"><div class="row between"><b>Tuần ' + c + (c === cur ? ' · 👈 bạn đang ở đây' : '') + '</b><span class="chip ' + (c < cur ? 'ok' : c === cur ? '' : 'gray') + '">' + (c < cur ? 'đã qua' : c === cur ? 'hiện tại' : 'sắp tới') + '</span></div><div>' + w + '</div></div>'; }).join('');
      const open = cur >= first && cur <= c;
      return '<details class="month" ' + (open ? 'open' : '') + '><summary>Tháng ' + (mi + 1) + ' · ' + m.name + ' <span class="chip">' + LM.lvLabel(m.lv) + '</span> <span class="muted small">(tuần ' + first + '–' + c + ')</span></summary><p class="muted"><b>Mục tiêu:</b> ' + m.goal + '</p>' + rows + '<div class="callout ok"><b>Cột mốc cuối tháng:</b> ' + m.milestone + ' <a href="#/mock">→ Làm đề thi thử</a></div></details>';
    }).join('');
    const plan = cfg.dayPlan.map((d, i) => '<tr><td><b>' + ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][i] + '</b></td><td>' + d.map((k) => (k === 'mock' ? '📝 Đề thi mini' : k === 'review' ? '🧯 Ôn lỗi sai' : cfg.icons[k] + ' ' + cfg.skillNames[k])).join(' · ') + '</td></tr>').join('');
    root.innerHTML = `<h1>🗺️ Lộ trình 52 tuần</h1><p class="muted">${cfg.roadmapIntro}</p>
    <div class="grid g2"><div class="card"><h2>⏱️ Nhịp học mỗi tuần (khoảng ${cfg.weeklyHours} giờ)</h2><table class="tbl">${plan}</table><p class="muted small">Mỗi ngày 60–90 phút. Phần "Việc hôm nay" ở Tổng quan sẽ tự chọn bài đúng cấp độ của bạn.</p></div>
    <div class="card"><h2>🎯 Nguyên tắc để đạt mục tiêu</h2><ul>${cfg.principles.map((x) => '<li>' + x + '</li>').join('')}</ul></div></div>
    <div class="mt2">${months}</div>`;
  };

  /* ---------- Placement ---------- */
  LM.views.placement = (p, root) => {
    const bank = LM.data.placement; const items = bank.map((q) => Object.assign({}, q));
    root.innerHTML = '<h1>🎯 Test xếp lớp</h1><p class="muted">' + items.length + ' câu từ dễ đến khó. Cứ làm hết sức, không biết thì đoán – kết quả dùng để chọn cấp độ bắt đầu cho bạn (có thể tự điều chỉnh sau). Không tra từ điển nhé!</p><div id="qz"></div>';
    LM.quiz($('#qz'), { items, mode: 'all', skill: 'placement', ref: 'placement', title: 'Test xếp lớp', noRecord: true, noMistake: true, onDone(res) {
      const byL = {}; res.details.forEach((d) => { const l = d.item.level || 1; byL[l] = byL[l] || [0, 0]; byL[l][1]++; if (d.ok) byL[l][0]++; });
      let lv = 1; for (let l = 1; l <= LM.maxLv(); l++) { const b = byL[l]; if (b && b[0] / b[1] >= 0.6) lv = l; else break; }
      const s = S(); s.startLevel = lv; s.placed = true; LM.cfg.skills.forEach((k) => (s.lv[k] = lv)); LM.Store.save(true);
      $('#qz').insertAdjacentHTML('beforeend', '<div class="callout ok mt"><b>Kết quả xếp lớp: cấp ' + LM.lvLabel(lv) + '</b> – ' + esc(LM.cfg.levels[lv - 1].name) + '.<br>Mình đã đặt cấp bắt đầu cho mọi kỹ năng. <a href="#/dashboard">Về Tổng quan →</a></div>');
    } });
  };

  /* ---------- Mistakes ---------- */
  LM.views.mistakes = (p, root) => {
    const m = Object.values(S().mistakes).sort((a, b) => b.last - a.last);
    if (!m.length) { root.innerHTML = '<h1>🧯 Sổ lỗi sai</h1><div class="card center"><h2>Chưa có lỗi nào 🎉</h2><p class="muted">Mỗi câu làm sai sẽ tự vào đây. Làm đúng 2 lần liên tiếp thì câu đó được gỡ khỏi sổ.</p></div>'; return; }
    root.innerHTML = '<h1>🧯 Sổ lỗi sai (' + m.length + ')</h1><div class="row mb"><button class="btn pri" data-act="mistake-run">▶ Luyện lại ' + Math.min(10, m.length) + ' câu</button><button class="btn" data-act="mistake-clear">Xoá hết</button></div><div class="card">' + m.slice(0, 60).map((x) => '<div class="q"><div class="qt">' + esc(x.item.q) + '</div><div class="small"><span class="chip bad">sai ' + x.wrong + ' lần</span> <span class="chip gray">' + esc(x.title || x.tag || '') + '</span></div><div class="why ok mt"><b>Đáp án:</b> ' + esc(LM.answerText(x.item)) + (x.item.why ? '<br>' + x.item.why : '') + '</div></div>').join('') + '</div>';
    LM.actions['mistake-run'] = () => { root.innerHTML = '<h1>🧯 Luyện lại lỗi sai</h1><div id="qz"></div>'; LM.quiz($('#qz'), { items: LM.pick(m.map((x) => Object.assign({}, x.item, { tag: x.tag, _title: x.title })), 10), mode: 'step', skill: 'review', ref: 'mistakes', title: 'Sổ lỗi sai', noRecord: true, onDone() { LM.markDay('review'); } }); };
    LM.actions['mistake-clear'] = () => { if (confirm('Xoá toàn bộ sổ lỗi?')) { S().mistakes = {}; LM.Store.save(); LM.route(); } };
  };

  /* ---------- Analysis ---------- */
  function spark(vals, w = 160, h = 34) {
    if (vals.length < 2) return '<span class="muted small">chưa đủ dữ liệu</span>';
    const pts = vals.map((v, i) => (i / (vals.length - 1)) * (w - 6) + 3 + ',' + (h - 3 - v * (h - 6))).join(' ');
    return '<svg width="' + w + '" height="' + h + '"><polyline points="' + pts + '" fill="none" stroke="var(--acc)" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  }
  LM.views.analysis = (p, root) => {
    const cfg = LM.cfg; const s = S(); const at = s.attempts;
    if (!at.length && !s.writing.length) { root.innerHTML = '<h1>📊 Phân tích</h1><div class="card center"><h2>Chưa có dữ liệu</h2><p class="muted">Hãy hoàn thành vài bài rồi quay lại – mình sẽ phân tích điểm mạnh/yếu và đề xuất lộ trình nâng cấp.</p><a class="btn pri" href="#/dashboard">Về Tổng quan</a></div>'; return; }
    const rows = cfg.skills.map((k) => { const a = at.filter((x) => x.skill === k); const last = a.slice(-10).map((x) => (x.total ? x.score / x.total : 0)); const acc = LM.skillAcc(k, 10); const l = LM.level(k); const need = acc == null ? '—' : acc >= 0.85 ? '<span class="chip ok">Sẵn sàng lên cấp</span>' : acc >= 0.65 ? '<span class="chip">Ổn định</span>' : '<span class="chip bad">Cần củng cố</span>'; return '<tr><td>' + cfg.icons[k] + ' <b>' + cfg.skillNames[k] + '</b></td><td>' + LM.lvLabel(l) + '</td><td>' + a.length + '</td><td>' + (acc == null ? '—' : Math.round(acc * 100) + '%') + '</td><td>' + spark(last) + '</td><td>' + need + '</td></tr>'; }).join('');
    const gl = LM.data.grammar.reduce((m, g) => ((m[g.id] = g), m), {});
    const weak = LM.weakTags(2).slice(0, 8);
    const wrows = weak.map((w) => { const g = gl[w.tag]; return '<tr><td>' + esc(g ? g.title : w.tag) + '</td><td>' + w.ok + '/' + w.n + '</td><td><div class="prog"><i style="width:' + w.pct * 100 + '%"></i></div></td><td>' + (g ? '<a class="btn sm" href="#/grammar/' + g.id + '">Ôn lại</a>' : '') + '</td></tr>'; }).join('');
    const advice = cfg.advice(); const wr = s.writing.slice(-6); const sp = s.speaking.slice(-6);
    const wtrend = wr.length ? '<tr><td>✍️ Bài viết gần đây</td><td>' + wr.map((x) => (x.stats.words || x.stats.chars) + (cfg.jp ? ' chữ' : ' từ')).join(' → ') + '</td></tr><tr><td>Điểm ước lượng</td><td>' + wr.map((x) => x.est || '–').join(' → ') + '</td></tr>' : '';
    const strend = sp.length ? '<tr><td>🎤 Nói gần đây</td><td>' + sp.map((x) => x.label).join(' → ') + '</td></tr>' : '';
    const lvl = s.levelLog.slice(-8).reverse().map((x) => '<li>' + new Date(x.t).toLocaleDateString('vi-VN') + ' – ' + cfg.skillNames[x.skill] + ': ' + LM.lvLabel(x.from) + ' → <b>' + LM.lvLabel(x.to) + '</b> ' + (x.to > x.from ? '⬆️' : '⬇️') + '</li>').join('');
    const mocks = s.mocks.slice(-6).reverse().map((m) => '<tr><td>' + new Date(m.t).toLocaleDateString('vi-VN') + '</td><td>' + esc(m.name) + '</td><td>' + esc(m.summary) + '</td></tr>').join('');
    root.innerHTML = `<h1>📊 Phân tích & đề xuất nâng cấp</h1>
    <div class="grid g2"><div class="card"><h2>🧭 Nhận xét của mình</h2>${advice.map((a) => '<div class="fb ' + a[0] + '"><div>' + a[1] + '</div></div>').join('')}</div>
    <div class="card"><h2>🔬 Kỹ năng yếu nhất</h2>${wrows ? '<table class="tbl"><tr><th>Chủ điểm</th><th>Đúng</th><th></th><th></th></tr>' + wrows + '</table>' : '<p class="muted">Chưa đủ dữ liệu theo chủ điểm (cần ≥2 câu mỗi chủ điểm).</p>'}</div></div>
    <div class="card mt"><h2>📚 Theo từng kỹ năng</h2><div style="overflow:auto"><table class="tbl"><tr><th>Kỹ năng</th><th>Cấp</th><th>Số bài</th><th>Đúng (10 bài gần nhất)</th><th>Xu hướng</th><th>Đánh giá</th></tr>${rows}</table></div></div>
    <div class="grid g2 mt"><div class="card"><h2>🏆 Lịch sử lên/xuống cấp</h2>${lvl ? '<ul>' + lvl + '</ul>' : '<p class="muted">Chưa có thay đổi cấp độ.</p>'}${wtrend || strend ? '<table class="tbl mt">' + wtrend + strend + '</table>' : ''}</div>
    <div class="card"><h2>📝 Kết quả đề thi thử</h2>${mocks ? '<table class="tbl"><tr><th>Ngày</th><th>Đề</th><th>Kết quả</th></tr>' + mocks + '</table>' : '<p class="muted">Chưa làm đề thi thử nào. <a href="#/mock">Làm ngay →</a></p>'}</div></div>`;
  };

  /* ---------- Settings ---------- */
  LM.views.settings = (p, root) => {
    const s = S(); const voices = LM.tts.list(LM.cfg.lang);
    root.innerHTML = `<h1>⚙️ Cài đặt & sao lưu</h1>
    <div class="grid g2"><div class="card"><h2>💾 Dữ liệu của bạn</h2>
      <p>Tiến độ lưu trong trình duyệt ${LM.Store.serverOk ? 'và <b>tự ghi ra file</b> <code>userdata/' + LM.Store.id + '.json</code> (đang chạy bằng start.bat ✅)' : '<span class="chip warn">chưa bật server – chỉ lưu trong trình duyệt</span><br><span class="small muted">Chạy <code>start.bat</code> để có file sao lưu tự động trong thư mục userdata.</span>'}</p>
      <div class="row"><button class="btn pri" data-act="exp">⬇️ Xuất file JSON</button><label class="btn">⬆️ Nhập file<input type="file" id="imp" accept=".json" hidden></label><button class="btn bad" data-act="rst">Xoá tất cả</button></div></div>
    <div class="card"><h2>🔊 Giọng đọc & luyện nói</h2>
      <p>Số giọng đọc tìm thấy cho <b>${LM.cfg.lang}</b>: <b>${voices.length}</b> ${voices.length ? '(' + esc(voices.slice(0, 3).map((v) => v.name).join(', ')) + ')' : '<span class="chip bad">chưa có – cài thêm giọng trong Windows Settings → Time & Language → Speech</span>'}</p>
      <p>Nhận diện giọng nói (luyện nói): ${LM.rec.ok() ? '<span class="chip ok">Hỗ trợ</span>' : '<span class="chip bad">Không hỗ trợ – dùng Chrome hoặc Edge</span>'}</p>
      <label>Tốc độ đọc: <b id="rv">${s.settings.rate}</b></label><br><input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${s.settings.rate}">
      <div class="row mt"><button class="btn" data-act="say" data-t="${esc(LM.cfg.testSentence)}">🔊 Nghe thử</button></div></div></div>
    <div class="card mt"><h2>🎓 Học tập</h2><div class="row">
      <label>Thẻ mới mỗi ngày <input type="number" id="npd" min="0" max="60" value="${s.settings.newPerDay}" style="width:80px"></label>
      <label>Ngày bắt đầu lộ trình <input type="date" id="sd" value="${s.startDate}"></label>
      <label>Cấp bắt đầu <select id="sl">${LM.cfg.levels.map((l, i) => '<option value="' + (i + 1) + '" ' + (s.startLevel === i + 1 ? 'selected' : '') + '>' + l.short + ' – ' + l.name + '</option>').join('')}</select></label>
      <button class="btn" data-act="applyst">Áp dụng cấp cho mọi kỹ năng</button></div></div>`;
    LM.actions.exp = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([LM.Store.exportJSON()], { type: 'application/json' })); a.download = 'langmaster-' + LM.Store.id + '-' + LM.today() + '.json'; a.click(); };
    LM.actions.rst = () => { if (confirm('Xoá toàn bộ tiến độ? Không thể hoàn tác.') && confirm('Chắc chắn chứ?')) { LM.Store.reset(); LM.toast('Đã xoá'); LM.go('#/dashboard'); LM.route(); } };
    LM.actions.applyst = () => { const l = +$('#sl').value; s.startLevel = l; LM.cfg.skills.forEach((k) => (s.lv[k] = l)); LM.Store.save(); LM.toast('Đã đặt cấp ' + LM.lvLabel(l)); };
    $('#imp').onchange = (e) => { const f = e.target.files[0]; if (!f) return; f.text().then((t) => { try { LM.Store.importJSON(t); LM.toast('Đã nhập dữ liệu'); LM.route(); } catch (er) { alert(er.message); } }); };
    $('#rate').oninput = (e) => { s.settings.rate = +e.target.value; $('#rv').textContent = e.target.value; LM.Store.save(); };
    $('#npd').onchange = (e) => { s.settings.newPerDay = +e.target.value; LM.Store.save(); };
    $('#sd').onchange = (e) => { s.startDate = e.target.value; LM.Store.save(); };
  };
})();
