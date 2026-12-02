/* Hero "reveal lens": the light page is a veil painted on a canvas. The cursor wipes it away
   to show a vivid layer of words underneath, and the veil slowly heals over. */
(function () {
  'use strict';
  var hero = document.querySelector('.hero');
  if (!hero) return;
  var under = hero.querySelector('.under');
  var cv = hero.querySelector('canvas.fx'), ring = document.querySelector('.ring');

  /* ---- word rows in the hidden vivid layer ---- */
  var WORDS = ['Websites', 'Apps', 'Design', 'Build', 'Launch'];
  var html = '';
  for (var r = 0; r < 16; r++) {
    var row = '';
    for (var k = 0; k < 4; k++) for (var i = 0; i < WORDS.length; i++) row += WORDS[(i + r * 2) % WORDS.length] + ' · ';
    html += '<span>' + row + '</span>';
  }
  if (under) under.querySelector('.words').innerHTML = html;

  /* ---- cursor ring (desktop) ---- */
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (ring && fine) {
    var rx = -100, ry = -100, tx = -100, ty = -100, rraf = 0;
    var ringTick = function () {
      rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0) translate(-50%,-50%)';
      rraf = Math.abs(tx - rx) + Math.abs(ty - ry) > 0.3 ? requestAnimationFrame(ringTick) : 0;
    };
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      var b = hero.getBoundingClientRect();
      ring.classList.toggle('on', e.clientY >= b.top && e.clientY <= b.bottom);
      if (!rraf) rraf = requestAnimationFrame(ringTick);
    }, { passive: true });
    document.addEventListener('pointerover', function (e) {
      ring.classList.toggle('big', !!(e.target.closest && e.target.closest('a,button,input,textarea')));
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { ring.classList.remove('on'); });
  }

  /* ---- reveal veil ---- */
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !cv || !cv.getContext) { if (cv) cv.remove(); return; }
  var c = cv.getContext('2d');
  var BG = (getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#fafaf7');
  var hex = BG.replace('#', ''); if (hex.length === 3) hex = hex.replace(/./g, '$&$&');
  var HEAL = 'rgba(' + parseInt(hex.slice(0, 2), 16) + ',' + parseInt(hex.slice(2, 4), 16) + ',' + parseInt(hex.slice(4, 6), 16) + ',';
  var dpr = Math.min(window.devicePixelRatio || 1, 2), w = 0, h = 0;

  function cover() { c.globalCompositeOperation = 'source-over'; c.fillStyle = BG; c.fillRect(0, 0, w, h); }
  function size() {
    w = hero.clientWidth; h = hero.clientHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0); cover();
  }
  size();
  hero.classList.add('reveal-on');
  var rt; new ResizeObserver(function () { clearTimeout(rt); rt = setTimeout(size, 150); }).observe(hero);

  var x = 0, y = 0, lx = 0, ly = 0, has = false, lastInput = -1e9, running = false, visible = true, lastFrame = 0;
  var autopilot = true;   // all devices: self-drawing drift whenever nobody is moving the mouse or touching
  var AUTO_AFTER = 2200;  // ms of no input before the autopilot takes over again

  function stamp(px, py, R) {
    var g = c.createRadialGradient(px, py, 0, px, py, R);
    g.addColorStop(0, 'rgba(0,0,0,.9)'); g.addColorStop(0.55, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(px, py, R, 0, 6.2832); c.fill();
  }

  function frame(now) {
    if (!running) return;
    var dt = lastFrame ? now - lastFrame : 16.67; lastFrame = now;
    var idle = now - lastInput;
    if (autopilot && idle > AUTO_AFTER) {
      var ax = w * (0.5 + 0.36 * Math.sin(now * 0.00045) + 0.06 * Math.sin(now * 0.0017));
      var ay = h * (0.5 + 0.3 * Math.sin(now * 0.0007 + 1) + 0.05 * Math.cos(now * 0.0021));
      if (!has) { x = lx = ax; y = ly = ay; has = true; }
      else { var k = Math.min(1, (idle - AUTO_AFTER) / 1500) * 0.08 + 0.02; x += (ax - x) * k; y += (ay - y) * k; } // glide from the finger onto the drift path
      idle = 0;
    }
    c.globalCompositeOperation = 'source-over';
    // heal: slow while drawing, then ramp up so the last of the trail fades out smoothly
    // (8-bit alpha stalls with a tiny constant alpha, which used to leave a faint trail that then snapped away)
    var rate = 0.012 + Math.min(1, Math.max(0, (idle - 1200) / 2500)) * 0.35;
    var ha = 1 - Math.pow(1 - rate, Math.min(dt, 100) / 16.67); // frame-rate independent
    c.fillStyle = HEAL + ha.toFixed(3) + ')'; c.fillRect(0, 0, w, h);
    if (has && (x !== lx || y !== ly)) {
      c.globalCompositeOperation = 'destination-out';
      var R = Math.max(56, Math.min(84, w * 0.055));
      var steps = Math.max(1, Math.ceil(Math.hypot(x - lx, y - ly) / 8));
      for (var i = 1; i <= steps; i++) stamp(lx + (x - lx) * i / steps, ly + (y - ly) * i / steps, R);
      c.globalCompositeOperation = 'source-over';
    }
    lx = x; ly = y;
    if (!visible || document.hidden) { running = false; return; }
    if (idle > 4600) { cover(); running = false; return; } // already invisible by now: tidy up and sleep
    requestAnimationFrame(frame);
  }
  function start() { if (!running && visible && !document.hidden) { running = true; lastFrame = 0; requestAnimationFrame(frame); } }

  hero.addEventListener('pointermove', function (e) {
    var b = hero.getBoundingClientRect();
    x = e.clientX - b.left; y = e.clientY - b.top;
    var now = performance.now();
    if (!has || now - lastInput > AUTO_AFTER) { lx = x; ly = y; has = true; } // taking over from the autopilot: no streak across
    lastInput = now;
    start();
  }, { passive: true });
  hero.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') has = false; });

  // touch: drag a finger across the hero to reveal (scrolling still works; nothing is prevented)
  function touchAt(t, fresh) {
    var b = hero.getBoundingClientRect();
    x = t.clientX - b.left; y = t.clientY - b.top;
    if (fresh || !has) { lx = x; ly = y; has = true; }
    lastInput = performance.now();
    start();
  }
  hero.addEventListener('touchstart', function (e) { if (e.touches[0]) touchAt(e.touches[0], true); }, { passive: true });
  hero.addEventListener('touchmove', function (e) { if (e.touches[0]) touchAt(e.touches[0], false); }, { passive: true });

  new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible && autopilot) start(); }, { threshold: 0 }).observe(hero);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && autopilot) start(); });
  reduce.addEventListener && reduce.addEventListener('change', function () {
    if (reduce.matches) { running = false; autopilot = false; cover(); hero.classList.remove('reveal-on'); }
  });
  if (autopilot) start();
})();
