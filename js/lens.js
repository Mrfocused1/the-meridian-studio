/* Site-wide reveal lens: the hero's effect, everywhere.
   The light page is a veil painted on ONE fixed, screen-sized canvas. Under it sits the hero's colour field
   (fixed to the screen) and, scrolling with the page, the section titles in white plus the hero's word rows.
   The cursor (or a finger) wipes the veil away; when nobody is moving, an autopilot drifts across whatever
   part of the page is on screen, sweeping over the title in view. The veil slowly heals over behind it. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* hero word rows (as before) */
  var hw = document.querySelector('.hero .under .words');
  if (hw) {
    var WORDS = ['Websites', 'Apps', 'Design', 'Build', 'Launch'], html = '';
    for (var r = 0; r < 16; r++) { var row = ''; for (var k = 0; k < 4; k++) for (var i = 0; i < WORDS.length; i++) row += WORDS[(i + r * 2) % WORDS.length] + ' · '; html += '<span>' + row + '</span>'; }
    hw.innerHTML = html;
  }
  if (reduce.matches) return;

  var cv = document.createElement('canvas'); cv.className = 'lens-veil'; cv.setAttribute('aria-hidden', 'true');
  var col = document.createElement('div'); col.className = 'lens-colour'; col.setAttribute('aria-hidden', 'true');
  var wl = document.createElement('div'); wl.className = 'lens-words'; wl.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv); document.body.prepend(wl); document.body.prepend(col);
  var c = cv.getContext('2d');
  if (!c) return;

  /* white twins of the 5% titles, at exactly the same place on the page (underneath the veil) */
  var ghosts = [].slice.call(document.querySelectorAll('.ttl'));
  var twins = ghosts.map(function (g) { var t = document.createElement('span'); t.className = 'twin'; t.textContent = g.textContent; wl.appendChild(t); return t; });
  /* the colour field scrolls with the page: the hero's own arrangement at the top, then fresh blobs all the way down */
  var PAL = ['#8b6be8', '#4b8be8', '#e8734b', '#0b8a82', '#4b8be8', '#8b6be8', '#e8734b', '#0b8a82'], XS = [.15, .82, .45, .25, .7, .55, .12, .88];
  function field(H) {
    var W = innerWidth, vh = innerHeight, g = [], hero = document.querySelector('.hero'), hb = hero ? hero.getBoundingClientRect() : null, y0 = 0;
    if (hb) {
      var ht = hb.top + scrollY, hh = hb.height, hwid = hb.width;
      [[.15, .3, '#0b8a82', .45, .6], [.5, .5, '#8b6be8', .4, .55], [.85, .25, '#4b8be8', .4, .6], [.75, .85, '#e8734b', .45, .6], [.25, .85, '#4b8be8', .4, .55]].forEach(function (b) {
        g.push('radial-gradient(' + Math.round(b[3] * hwid) + 'px ' + Math.round(b[4] * hh) + 'px at ' + Math.round(b[0] * hwid) + 'px ' + Math.round(ht + b[1] * hh) + 'px,' + b[2] + ',transparent 70%)');
      });
      y0 = ht + hh;
    }
    var step = vh * .42, i = 0;
    for (var y = y0 + step * .4; y < H + step; y += step, i++) {
      var rx = Math.round(W * (.38 + .1 * ((i * 7) % 3))), ry = Math.round(vh * (.5 + .08 * ((i * 5) % 3)));
      g.push('radial-gradient(' + rx + 'px ' + ry + 'px at ' + Math.round(W * XS[i % XS.length]) + 'px ' + Math.round(y) + 'px,' + PAL[i % PAL.length] + ',transparent 70%)');
    }
    col.style.background = g.join(',') + ',#0b8a82';
  }
  function place() {
    var H = document.documentElement.scrollHeight;
    wl.style.height = H + 'px'; col.style.height = H + 'px'; field(H);
    ghosts.forEach(function (g, i) {
      var b = g.getBoundingClientRect(), s = twins[i].style, cs = getComputedStyle(g);
      s.left = (b.left + scrollX) + 'px'; s.top = (b.top + scrollY) + 'px'; s.width = b.width + 'px'; s.height = b.height + 'px';
      s.fontSize = cs.fontSize; s.lineHeight = cs.lineHeight; s.letterSpacing = cs.letterSpacing; s.textAlign = cs.textAlign;
    });
  }
  var pt; function placeSoon() { clearTimeout(pt); pt = setTimeout(place, 60); }
  new ResizeObserver(placeSoon).observe(document.body);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
  addEventListener('load', place);

  var BG = (getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#fafaf7');
  var hex = BG.replace('#', ''); if (hex.length === 3) hex = hex.replace(/./g, '$&$&');
  var HEAL = 'rgba(' + parseInt(hex.slice(0, 2), 16) + ',' + parseInt(hex.slice(2, 4), 16) + ',' + parseInt(hex.slice(4, 6), 16) + ',';
  var dpr = Math.min(window.devicePixelRatio || 1, 2), w = 0, h = 0;
  function cover() { c.globalCompositeOperation = 'source-over'; c.fillStyle = BG; c.fillRect(0, 0, w, h); }
  /* sized to the tallest the screen gets, so the phone's toolbar showing/hiding never clears the veil */
  function size() {
    /* taller than the visible area: iOS Safari shows the page behind its see-through toolbars, and they slide away while scrolling */
    var nw = innerWidth, nh = Math.ceil(Math.max(innerHeight, document.documentElement.clientHeight, screen.height || 0, h && nw === w ? h : 0)) + 80;
    if (nw === w && nh === h) return;
    w = nw; h = nh; cv.style.height = h + 'px';
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0); cover(); lastSY = scrollY;
  }
  size();
  document.documentElement.classList.add('lens-on');
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { size(); place(); }, 150); });

  var x = 0, y = 0, lx = 0, ly = 0, has = false, lastInput = -1e9, lastFrame = 0, ty0 = null, lastSY = scrollY;
  var AUTO_AFTER = 2200;
  function stamp(px, py, R) {
    var g = c.createRadialGradient(px, py, 0, px, py, R);
    g.addColorStop(0, 'rgba(0,0,0,.9)'); g.addColorStop(0.55, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(px, py, R, 0, 6.2832); c.fill();
  }
  /* the title nearest the middle of the screen, if one is comfortably in view: the autopilot sweeps across it */
  function titleY() {
    var best = null, bd = 1e9;
    ghosts.forEach(function (g) { var b = g.getBoundingClientRect(), cy = (b.top + b.bottom) / 2; if (cy > innerHeight * .12 && cy < innerHeight * .88) { var dd = Math.abs(cy - innerHeight * .5); if (dd < bd) { bd = dd; best = cy; } } });
    return best;
  }

  function frame(now) {
    var dt = lastFrame ? now - lastFrame : 16.67; lastFrame = now;
    var idle = now - lastInput;
    if (idle > AUTO_AFTER) {
      var ax = w * (0.5 + 0.36 * Math.sin(now * 0.00045) + 0.06 * Math.sin(now * 0.0017));
      var ay = innerHeight * (0.5 + 0.3 * Math.sin(now * 0.0007 + 1) + 0.05 * Math.cos(now * 0.0021));
      var tt = titleY();
      if (tt != null) { ty0 = ty0 == null ? tt : ty0 + (tt - ty0) * .08; ay = ty0 + innerHeight * .07 * Math.sin(now * 0.0011); } else ty0 = null;
      if (!has) { x = lx = ax; y = ly = ay; has = true; }
      else { var kk = Math.min(1, (idle - AUTO_AFTER) / 1500) * 0.08 + 0.02; x += (ax - x) * kk; y += (ay - y) * kk; }
      idle = 0;
    }
    var sy = scrollY;
    if (sy !== lastSY) { /* keep what's been revealed attached to the page: slide the veil with the scroll, fresh veil fills the gap */
      var dy = Math.round((sy - lastSY) * dpr) / dpr; lastSY = sy;
      if (Math.abs(dy) >= h) cover();
      else {
        c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'copy'; c.drawImage(cv, 0, -dy * dpr); c.restore();
        c.globalCompositeOperation = 'source-over'; c.fillStyle = BG;
        if (dy > 0) c.fillRect(0, h - dy, w, dy); else c.fillRect(0, 0, w, -dy);
      }
    }
    c.globalCompositeOperation = 'source-over';
    var rate = 0.012 + Math.min(1, Math.max(0, (idle - 1200) / 2500)) * 0.35;
    var ha = 1 - Math.pow(1 - rate, Math.min(dt, 100) / 16.67);
    c.fillStyle = HEAL + ha.toFixed(3) + ')'; c.fillRect(0, 0, w, h);
    if (has && (x !== lx || y !== ly)) {
      c.globalCompositeOperation = 'destination-out';
      var R = Math.max(56, Math.min(84, w * 0.055));
      var steps = Math.max(1, Math.ceil(Math.hypot(x - lx, y - ly) / 8));
      for (var i = 1; i <= steps; i++) stamp(lx + (x - lx) * i / steps, ly + (y - ly) * i / steps, R);
      c.globalCompositeOperation = 'source-over';
    }
    lx = x; ly = y;
    if (document.hidden) { running = false; return; }
    requestAnimationFrame(frame);
  }
  var running = false;
  function start() { if (!running && !document.hidden) { running = true; lastFrame = 0; requestAnimationFrame(frame); } }

  addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    x = e.clientX; y = e.clientY;
    var now = performance.now();
    if (!has || now - lastInput > AUTO_AFTER) { lx = x; ly = y; has = true; }
    lastInput = now; start();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') has = false; });
  function touchAt(t, fresh) { x = t.clientX; y = t.clientY; if (fresh || !has) { lx = x; ly = y; has = true; } lastInput = performance.now(); start(); }
  addEventListener('touchstart', function (e) { if (e.touches[0]) touchAt(e.touches[0], true); }, { passive: true });
  addEventListener('touchmove', function (e) { if (e.touches[0]) touchAt(e.touches[0], false); }, { passive: true });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });
  reduce.addEventListener && reduce.addEventListener('change', function () { if (reduce.matches) { running = false; document.documentElement.classList.remove('lens-on'); cv.remove(); } });
  start();
})();
