/* Scroll story: a marker line that writes hello → design → websites → apps → launch → growth.
   Used by scroll-story.html and the home page. Needs GSAP + ScrollTrigger, SplitText, MotionPath, DrawSVG. */
(function () {
'use strict';
/* Single-stroke script glyphs from "EMS Allure" by Evil Mad Scientist Laboratories,
   SIL Open Font License 1.1 (https://openfontlicense.org). Lowercase subset only.
   Format: char: [advance, [[x,y, x,y, …] per stroke]], font units, y up, baseline 0. */
var GL = {"a":[526,[[495,183,457,132,406,79,331,32,271,19,243,63,255,142,296,274,277,243,176,145,69,57,-19,19,-63,66,-57,154,35,261,148,331,230,356,312,356,324,343]]],"b":[416,[[-32,183,47,252,132,328,233,406,312,476,394,583,416,674,372,721,284,680,195,564,98,359,38,202,28,72,38,54,50,145,132,243,249,315,334,334,365,296,369,252,328,183,287,120,189,41,135,19,-13,-9]]],"c":[346,[[243,306,239,350,198,365,101,328,-16,208,-47,170,-72,110,-66,66,-47,25,57,16,186,57,268,123,315,183]]],"d":[381,[[328,312,302,356,258,369,151,334,47,265,-38,176,-63,107,-57,50,13,16,79,63,176,148,277,252,387,334,532,457,668,592,693,668,690,709,639,721,561,684,510,633,441,523,387,425,293,217,246,66,233,-44,258,-98,302,-113,340,-101]]],"e":[346,[[66,170,148,211,217,249,252,306,239,350,180,356,63,287,16,252,-35,192,-66,139,-72,88,-50,44,32,9,170,44,214,82,277,135,315,183]]],"g":[469,[[306,350,195,353,69,287,-16,205,-57,164,-79,110,-60,57,-19,19,91,69,176,158,265,252,287,274,318,274,164,-85,35,-331,-22,-381,-72,-410,-117,-416,-167,-381,-148,-280,-79,-220,22,-132,85,-88,258,22,369,110,438,183]]],"h":[561,[[-32,183,113,315,343,482,447,605,469,702,394,718,324,662,255,586,180,457,101,309,13,32,110,148,192,252,287,315,328,334,350,312,340,261,290,183,261,76,284,19,350,19,413,63,482,129,529,183]]],"i":[249,[[-32,183,38,236,60,328,-38,85,-19,22,54,6,132,69,183,129,217,183],[123,476,94,438]]],"l":[261,[[-25,176,91,265,239,428,346,589,394,662,381,709,312,718,243,674,148,532,41,340,-28,198,-50,85,-22,25,44,19,120,54,195,132,230,183]]],"n":[580,[[148,328,41,25,183,186,271,280,334,318,381,337,394,312,331,195,290,101,293,47,328,16,387,25,450,69,513,132,548,183]]],"o":[391,[[195,337,142,365,66,315,-6,233,-41,161,-57,76,13,9,101,41,183,110,230,208,239,246,239,284,220,284],[167,158,183,101,214,72,255,76,296,110,359,183]]],"p":[356,[[25,359,-72,57,-176,-192,-227,-350,-255,-369,-91,38,-44,13,85,63,208,135,258,227,268,299,227,346,139,321,72,274,16,198,-25,148,-91,32]]],"r":[369,[[-32,183,35,287,154,463,47,391,47,365,60,356,258,353,145,214,82,101,98,22,186,28,296,132,337,183]]],"s":[302,[[-32,183,9,217,35,261,66,328,117,394,249,447,293,454,343,444,350,413,343,381,328,365],[54,274,72,233,161,183,198,135,195,88,151,35,79,-6,32,-28,-25,-32,-35,-19,-35,16,-16,35]]],"t":[290,[[-32,183,19,224,54,261,110,337,183,457,217,510,183,517,9,151,-6,66,19,22,98,28,192,110,258,183],[54,346,258,356]]],"u":[495,[[47,309,-19,217,-54,123,-57,57,-9,28,79,54,145,139,227,239,293,353,324,343,214,164,205,98,202,54,255,22,321,41,413,120,463,183]]],"w":[554,[[69,346,-13,227,-57,120,-63,69,-50,32,-3,19,57,41,120,113,195,227,236,290,265,287,205,176,195,85,224,32,280,16,391,82,501,205,551,312,551,369,529,422,476,435]]]};

var BEATS = [
  ['hello', 'Hello', 'It starts with a conversation.', 'Tell us what you are building. We listen, ask the right questions and shape a plan together.', ['Discovery call', 'Goals', 'Scope']],
  ['design', 'Design', 'We shape how it looks and feels.', 'Research, wireframes and interfaces designed to feel effortless and look unmistakably yours.', ['UX', 'UI', 'Prototypes']],
  ['websites', 'Websites', 'Sites that load fast and convert.', 'Marketing sites, online stores and landing pages, built to perform and easy to update.', ['Web design', 'E-commerce', 'CMS']],
  ['apps', 'Apps', 'Apps people love to use.', 'Native iOS and Android apps and web apps, designed and built by one senior team.', ['iOS', 'Android', 'Web apps']],
  ['launch', 'Launch', 'Lift-off, handled.', 'App store submission, go-live, monitoring and a smooth handover. No drama on launch day.', ['Go-live', 'App stores', 'QA']],
  ['growth', 'Growth', 'Then we keep it growing.', 'Analytics, updates and improvements long after launch, so your product keeps earning.', ['Analytics', 'SEO', 'Support']]
];

var MOB = innerWidth < 760;
matchMedia('(max-width: 759px)').addEventListener('change', function () { location.reload(); });
var NS = 'http://www.w3.org/2000/svg', W = MOB ? 760 : 1200, GAP = MOB ? 760 : 600, TOP = MOB ? 340 : 360;
function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }

/* ---------- smoothing: polyline → Catmull-Rom cubic Béziers ---------- */
function smooth(pts) {
  var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
  if (pts.length < 3) return d + (pts[1] ? ' L' + pts[1][0].toFixed(1) + ' ' + pts[1][1].toFixed(1) : '');
  for (var j = 0; j < pts.length - 1; j++) {
    var p0 = pts[j - 1] || pts[j], q1 = pts[j], q2 = pts[j + 1], p3 = pts[j + 2] || q2;
    d += ' C' + (q1[0] + (q2[0] - p0[0]) / 6).toFixed(1) + ' ' + (q1[1] + (q2[1] - p0[1]) / 6).toFixed(1) + ' ' + (q2[0] - (p3[0] - q1[0]) / 6).toFixed(1) + ' ' + (q2[1] - (p3[1] - q1[1]) / 6).toFixed(1) + ' ' + q2[0].toFixed(1) + ' ' + q2[1].toFixed(1);
  }
  return d;
}
function advance(word) { return word.split('').reduce(function (a, c) { return a + GL[c][0]; }, 0); }
function wordPath(word, x, base, sc) {
  var gx = x, subs = [];
  word.split('').forEach(function (c) {
    var g = GL[c];
    g[1].forEach(function (n) { var p = []; for (var i = 0; i < n.length; i += 2) p.push([gx + n[i] * sc, base - n[i + 1] * sc]); subs.push(p); });
    gx += g[0] * sc;
  });
  var last = subs[subs.length - 1];
  return { ds: subs.map(smooth), start: subs[0][0], end: last[last.length - 1], width: gx - x };
}

/* ---------- hand-drawn connectors (same marker character as the buttons) ---------- */
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function handPath(a, b, seed, curl) {
  var r = rng(seed), dy = Math.max(120, (b[1] - a[1]) * .55), n = 64, pts = [];
  var c1 = [a[0] + (r() - .5) * 80, a[1] + dy], c2 = [b[0] - 60 - r() * 60, b[1] - dy * .8];
  function bez(t) { var u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * b[0], u * u * u * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * b[1]]; }
  var f1 = 1.2 + r() * 1.3, f2 = 2.6 + r() * 2, p1 = r() * 6.28, p2 = r() * 6.28, A = 6 + r() * 5;
  var curlAt = curl ? Math.round(n * (.4 + r() * .2)) : -1;
  for (var i = 0; i <= n; i++) {
    var t = i / n, P = bez(t), Q = bez(Math.min(1, t + .01)), R0 = bez(Math.max(0, t - .01));
    var tx = Q[0] - R0[0], ty = Q[1] - R0[1], L = Math.hypot(tx, ty) || 1; tx /= L; ty /= L;
    var nx = -ty, ny = tx, w = A * Math.sin(Math.PI * t) * (.6 * Math.sin(6.283 * f1 * t + p1) + .4 * Math.sin(6.283 * f2 * t + p2));
    var X = P[0] + nx * w, Y = P[1] + ny * w; pts.push([X, Y]);
    if (i === curlAt) {
      var side = r() < .5 ? 1 : -1, rad = 30 + r() * 12, cx = X + nx * rad * side, cy = Y + ny * rad * side, th0 = Math.atan2(Y - cy, X - cx);
      var dir = ((Math.cos(th0 + .1) - Math.cos(th0)) * tx + (Math.sin(th0 + .1) - Math.sin(th0)) * ty) > 0 ? 1 : -1;
      for (var k = 1; k <= 14; k++) { var ph = th0 + dir * k / 14 * 6.6, rr = rad * (1 - k / 14 * .18); pts.push([cx + Math.cos(ph) * rr * 1.12 + tx * k * 2.2, cy + Math.sin(ph) * rr + ty * k * 2.2]); }
    }
  }
  return smooth(pts);
}

/* ---------- layout ---------- */
var maxAdv = Math.max.apply(null, BEATS.map(function (b) { return advance(b[0]); }));
var SC = Math.min(MOB ? .24 : .2, (W * (MOB ? .86 : .5)) / maxAdv);
var H = TOP + (BEATS.length - 1) * GAP + (MOB ? 420 : 300);
var story = document.getElementById('story');
if (!story) return;
var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true' }, story);
var g = el('g', {}, svg);
var segs = [], prev = [W / 2, 0], tPrev = 0;
BEATS.forEach(function (b, i) {
  var left = i % 2 === 0, base = TOP + i * GAP, w = advance(b[0]) * SC;
  var x = left ? W * .05 : W * .95 - w;
  var wp = wordPath(b[0], x, base, SC);
  var t0 = base - 230 * (W / 1200), t1 = base + 70 * (W / 1200);
  var c = el('path', { class: 'ln', d: handPath(prev, wp.start, 17 + i * 9, i % 2 === 1) }, g);
  segs.push({ p: c, t0: tPrev, t1: t0 });
  // one path per pen stroke so the word is written stroke by stroke, in order
  var strokes = wp.ds.map(function (d) { return el('path', { class: 'ln wd', d: d }, g); });
  var lens = strokes.map(function (p) { return p.getTotalLength(); }), tot = lens.reduce(function (a, b) { return a + b; }, 0), tt = t0;
  strokes.forEach(function (p, k) { var dur = (t1 - t0) * lens[k] / tot; segs.push({ p: p, t0: tt, t1: tt + dur }); tt += dur; });
  prev = wp.end; tPrev = t1;
  // copy block
  var bt = document.createElement('div'); bt.className = 'bt';
  if (MOB) { bt.style.top = ((base + 110) / H * 100) + '%'; bt.style[left ? 'left' : 'right'] = '5%'; bt.style.textAlign = left ? 'left' : 'right'; }
  else { bt.style.top = ((base - 70) / H * 100) + '%'; bt.style[left ? 'right' : 'left'] = '3%'; }
  bt.innerHTML = '<span class="n">' + String(i + 1).padStart(2, '0') + ' · ' + b[1] + '</span><h2>' + b[2] + '</h2><p>' + b[3] + '</p><ul>' + b[4].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
  story.appendChild(bt);
});
var tail = el('path', { class: 'ln', d: handPath(prev, [W / 2, H], 97, false) }, g);
segs.push({ p: tail, t0: tPrev, t1: H });
var halo = el('circle', { class: 'halo', r: 18 }, svg), pen = el('circle', { class: 'pen', r: 7.5 }, svg);

gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin, DrawSVGPlugin);
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { gsap.set([pen, halo], { autoAlpha: 0 }); return; }

/* ---------- the writing timeline: timeline time == scroll position in SVG units ---------- */
var tl = gsap.timeline({ defaults: { ease: 'none' }, paused: true });
segs.forEach(function (s) {
  var d = Math.max(1, s.t1 - s.t0);
  tl.fromTo(s.p, { drawSVG: '0%' }, { drawSVG: '100%', duration: d, immediateRender: true }, s.t0);
  tl.to([pen, halo], { motionPath: { path: s.p, align: s.p, alignOrigin: [.5, .5] }, duration: d }, s.t0);
});
gsap.set([pen, halo], { x: W / 2, y: 0 });
gsap.to(halo, { attr: { r: 26 }, opacity: .35, duration: .9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
ScrollTrigger.create({ trigger: story, start: 'top 58%', end: 'bottom 58%', scrub: .8, animation: gsap.to(tl, { time: H, ease: 'none', paused: true, duration: 1 }) });
var prog = document.querySelector('.top .prog i');
if (prog) ScrollTrigger.create({ trigger: story, start: 'top 58%', end: 'bottom 58%', onUpdate: function (s) { gsap.set(prog, { scaleX: s.progress }); } });

/* ---------- copy: lines rise through masks as each word is written ---------- */
document.fonts.ready.then(function () {
  gsap.utils.toArray('.bt').forEach(function (b) {
    var sh = SplitText.create(b.querySelector('h2'), { type: 'lines', mask: 'lines' }), sp = SplitText.create(b.querySelector('p'), { type: 'lines', mask: 'lines' });
    var t = gsap.timeline({ paused: true });
    t.from(b.querySelector('.n'), { autoAlpha: 0, x: -16, duration: .5, ease: 'power3.out' })
     .from(sh.lines, { yPercent: 105, duration: .9, ease: 'expo.out', stagger: .08 }, .05)
     .from(sp.lines, { yPercent: 105, duration: .8, ease: 'expo.out', stagger: .05 }, .25)
     .from(b.querySelectorAll('li'), { autoAlpha: 0, y: 10, duration: .4, stagger: .05, ease: 'power2.out' }, .45);
    ScrollTrigger.create({ trigger: b, start: 'center 66%', onEnter: function () { t.play(); }, onLeaveBack: function () { t.reverse(); } });
  });
  ScrollTrigger.refresh();
});
if (document.querySelector('.intro')) gsap.from('.intro > *', { y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: .08 });
var ctaLoop = document.querySelector('.outro .scrib path');
if (ctaLoop) {
gsap.from('.outro > *', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.outro', start: 'top 70%' } });
gsap.set(ctaLoop, { opacity: 1 });
gsap.fromTo(ctaLoop, { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', scrollTrigger: { trigger: '.outro .scrib', start: 'top 85%', end: 'top 50%', scrub: .6 } });
}
})();
