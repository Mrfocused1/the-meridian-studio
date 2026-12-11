/*
 * The Meridian Studio: optional Meta Pixel loader with a consent step.
 *
 * HOW TO TURN IT ON
 * 1. Update privacy.html first. It currently says the site has no trackers; that
 *    must be changed to describe the Meta Pixel (what it collects, why, and how to
 *    withdraw consent) before you go live.
 * 2. Paste your Pixel ID into META_PIXEL_ID below.
 * 3. Deploy. Visitors will see a cookie bar; nothing loads until they press Accept.
 *
 * WHY THE CONSENT BAR: UK PECR requires consent before non-essential cookies or
 * similar tracking are set. Until Accept is pressed, no Meta code is loaded and
 * any msTrack() calls are dropped.
 *
 * USAGE: window.msTrack('Lead') returns the eventID it used (or null if dropped),
 * so a future server-side Conversions API call can send the same ID to deduplicate.
 * With an empty ID this file does nothing except define a no-op window.msTrack.
 */
(function () {
  var CONFIG = { META_PIXEL_ID: '' /* was 1416624253656859; paste back to re-enable the consent bar + pixel */ };

  window.msTrack = function () { return null; };
  if (!CONFIG.META_PIXEL_ID) return;

  var KEY = 'ms-consent', loaded = false;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function uid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'ev-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function load() {
    if (loaded) return;
    loaded = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', CONFIG.META_PIXEL_ID);
    fbq('track', 'PageView', {}, { eventID: uid() });
    window.msTrack = function (name, params) {
      var id = uid();
      fbq('track', name, params || {}, { eventID: id });
      return id;
    };
  }

  function bar() {
    var s = document.createElement('style');
    s.textContent = '.ms-cb{position:fixed;left:12px;right:12px;bottom:12px;z-index:50;max-width:560px;margin:0 auto;background:#fff;color:#0f1115;border:1px solid #dedcd3;border-radius:18px;padding:16px 18px;box-shadow:0 12px 40px rgba(15,17,21,.18);font:400 .9rem/1.5 Inter,system-ui,sans-serif}' +
      '.ms-cb p{margin:0 0 12px}.ms-cb a{color:#07766f;text-decoration:underline;text-underline-offset:3px}' +
      '.ms-cb div{display:flex;gap:10px}.ms-cb button{flex:1;min-height:48px;border-radius:999px;font:600 .95rem Inter,system-ui,sans-serif;cursor:pointer;border:1.5px solid #0f1115}' +
      '.ms-cb .y{background:#0f1115;color:#fafaf7}.ms-cb .n{background:transparent;color:#0f1115}' +
      '.ms-cb button:focus-visible,.ms-cb a:focus-visible{outline:2px solid #07766f;outline-offset:3px}';
    document.head.appendChild(s);
    var b = document.createElement('div');
    b.className = 'ms-cb'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Cookie consent');
    b.innerHTML = '<p>We would like to use a Meta pixel to measure how well our adverts work. It stays off unless you accept. <a href="/privacy.html">Privacy policy</a></p><div><button type="button" class="n">Decline</button><button type="button" class="y">Accept</button></div>';
    function choose(v) { write(v); b.parentNode && b.parentNode.removeChild(b); if (v === 'granted') load(); }
    b.querySelector('.y').addEventListener('click', function () { choose('granted'); });
    b.querySelector('.n').addEventListener('click', function () { choose('denied'); });
    document.body.appendChild(b);
  }

  var c = read();
  if (c === 'granted') load();
  else if (c !== 'denied') {
    if (document.body) bar(); else document.addEventListener('DOMContentLoaded', bar);
  }
})();
