/* Looping clips: play only while on screen, keep them looping by hand (Safari can stall on the loop attribute),
   stay still for reduced-motion and data-saver visitors, and give everyone a pause button (WCAG 2.2.2). */
(function () {
  'use strict';
  var vs = [].slice.call(document.querySelectorAll('video[autoplay]'));
  if (!vs.length) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  var paused = !!still, visible = new Set(), btn;
  function go(v) { if (document.hidden || paused || !visible.has(v)) return; var p = v.play(); p && p.catch(function () {}); }
  function stop(v) { if (!v.paused) v.pause(); }
  vs.forEach(function (v) {
    v.muted = true; v.defaultMuted = true; v.loop = false; v.setAttribute('playsinline', ''); v.removeAttribute('autoplay');
    v.preload = 'none';
    v.addEventListener('ended', function () { try { v.currentTime = 0; } catch (e) {} go(v); });
    v.addEventListener('timeupdate', function () { if (v.duration && v.currentTime > v.duration - .08) { try { v.currentTime = 0; } catch (e) {} go(v); } });
    ['stalled', 'suspend', 'canplay'].forEach(function (e) { v.addEventListener(e, function () { if (v.paused && !v.ended) go(v); }); });
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { visible.add(v); if (v.preload === 'none') v.preload = 'auto'; go(v); }
      else { visible.delete(v); stop(v); }
      sync();
    });
  }, { rootMargin: '120px' });
  vs.forEach(function (v) { io.observe(v); });
  new MutationObserver(function () {
    [].forEach.call(document.querySelectorAll('video'), function (v) {
      if (vs.indexOf(v) > -1) return;
      vs.push(v); v.muted = true; v.loop = false; v.removeAttribute('autoplay'); v.preload = 'none';
      v.addEventListener('ended', function () { try { v.currentTime = 0; } catch (e) {} go(v); });
      v.addEventListener('timeupdate', function () { if (v.duration && v.currentTime > v.duration - .08) { try { v.currentTime = 0; } catch (e) {} go(v); } });
      io.observe(v);
    });
  }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) vs.forEach(stop); else vs.forEach(go); });

  btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'vpause'; btn.hidden = true;
  btn.addEventListener('click', function () { paused = !paused; paused ? vs.forEach(stop) : vs.forEach(go); label(); });
  var st = document.createElement('style');
  st.textContent = '.vpause{position:fixed;left:16px;bottom:16px;z-index:9;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1px solid rgba(15,17,21,.14);border-radius:999px;background:rgba(250,250,247,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#0f1115;font:500 .85rem Inter,system-ui,sans-serif;cursor:pointer}.vpause:focus-visible{outline:2px solid #0b8a82;outline-offset:3px}@media print{.vpause{display:none}}';
  document.head.appendChild(st); document.body.appendChild(btn);
  function label() { btn.textContent = paused ? '▶ Play videos' : '❚❚ Pause videos'; btn.setAttribute('aria-label', paused ? 'Play the looping videos' : 'Pause the looping videos'); }
  function sync() { btn.hidden = !visible.size; }
  label();
})();
