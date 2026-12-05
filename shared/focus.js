/* ⏱ Đồng hồ tập trung – nút nổi + popup, chỉnh phút, hết giờ thì rung (điện thoại) + chuông + nhấp nháy */
(function () {
  if (window.__focus) return; window.__focus = 1;
  const KEY = 'lm_focus_v1';
  const st = Object.assign({ min: 25, end: 0, left: 0, run: false, open: false, done: 0 }, JSON.parse(localStorage.getItem(KEY) || '{}'));
  const save = () => localStorage.setItem(KEY, JSON.stringify(st));
  const css = `
#fz-fab{position:fixed;right:18px;bottom:18px;z-index:60;display:flex;align-items:center;gap:8px;height:46px;padding:0 16px;border:1px solid rgba(var(--accRGB,22,163,98),.45);background:var(--card,#fff);color:var(--ink,#123);font:700 15px 'JetBrains Mono',monospace;cursor:pointer;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);box-shadow:0 8px 24px rgba(0,0,0,.14)}
#fz-fab.run{background:var(--acc,#16a362);color:#fff}
#fz-fab.ring{animation:fzshake .5s linear infinite;background:#e0464f;color:#fff}
#fz-pop{position:fixed;right:18px;bottom:74px;z-index:61;width:300px;max-width:calc(100vw - 24px);background:var(--card,#fff);color:var(--ink,#123);border:1px solid rgba(var(--accRGB,22,163,98),.4);padding:16px;box-shadow:0 18px 48px rgba(0,0,0,.22);clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px)}
#fz-pop[hidden]{display:none}
#fz-pop h4{margin:0 0 10px;font:700 13px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--acc,#16a362);display:flex;justify-content:space-between;align-items:center}
#fz-pop h4 button{border:0;background:none;font-size:18px;cursor:pointer;color:var(--mut,#678)}
#fz-time{font:700 52px/1 'JetBrains Mono',monospace;text-align:center;margin:6px 0 10px;letter-spacing:.02em}
#fz-bar{height:4px;background:rgba(var(--accRGB,22,163,98),.15);margin-bottom:12px}#fz-bar i{display:block;height:100%;background:var(--acc,#16a362);width:0}
.fz-pre{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.fz-pre button,.fz-row button{flex:1;min-width:0;padding:8px 6px;border:1px solid rgba(var(--accRGB,22,163,98),.35);background:transparent;color:inherit;font-family:inherit;font-weight:600;font-size:13px;cursor:pointer}
.fz-pre button.on{background:var(--acc,#16a362);color:#fff;border-color:transparent}
.fz-cus{display:flex;align-items:center;gap:8px;margin-bottom:12px;font-size:13px;color:var(--mut,#678)}
.fz-cus input{width:76px;padding:7px 8px;border:1px solid rgba(var(--accRGB,22,163,98),.35);background:transparent;color:var(--ink,#123);font:600 14px 'JetBrains Mono',monospace}
.fz-row{display:flex;gap:8px}.fz-row .go{background:var(--acc,#16a362);color:#fff;border-color:transparent}
.fz-note{font-size:12px;color:var(--mut,#678);margin-top:10px;text-align:center}
#fz-pop.ring #fz-time{color:#e0464f;animation:fzshake .5s linear infinite}
@keyframes fzshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px) rotate(-2deg)}75%{transform:translateX(4px) rotate(2deg)}}
@media(max-width:600px){#fz-fab{right:12px;bottom:12px;height:42px;padding:0 12px}#fz-pop{right:12px;bottom:62px}}`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  const fab = document.createElement('button'); fab.id = 'fz-fab'; fab.type = 'button'; fab.title = 'Đồng hồ tập trung';
  const pop = document.createElement('div'); pop.id = 'fz-pop'; pop.hidden = true;
  pop.innerHTML = `<h4><span>⏱ Tập trung</span><button type="button" data-fz="close" aria-label="Thu nhỏ">–</button></h4>
<div id="fz-time">25:00</div><div id="fz-bar"><i></i></div>
<div class="fz-pre">${[10, 15, 25, 45, 60].map((m) => `<button type="button" data-fz="pre" data-m="${m}">${m}′</button>`).join('')}</div>
<label class="fz-cus">Tự chỉnh: <input id="fz-in" type="number" min="1" max="240" step="1"> phút</label>
<div class="fz-row"><button type="button" class="go" data-fz="go">▶ Bắt đầu</button><button type="button" data-fz="reset">↺ Đặt lại</button></div>
<div class="fz-note" id="fz-note">Hết giờ: rung (điện thoại) + chuông + nhấp nháy</div>`;
  const mount = () => { const host = document.body || document.documentElement; if (!fab.isConnected) host.appendChild(fab); if (!pop.isConnected) host.appendChild(pop); }; mount(); // app dựng lại <body> khi khởi động → gắn lại nếu bị xoá
  const $ = (q) => pop.querySelector(q); const inp = $('#fz-in');
  const fmt = (ms) => { const t = Math.max(0, Math.ceil(ms / 1000)); const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), x = t % 60; return (h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(x).padStart(2, '0'); };
  const remain = () => (st.run ? st.end - Date.now() : st.left || st.min * 60000);
  let ringing = false, ac = null, beepT = 0;
  function beep() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      [0, .28, .56].forEach((d) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = 880; g.gain.setValueAtTime(.0001, ac.currentTime + d); g.gain.exponentialRampToValueAtTime(.35, ac.currentTime + d + .02); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d + .22); o.connect(g).connect(ac.destination); o.start(ac.currentTime + d); o.stop(ac.currentTime + d + .25); });
    } catch (e) {}
  }
  function ring() {
    ringing = true; st.run = false; st.left = 0; st.done++; save();
    if (navigator.vibrate) navigator.vibrate([400, 200, 400, 200, 800]);
    beep(); clearInterval(beepT); let n = 0; beepT = setInterval(() => { if (!ringing || ++n > 8) return clearInterval(beepT); beep(); if (navigator.vibrate) navigator.vibrate([300, 150, 300]); }, 1800);
    try { if (window.Notification && Notification.permission === 'granted') new Notification('⏱ Hết giờ tập trung!', { body: 'Nghỉ 5 phút rồi học tiếp nhé.' }); } catch (e) {}
    st.open = true; render();
  }
  function stopRing() { ringing = false; clearInterval(beepT); if (navigator.vibrate) navigator.vibrate(0); }
  function render() {
    const r = remain(); const txt = ringing ? '00:00' : fmt(r);
    $('#fz-time').textContent = txt; $('#fz-bar i').style.width = (ringing ? 100 : Math.min(100, 100 - (r / (st.min * 60000)) * 100)) + '%';
    fab.textContent = ringing ? '⏰ Hết giờ!' : st.run || st.left ? '⏱ ' + txt : '⏱';
    fab.className = ringing ? 'ring' : st.run ? 'run' : ''; pop.className = ringing ? 'ring' : ''; pop.hidden = !st.open;
    pop.querySelectorAll('[data-fz=pre]').forEach((b) => b.classList.toggle('on', +b.dataset.m === st.min));
    if (document.activeElement !== inp) inp.value = st.min;
    $('[data-fz=go]').textContent = ringing ? '✓ Tắt chuông' : st.run ? '⏸ Tạm dừng' : st.left ? '▶ Tiếp tục' : '▶ Bắt đầu';
    $('#fz-note').textContent = ringing ? 'Đã xong 1 phiên! Nghỉ ngắn rồi học tiếp.' : `Hôm nay: ${st.done} phiên · hết giờ sẽ rung + chuông`;
  }
  function setMin(m) { m = Math.max(1, Math.min(240, Math.round(+m || 25))); st.min = m; if (!st.run) st.left = 0; save(); render(); }
  pop.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fz]'); if (!b) return; const a = b.dataset.fz;
    if (a === 'close') { st.open = false; save(); render(); }
    else if (a === 'pre') { if (st.run) return; stopRing(); setMin(b.dataset.m); }
    else if (a === 'reset') { stopRing(); st.run = false; st.left = 0; save(); render(); }
    else if (a === 'go') {
      if (ringing) { stopRing(); render(); return; }
      if (st.run) { st.left = st.end - Date.now(); st.run = false; }
      else { if (window.Notification && Notification.permission === 'default') try { Notification.requestPermission(); } catch (er) {} beep.warm = 1; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume && ac.resume(); } catch (er) {} st.end = Date.now() + (st.left || st.min * 60000); st.run = true; st.left = 0; }
      save(); render();
    }
  });
  inp.addEventListener('change', () => { if (!st.run) setMin(inp.value); else inp.value = st.min; });
  inp.addEventListener('keydown', (e) => e.stopPropagation());
  fab.addEventListener('click', () => { if (ringing) { stopRing(); } st.open = !st.open || ringing; save(); render(); });
  // tick: cập nhật 4 lần/giây chỉ khi đang chạy
  setInterval(() => { if (!fab.isConnected || !pop.isConnected) { mount(); render(); } if (st.run) { if (st.end - Date.now() <= 0) ring(); else render(); } }, 250);
  if (st.run && st.end - Date.now() <= 0) ring(); else render();
})();
