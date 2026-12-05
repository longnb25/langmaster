/* Lá rơi nhẹ (canvas) – nhiều lớp chiều sâu, nhiều độ trong suốt, không chặn thao tác */
(function () {
  if (window.__leaves) return; window.__leaves = 1;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = document.createElement('canvas'); cv.id = 'leaf-layer'; cv.setAttribute('aria-hidden', 'true');
  document.documentElement.appendChild(cv);
  var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5), leaves = [], raf = 0, last = 0;
  var jp = /japanese/i.test(location.pathname);
  var GREENS = [['#a8e6bd', '#4fbf86'], ['#c4efa8', '#6cc46b'], ['#9fe0cf', '#3fae95'], ['#b7ecc9', '#58c38c'], ['#d6f5b0', '#8fd45f']];
  var SAKURA = [['#ffd3e0', '#f08fb0'], ['#ffe3c4', '#f2b077']];
  function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function mk(initial) {
    var z = Math.random(); // 0 = xa, 1 = gần
    var sak = jp && Math.random() < .42; var pal = sak ? SAKURA[(Math.random() * SAKURA.length) | 0] : GREENS[(Math.random() * GREENS.length) | 0];
    var s = 7 + z * 17;
    return { x: Math.random() * W, y: initial ? Math.random() * H : -40 - Math.random() * 100, s: s, vy: 16 + z * 34 + Math.random() * 10, ph: Math.random() * 6.28, sw: 14 + z * 46, fq: .4 + Math.random() * .8,
      r: Math.random() * 6.28, vr: (Math.random() - .5) * 1.5, c: pal, a: .16 + z * .34 + Math.random() * .12, sak: sak, tilt: Math.random() * 6.28 };
  }
  function count() { return Math.max(10, Math.min(22, Math.round(W / 70))); }
  function init() { size(); leaves = []; for (var i = 0, n = count(); i < n; i++) leaves.push(mk(true)); }
  function shape(p) {
    var s = p.s; ctx.beginPath();
    if (p.sak) { ctx.moveTo(0, -s * .62); ctx.bezierCurveTo(s * .75, -s * .75, s * .8, s * .5, 0, s * .62); ctx.bezierCurveTo(-s * .8, s * .5, -s * .75, -s * .75, 0, -s * .62); ctx.moveTo(0, -s * .62); ctx.lineTo(0, -s * .3); }
    else { ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .8, -s * .55, s * .8, s * .55, 0, s); ctx.bezierCurveTo(-s * .8, s * .55, -s * .8, -s * .55, 0, -s); }
  }
  function draw(p, x) {
    ctx.save(); ctx.translate(x, p.y); ctx.rotate(p.r); ctx.scale(1, .55 + .45 * Math.abs(Math.cos(p.tilt)));
    var g = ctx.createLinearGradient(0, -p.s, 0, p.s); g.addColorStop(0, p.c[0]); g.addColorStop(1, p.c[1]);
    ctx.globalAlpha = p.a; ctx.fillStyle = g; shape(p); ctx.fill();
    if (!p.sak) { ctx.globalAlpha = p.a * .9; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(0, -p.s * .88); ctx.lineTo(0, p.s * .9); ctx.stroke(); }
    ctx.restore();
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (t - last < 32) return; // ~30 fps là đủ mượt cho lá rơi, nhẹ CPU/GPU
    var dt = Math.min(.08, (t - last) / 1000 || .033); last = t; ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < leaves.length; i++) {
      var p = leaves[i]; p.y += p.vy * dt; p.ph += p.fq * dt; p.r += p.vr * dt; p.tilt += p.fq * .9 * dt;
      if (p.y > H + 40) { leaves[i] = mk(false); continue; }
      draw(p, p.x + Math.sin(p.ph) * p.sw);
    }
  }
  function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { size(); var n = count(); while (leaves.length < n) leaves.push(mk(true)); leaves.length = n; }, 150); });
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  init(); start();
})();
