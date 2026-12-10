/* Site cursor: a thin black outline circle replaces the arrow on mouse/trackpad devices.
   It trails the pointer slightly and grows over anything clickable. Text fields keep the text cursor. */
(function () {
  'use strict';
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var st = document.createElement('style');
  st.textContent = 'html.cur,html.cur *{cursor:none!important}html.cur input,html.cur textarea,html.cur select,html.cur [contenteditable]{cursor:text!important}' +
    '.ring{position:fixed;left:0;top:0;width:16px;height:16px;border:1.5px solid #0f1115;border-radius:50%;background:none;pointer-events:none;z-index:2147483000;opacity:0;transition:opacity .25s,width .25s,height .25s,border-color .2s;will-change:transform}' +
    '.ring.on{opacity:1}.ring.big{width:34px;height:34px}.ring.inv{border-color:#f4f3ee}';
  document.head.appendChild(st);
  var ring = document.querySelector('.ring') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'ring' }));
  ring.setAttribute('aria-hidden', 'true');
  document.documentElement.classList.add('cur');
  var rx = -100, ry = -100, tx = -100, ty = -100, raf = 0, first = true;
  function tick() {
    rx += (tx - rx) * .22; ry += (ty - ry) * .22;
    ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0) translate(-50%,-50%)';
    raf = Math.abs(tx - rx) + Math.abs(ty - ry) > .3 ? requestAnimationFrame(tick) : 0;
  }
  addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    tx = e.clientX; ty = e.clientY;
    if (first) { rx = tx; ry = ty; first = false; }
    ring.classList.add('on');
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
  document.addEventListener('pointerover', function (e) {
    /* dark areas (the footer, or anything marked data-dark) get a light ring so it stays visible */
    ring.classList.toggle('inv', !!(e.target.closest && e.target.closest('footer,[data-dark]')));
    ring.classList.toggle('big', !!(e.target.closest && e.target.closest('a,button,label,summary,select,[role=button],.chip')));
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () { ring.classList.remove('on'); first = true; });
  addEventListener('blur', function () { ring.classList.remove('on'); first = true; });
})();
