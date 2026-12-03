/* Colour story: the hero's colour lens carries on down the page as ONE scroll-driven brush stroke.
   It sweeps across each section title (revealing it in white on the hero palette), turns in the
   margin, runs down to the next title and sweeps back. Painted with the hero's own soft radial dabs
   on canvas, one canvas per section, and only the canvas the brush is in gets redrawn. */
(function () {
  'use strict';
  var cs = document.getElementById('cs');
  if (!cs) return;
  var beats = [].slice.call(cs.querySelectorAll('.beat'));
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLS = ['#8b6be8', '#4b8be8', '#e8734b', '#0b8a82', '#4b8be8', '#8b6be8', '#e8734b'];
  var FONT = '"Plus Jakarta Sans", system-ui, sans-serif';
  var NS = 'http://www.w3.org/2000/svg';

  var G = null; /* geometry of the current build */

  function dab(R, dpr) { /* the hero's stamp: alpha .9 at the centre, .6 at 55%, 0 at the rim */
    var c = document.createElement('canvas'), s = Math.ceil(R * 2 * dpr);
    c.width = c.height = s;
    var x = c.getContext('2d'), g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(0,0,0,.9)'); g.addColorStop(.55, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, s, s);
    return c;
  }

  function build() {
    if (G) G.cvs.forEach(function (c) { c.el.remove(); });
    var W = cs.clientWidth, MOB = W < 760, dpr = Math.min(window.devicePixelRatio || 1, MOB ? 2 : 1.5);
    var fs = Math.max(64, Math.min(170, W * (MOB ? .19 : .118)));
    var band = fs * 1.5;
    cs.style.setProperty('--band', band + 'px');
    var sw = fs * 1.5, R = sw / 2, r = MOB ? fs * .9 : fs * 1.1;
    var xL = MOB ? -fs * .3 : fs * .55, xR = MOB ? W + fs * .3 : W - fs * .55;
    cs.style.setProperty('--lane', Math.round(MOB ? R - fs * .3 + 8 : xL + R + 12) + 'px'); /* content keeps clear of the brush's turning lane */
    var csTop = cs.getBoundingClientRect().top + scrollY;
    var T = beats.map(function (b) { return b.getBoundingClientRect().top + scrollY - csTop + band / 2; });
    var H = cs.offsetHeight;

    /* path: sweep, turn in the margin, run down, turn, sweep back */
    var k = .5523, x = -R, d = 'M' + x + ' ' + T[0], sweeps = [];
    var tp = document.createElementNS(NS, 'path'), sv = document.createElementNS(NS, 'svg');
    sv.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden'); sv.appendChild(tp); document.body.appendChild(sv);
    function len() { tp.setAttribute('d', d); return tp.getTotalLength(); }
    T.forEach(function (ty, i) {
      var dir = i % 2 ? -1 : 1, last = i === T.length - 1;
      var xe = last ? (dir > 0 ? W + R : -R) : (dir > 0 ? xR - r : xL + r), dx = xe - x;
      var a0 = len();
      d += ' C' + (x + dx * .33) + ' ' + (ty - fs * .09) + ' ' + (x + dx * .67) + ' ' + (ty + fs * .09) + ' ' + xe + ' ' + ty;
      sweeps.push({ a0: a0, a1: len(), y: ty });
      x = xe;
      if (last) return;
      var lx = dir > 0 ? xR : xL, ny = T[i + 1];
      d += ' C' + (xe + dir * r * k) + ' ' + ty + ' ' + lx + ' ' + (ty + r * (1 - k)) + ' ' + lx + ' ' + (ty + r);
      d += ' L' + lx + ' ' + (ny - r);
      d += ' C' + lx + ' ' + (ny - r * (1 - k)) + ' ' + (lx - dir * r * k) + ' ' + ny + ' ' + (lx - dir * r) + ' ' + ny;
      x = lx - dir * r;
    });
    var total = len(), STEP = MOB ? 6 : 8, pts = [];
    for (var L = 0; L <= total; L += STEP) { var p = tp.getPointAtLength(L); pts.push([p.x, p.y, L]); }
    sv.remove();

    /* one canvas per section: from just above its title to just above the next */
    var cvs = beats.map(function (b, i) {
      var y0 = Math.max(0, Math.round(T[i] - band * .5 - R)), y1 = i < beats.length - 1 ? Math.round(T[i + 1] - band * .5 - R) : Math.ceil(H); /* whole pixels, so neighbouring canvases meet without a hairline */
      var el = document.createElement('canvas'); el.className = 'paint'; el.setAttribute('aria-hidden', 'true');
      el.style.top = y0 + 'px'; el.style.height = (y1 - y0) + 'px';
      cs.insertBefore(el, cs.firstChild);
      var mine = pts.filter(function (q) { return q[1] > y0 - R && q[1] < y1 + R; });
      return { el: el, ctx: null, y0: y0, y1: y1, pts: mine, lo: mine.length ? mine[0][2] : 0, hi: mine.length ? mine[mine.length - 1][2] : 0, live: false, drawnL: -1 };
    });

    G = { W: W, H: H, MOB: MOB, dpr: dpr, fs: fs, R: R, T: T, sweeps: sweeps, total: total, cvs: cvs, dab: dab(R, dpr), curL: -1 };
    upd(true);
  }

  function paint(c, L) {
    var g = G, x = c.ctx, dpr = g.dpr, R = g.R;
    x.setTransform(dpr, 0, 0, dpr, 0, -c.y0 * dpr);
    x.globalCompositeOperation = 'source-over';
    x.clearRect(0, c.y0, g.W, c.y1 - c.y0);
    for (var i = 0; i < c.pts.length; i++) { var q = c.pts[i]; if (q[2] > L) break; x.drawImage(g.dab, q[0] - R, q[1] - R, R * 2, R * 2); }
    /* colour through the brush */
    x.globalCompositeOperation = 'source-in';
    x.fillStyle = '#0b8a82'; x.fillRect(0, c.y0, g.W, c.y1 - c.y0);
    x.globalCompositeOperation = 'source-atop'; /* the rest of the colour only lands where the brush has painted */
    var Rg = Math.max(g.W * .42, 320);
    g.T.forEach(function (ty, i) {
      [[.12, -.5], [.5, .3], [.88, -.2], [.3, 1.4], [.75, 1.6]].forEach(function (p, j) {
        var cx = g.W * p[0], cy = ty + p[1] * g.fs * 1.6, col = COLS[(i * 2 + j) % COLS.length];
        if (cy + Rg < c.y0 || cy - Rg > c.y1) return; /* every canvas sees the same colour field, so there are no seams */
        var gr = x.createRadialGradient(cx, cy, 0, cx, cy, Rg); gr.addColorStop(0, col); gr.addColorStop(.7, col + '00');
        x.fillStyle = gr; x.fillRect(cx - Rg, cy - Rg, Rg * 2, Rg * 2);
      });
    });
    text(x, c, '#fff');
    /* the waiting titles: solid, at 5% */
    x.globalCompositeOperation = 'destination-over';
    text(x, c, 'rgba(15,17,21,.05)');
    x.globalCompositeOperation = 'source-over';
    c.drawnL = L;
  }
  function text(x, c, fill) {
    var g = G;
    x.font = '600 ' + g.fs + 'px ' + FONT; x.textAlign = 'center'; x.textBaseline = 'middle';
    if ('letterSpacing' in x) x.letterSpacing = (-.04 * g.fs) + 'px';
    x.fillStyle = fill;
    beats.forEach(function (b, i) { var ty = g.T[i]; if (ty > c.y0 - g.fs && ty < c.y1 + g.fs) x.fillText(b.dataset.word, g.W / 2, ty); });
  }

  function lenAt(sy) {
    var g = G, vh = innerHeight, top = cs.getBoundingClientRect().top + sy, a = [];
    g.sweeps.forEach(function (s) { a.push([top + s.y - .72 * vh, s.a0], [top + s.y - .40 * vh, s.a1]); });
    if (sy <= a[0][0]) return 0;
    for (var i = 1; i < a.length; i++) if (sy <= a[i][0]) { var p = a[i - 1], q = a[i]; return p[1] + (q[1] - p[1]) * (sy - p[0]) / Math.max(1, q[0] - p[0]); }
    var lp = a[a.length - 1]; return Math.min(g.total, lp[1] + (sy - lp[0]) * 2);
  }

  /* only canvases near the screen hold pixels; only the one(s) the brush moved through are redrawn */
  function upd(force) {
    if (!G) return;
    var g = G, L = REDUCED ? g.total : lenAt(scrollY), vh = innerHeight, top = cs.getBoundingClientRect().top;
    var a = Math.min(L, g.curL), b = Math.max(L, g.curL);
    g.cvs.forEach(function (c) {
      var near = top + c.y1 > -vh && top + c.y0 < 2 * vh;
      if (near && !c.live) {
        c.el.width = Math.round(g.W * g.dpr); c.el.height = Math.round((c.y1 - c.y0) * g.dpr);
        c.ctx = c.el.getContext('2d'); c.live = true; paint(c, L); return;
      }
      if (!near && c.live) { c.el.width = c.el.height = 0; c.ctx = null; c.live = false; return; }
      if (c.live && (force || (b >= c.lo - g.R && a <= c.hi + g.R && Math.min(L, c.hi) !== Math.min(c.drawnL, c.hi)))) paint(c, L);
    });
    g.curL = L;
  }

  var tick = false;
  function onScroll() { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; upd(false); }); } }
  addEventListener('scroll', onScroll, { passive: true });
  var lw = innerWidth, rt;
  addEventListener('resize', function () { if (innerWidth === lw) return; lw = innerWidth; clearTimeout(rt); rt = setTimeout(build, 200); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(build);
  addEventListener('load', build);
})();
