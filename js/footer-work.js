/* Footer "Work" link: open the full-screen menu with the Portfolio list expanded. */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('footer a[href$="#work"], [data-open-portfolio]');
    if (!a) return;
    var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
    if (!burger || !menu) return; /* no menu on this page: follow the link as normal */
    e.preventDefault();
    if (burger.getAttribute('aria-expanded') !== 'true') burger.click();
    setTimeout(function () {
      var hs = menu.querySelector('.has-sub'), tg = hs && hs.querySelector('.sub-toggle');
      if (tg && !hs.classList.contains('open')) tg.click();
    }, 120);
  });
})();
