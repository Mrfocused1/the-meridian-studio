/* Looping clips: play only while on screen, keep them looping by hand (Safari can stall on the loop attribute),
   and stay still for reduced-motion and data-saver visitors. */
(function () {
  'use strict';
  var vs = [].slice.call(document.querySelectorAll('video[data-loop],video[autoplay]'));
  if (!vs.length) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  var paused = !!still, visible = new Set();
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
    });
  }, { rootMargin: '120px' });
  vs.forEach(function (v) { io.observe(v); });
  new MutationObserver(function () {
    [].forEach.call(document.querySelectorAll('video'), function (v) {
      if (vs.indexOf(v) > -1 || !(v.hasAttribute('data-loop') || v.hasAttribute('autoplay'))) return;
      vs.push(v); v.muted = true; v.loop = false; v.removeAttribute('autoplay'); v.preload = 'none';
      v.addEventListener('ended', function () { try { v.currentTime = 0; } catch (e) {} go(v); });
      v.addEventListener('timeupdate', function () { if (v.duration && v.currentTime > v.duration - .08) { try { v.currentTime = 0; } catch (e) {} go(v); } });
      io.observe(v);
    });
  }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) vs.forEach(stop); else vs.forEach(go); });
})();
