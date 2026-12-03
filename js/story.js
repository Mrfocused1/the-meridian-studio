/* Scroll story: ONE continuous pen line writes hello > design > websites > apps > launch > growth.
   Used by scroll-story.html and the home page. Needs GSAP + ScrollTrigger + SplitText (+ Lenis, optional).
   One number (the drawn length L) along a single master line drives every reveal, the green pen dot, the crossbars and the i-dots.
   Lettering: Meridian Script, a custom thin monoline script (hand-authored pen centrelines) drawn as strokes at its own stem width.
   The ink is plain round-capped strokes revealed by dash length: no masks, no filled glyphs. */
(function () {
'use strict';
var STEM=4.6; /* stroke width, x-height = 100. Meridian Script Thin - custom monoline, hand-authored centrelines */
var WORDS={"hello":{"d":"M0 2.5C46 4.1 92.4 3.8 127.4 -30C190.5 -90.8 242.4 -153.9 251.2 -237C252.5 -249.6 245.7 -265 233.1 -265C188.5 -265 179.7 -194.6 175 -150C169.8 -100 164.5 -50 159.3 0C159.8 -5.3 160.4 -10.7 160.9 -16C164.7 -52.2 191.4 -98 227.6 -98C246 -98 257.3 -76.4 255.4 -58C254.6 -50.7 253.8 -43.3 253 -36C251.2 -18.2 261.7 0 283.3 0C294.7 0 311.7 -5.1 326.5 -12C358.4 -26.8 401.3 -38.3 404.8 -72C406.1 -83.8 399.4 -98 387.6 -98C364.4 -98 346.5 -69.2 344.1 -46C341.4 -20.5 370.4 0 393.3 0C412 0 433.5 -13.7 450.4 -30C513.5 -90.8 565.4 -153.9 574.2 -237C575.5 -249.6 568.7 -265 556.1 -265C511.8 -265 504.7 -194.3 500 -150C496.2 -113.2 494 -84.4 495.3 -48C496.1 -25.3 506.8 0 532.3 0C551 0 572.5 -13.7 589.4 -30C652.5 -90.8 704.4 -153.9 713.2 -237C714.5 -249.6 707.7 -265 695.1 -265C650.8 -265 643.7 -194.3 639 -150C635.2 -113.2 633 -84.4 634.3 -48C635.1 -25.3 645.8 0 671.3 0C690 0 711.5 -13.7 728.4 -30C747.8 -48.7 760.1 -65.8 778.5 -85.4C787.2 -94.5 797.9 -100 809.8 -100C814.5 -100 818.2 -99.3 822.5 -97.6C818.2 -99.3 814.5 -100 809.8 -100C797.9 -100 787.2 -94.5 778.5 -85.4C768.8 -75 763.9 -63.5 762.5 -50C760 -26.5 775.8 0 799.3 0C822.8 0 844 -26.5 846.5 -50C848.6 -70.1 840.4 -90.3 822.5 -97.6C850.1 -86.4 873.8 -80 904.6 -80C938.5 -80 966 -86.3 998.6 -99","len":3278.6,"segs":39,"bbox":[-2.3,-267.3,1000.9,5.3],"start":[0.0,2.5],"startTan":[0.999,0.035],"end":[998.6,-99.0],"endTan":[0.933,-0.36],"dots":[],"lifts":[],"startKind":"rise","lead":null},"design":{"d":"M0 2.5C46 4.1 92.4 3.8 127.4 -30C146.8 -48.7 159.1 -65.8 177.5 -85.4C186.2 -94.5 196.9 -100 208.8 -100C228.2 -100 249.2 -85.5 247.2 -66C249.2 -85.5 228.2 -100 208.8 -100C196.9 -100 186.2 -94.5 177.5 -85.4C167.8 -75 162.9 -63.5 161.5 -50C159 -26.5 174.8 0 198.3 0C219.6 0 242.4 -20.6 244.7 -42C251.6 -108 258.6 -174 265.5 -240C258.3 -171.3 251.1 -102.7 243.8 -34C242 -16.9 252.4 0 273.3 0C284.7 0 301.7 -5.1 316.5 -12C348.4 -26.8 391.3 -38.3 394.8 -72C396.1 -83.8 389.4 -98 377.6 -98C354.4 -98 336.5 -69.2 334.1 -46C331.4 -20.5 360.4 0 383.3 0C402 0 423.5 -13.7 440.4 -30C463.5 -52.2 474.9 -75.2 492 -102C503.2 -83.2 510.1 -65 507.7 -42C505.7 -23 490.3 0 471.3 0C454.9 0 450.1 -18.1 441.4 -31C450.1 -18.1 454.9 0 471.3 0C478.6 0 485.9 0 493.3 0C523.8 0 565.1 -36.3 568.8 -72C569.8 -81.3 570.8 -90.7 571.8 -100C569.5 -78 567.1 -56 564.8 -34C563 -16.9 573.4 0 594.3 0C613 0 634.5 -13.7 651.4 -30C670.8 -48.7 683.1 -65.8 701.5 -85.4C710.2 -94.5 720.9 -100 732.8 -100C752.2 -100 773.2 -85.5 771.2 -66C773.2 -85.5 752.2 -100 732.8 -100C720.9 -100 710.2 -94.5 701.5 -85.4C691.8 -75 686.9 -63.5 685.5 -50C683 -26.5 698.8 0 722.3 0C743.6 0 766.4 -20.6 768.7 -42C769.5 -50 770.4 -58 771.2 -66C766.4 -20 761.5 26 756.7 72C754.5 92.7 749.8 125 729.1 125C716 125 708.8 109.1 710.2 96C714.5 55.2 751.8 32.1 780.3 0C815.8 -40.1 839.9 -100 890.8 -100C911.2 -100 924.3 -76.5 922.1 -56C920.2 -37.3 918.2 -18.7 916.3 0C916.8 -5.3 917.4 -10.7 917.9 -16C921.5 -49.5 937.1 -98 970.6 -98C989 -98 1000.3 -76.4 998.4 -58C997.6 -50.7 996.8 -43.3 996 -36C994.2 -18.2 1004.7 0 1026.3 0C1048.5 0 1066.5 -13.7 1083.4 -30C1110.5 -56.1 1128.5 -83.5 1162.6 -98","len":3595.5,"segs":52,"bbox":[-2.3,-242.3,1164.9,127.3],"start":[0.0,2.5],"startTan":[0.999,0.035],"end":[1162.6,-98.0],"endTan":[0.918,-0.396],"dots":[[577.0,-150,0.5591,1.84,3.68]],"lifts":[],"startKind":"rise","lead":null},"websites":{"d":"M0 2.5C56.2 4.5 139.9 -15.5 145.8 -72C146.8 -81.3 147.8 -90.7 148.8 -100C146.5 -78 144.1 -56 141.8 -34C140.1 -17.7 151.9 0 168.3 0C190.5 0 201.6 -31.8 203.9 -54C205.5 -69.3 207.2 -84.7 208.8 -100C206.5 -78 204.1 -56 201.8 -34C200.1 -17.7 211.9 0 228.3 0C249.9 0 261.5 -30.4 263.7 -52C265.5 -68.6 266.7 -81.7 265.6 -98C283.3 -80.3 305.2 -66 328.2 -66C353 -66 393.7 -61.2 396.3 -86C397.1 -93.7 389.4 -100 381.8 -100C360.5 -100 350.5 -69.3 348.3 -48C345.6 -22.5 371.2 0 395.3 0C414 0 435.5 -13.7 452.4 -30C515.5 -90.8 567.4 -153.9 576.2 -237C577.5 -249.6 570.7 -265 558.1 -265C513.8 -265 506.7 -194.3 502 -150C498.2 -113.2 496 -84.4 497.3 -48C498.1 -25.3 511.3 0 534.3 0C557.8 0 579 -26.5 581.5 -50C583.4 -67.5 582.2 -81.3 578.6 -98C596.3 -80.3 618.2 -66 641.2 -66C667 -66 677.5 -83.9 689 -102C700.2 -83.2 707.1 -65 704.7 -42C702.7 -23 687.3 0 668.3 0C657 0 652.4 -11.1 646.4 -20C652.4 -11.1 657 0 668.3 0C675.6 0 682.9 0 690.3 0C720.8 0 762.1 -36.3 765.8 -72C766.8 -81.3 767.8 -90.7 768.8 -100C766.5 -78 764.1 -56 761.8 -34C760 -16.9 770.4 0 791.3 0C821.8 0 863.1 -36.3 866.8 -72C870.3 -105.3 873.8 -138.7 877.3 -172C872.5 -126 867.7 -80 862.8 -34C861 -16.9 871.4 0 892.3 0C903.7 0 920.7 -5.1 935.5 -12C967.4 -26.8 1010.3 -38.3 1013.8 -72C1015.1 -83.8 1008.4 -98 996.6 -98C973.4 -98 955.5 -69.2 953.1 -46C950.4 -20.5 979.4 0 1002.3 0C1021 0 1042.5 -13.7 1059.4 -30C1082.5 -52.2 1093.9 -75.2 1111 -102C1122.2 -83.2 1129.1 -65 1126.7 -42C1124.7 -23 1109.3 0 1090.3 0C1073.9 0 1069.1 -18.1 1060.4 -31C1069.1 -18.1 1073.9 0 1090.3 0C1097.6 0 1104.9 0 1112.3 0C1134.5 0 1152.5 -13.7 1169.4 -30C1196.5 -56.1 1214.5 -83.5 1248.6 -98","len":3657.0,"segs":52,"bbox":[-2.3,-267.3,1250.9,4.9],"start":[0.0,2.5],"startTan":[1.0,0.031],"end":[1248.6,-98.0],"endTan":[0.918,-0.396],"dots":[[774.0,-150,0.6456,1.84,3.68]],"lifts":[{"d":"M833.9 -120L917.9 -120","p0":[833.9,-120],"p1":[917.9,-120],"frac":0.7556}],"startKind":"rise","lead":null},"apps":{"d":"M0 2.5C46 4.1 92.4 3.8 127.4 -30C146.8 -48.7 159.1 -65.8 177.5 -85.4C186.2 -94.5 196.9 -100 208.8 -100C228.2 -100 249.2 -85.5 247.2 -66C249.2 -85.5 228.2 -100 208.8 -100C196.9 -100 186.2 -94.5 177.5 -85.4C167.8 -75 162.9 -63.5 161.5 -50C159 -26.5 174.8 0 198.3 0C219.6 0 242.4 -20.6 244.7 -42C245.5 -50 246.4 -58 247.2 -66C246.1 -55.3 245 -44.7 243.8 -34C242 -16.9 252.4 0 273.3 0C303.8 0 345.1 -36.3 348.8 -72C350 -82.7 351.1 -93.3 352.2 -104C344.2 -27.7 336.1 48.7 328.1 125C333.1 78 338 31 342.9 -16C346.4 -49.2 360.4 -98 393.6 -98C415.2 -98 426.8 -71.6 424.5 -50C422.1 -27.4 403.9 0 381.3 0C366.3 0 354.6 -3.5 342.4 -11C354.6 -3.5 366.3 0 381.3 0C391.3 0 401.3 0 411.3 0C441.8 0 483.1 -36.3 486.8 -72C488 -82.7 489.1 -93.3 490.2 -104C482.2 -27.7 474.1 48.7 466.1 125C471.1 78 476 31 480.9 -16C484.4 -49.2 498.4 -98 531.6 -98C553.2 -98 564.8 -71.6 562.5 -50C560.1 -27.4 541.9 0 519.3 0C504.3 0 492.6 -3.5 480.4 -11C492.6 -3.5 504.3 0 519.3 0C529.3 0 539.3 0 549.3 0C568 0 589.5 -13.7 606.4 -30C629.5 -52.2 640.9 -75.2 658 -102C669.2 -83.2 676.1 -65 673.7 -42C671.7 -23 656.3 0 637.3 0C620.9 0 616.1 -18.1 607.4 -31C616.1 -18.1 620.9 0 637.3 0C644.6 0 651.9 0 659.3 0C681.5 0 699.5 -13.7 716.4 -30C743.5 -56.1 761.5 -83.5 795.6 -98","len":2977.8,"segs":41,"bbox":[-2.3,-106.3,797.9,127.3],"start":[0.0,2.5],"startTan":[0.999,0.035],"end":[795.6,-98.0],"endTan":[0.918,-0.396],"dots":[],"lifts":[],"startKind":"rise","lead":null},"launch":{"d":"M0 2.5C46 4.1 92.4 3.8 127.4 -30C190.5 -90.8 242.4 -153.9 251.2 -237C252.5 -249.6 245.7 -265 233.1 -265C188.8 -265 181.7 -194.3 177 -150C173.2 -113.2 171 -84.4 172.3 -48C173.1 -25.3 183.8 0 209.3 0C228 0 249.5 -13.7 266.4 -30C285.8 -48.7 298.1 -65.8 316.5 -85.4C325.2 -94.5 335.9 -100 347.8 -100C367.2 -100 388.2 -85.5 386.2 -66C388.2 -85.5 367.2 -100 347.8 -100C335.9 -100 325.2 -94.5 316.5 -85.4C306.8 -75 301.9 -63.5 300.5 -50C298 -26.5 313.8 0 337.3 0C358.6 0 381.4 -20.6 383.7 -42C384.5 -50 385.4 -58 386.2 -66C385.1 -55.3 384 -44.7 382.8 -34C381 -16.9 391.4 0 412.3 0C442.8 0 484.1 -36.3 487.8 -72C488.8 -81.3 489.8 -90.7 490.8 -100C488.5 -78 486.1 -56 483.8 -34C482 -16.9 496.2 0 513.3 0C537 0 551.6 -32.2 554.1 -56C555.7 -70.7 557.2 -85.3 558.8 -100C556.5 -78 554.1 -56 551.8 -34C550 -16.9 560.4 0 581.3 0C631.9 0 609.8 -100 651.8 -100C672.2 -100 685.3 -76.5 683.1 -56C681.2 -37.3 679.2 -18.7 677.3 0C677.8 -5.3 678.4 -10.7 678.9 -16C682.5 -49.5 698.1 -98 731.6 -98C750 -98 761.3 -76.4 759.4 -58C758.6 -50.7 757.8 -43.3 757 -36C755.2 -18.2 765.7 0 787.3 0C806 0 827.5 -13.7 844.4 -30C863.8 -48.7 876.1 -65.8 894.5 -85.4C903.2 -94.5 913.9 -100 925.8 -100C939.6 -100 950.5 -92.3 956.8 -80.8C950.5 -92.3 939.6 -100 925.8 -100C913.9 -100 903.2 -94.5 894.5 -85.4C884.8 -75 879.9 -63.5 878.5 -50C875.9 -25 895.9 0 921.3 0C940 0 961.5 -13.7 978.4 -30C1041.5 -90.8 1093.4 -153.9 1102.2 -237C1103.5 -249.6 1096.7 -265 1084.1 -265C1039.5 -265 1030.7 -194.6 1026 -150C1020.8 -100 1015.5 -50 1010.3 0C1010.8 -5.3 1011.4 -10.7 1011.9 -16C1015.7 -52.2 1042.4 -98 1078.6 -98C1097 -98 1108.3 -76.4 1106.4 -58C1105.6 -50.7 1104.8 -43.3 1104 -36C1102.2 -18.2 1112.7 0 1134.3 0C1156.5 0 1174.5 -13.7 1191.4 -30C1218.5 -56.1 1236.5 -83.5 1270.6 -98","len":3808.1,"segs":54,"bbox":[-2.3,-267.3,1272.9,5.3],"start":[0.0,2.5],"startTan":[0.999,0.035],"end":[1270.6,-98.0],"endTan":[0.918,-0.396],"dots":[],"lifts":[],"startKind":"rise","lead":null},"growth":{"d":"M0 2.5C46 4.1 92.4 3.8 127.4 -30C146.8 -48.7 159.1 -65.8 177.5 -85.4C186.2 -94.5 196.9 -100 208.8 -100C228.2 -100 249.2 -85.5 247.2 -66C249.2 -85.5 228.2 -100 208.8 -100C196.9 -100 186.2 -94.5 177.5 -85.4C167.8 -75 162.9 -63.5 161.5 -50C159 -26.5 174.8 0 198.3 0C219.6 0 242.4 -20.6 244.7 -42C245.5 -50 246.4 -58 247.2 -66C242.4 -20 237.5 26 232.7 72C230.5 92.7 225.8 125 205.1 125C192 125 184.8 109.1 186.2 96C190.5 55.2 227.8 32.1 256.3 0C287.5 -35.2 310 -64.5 335.2 -104C341.2 -96.5 349 -92.8 358.8 -91C369.9 -89 370 -73.4 368.8 -62C367.8 -52.7 366.8 -43.3 365.8 -34C364 -16.9 374.4 0 395.3 0C414 0 435.5 -13.7 452.4 -30C471.8 -48.7 484.1 -65.8 502.5 -85.4C511.2 -94.5 521.9 -100 533.8 -100C538.5 -100 542.2 -99.3 546.5 -97.6C542.2 -99.3 538.5 -100 533.8 -100C521.9 -100 511.2 -94.5 502.5 -85.4C492.8 -75 487.9 -63.5 486.5 -50C484 -26.5 499.8 0 523.3 0C546.8 0 568 -26.5 570.5 -50C572.6 -70.1 564.4 -90.3 546.5 -97.6C598.2 -76.7 606.3 -66 615.2 -66C637.9 -66 660.6 -80 662.8 -100C660.4 -78 658.1 -56 655.8 -34C654.1 -17.7 665.9 0 682.2 0C704.5 0 715.6 -31.8 717.9 -54C719.5 -69.3 721.1 -84.7 722.8 -100C720.4 -78 718.1 -56 715.8 -34C714.1 -17.7 725.9 0 742.2 0C763.9 0 775.4 -30.4 777.7 -52C779.5 -68.6 780.7 -81.7 779.5 -98C797.3 -80.3 819.1 -66 842.2 -66C868.4 -66 888.1 -84.6 890.4 -106C892.7 -128 895 -150 897.3 -172C892.5 -126 887.6 -80 882.8 -34C881 -16.9 891.4 0 912.2 0C931 0 952.5 -13.7 969.4 -30C1032.4 -90.8 1084.4 -153.9 1093.2 -237C1094.5 -249.6 1087.7 -265 1075.1 -265C1030.5 -265 1021.7 -194.6 1017 -150C1011.8 -100 1006.5 -50 1001.2 0C1001.8 -5.3 1002.4 -10.7 1002.9 -16C1006.7 -52.2 1033.4 -98 1069.5 -98C1088 -98 1099.3 -76.4 1097.3 -58C1096.6 -50.7 1095.8 -43.3 1095 -36C1093.2 -18.2 1103.7 0 1125.2 0C1147.5 0 1165.5 -13.7 1182.4 -30C1209.5 -56.1 1227.4 -83.5 1261.5 -98","len":3778.8,"segs":56,"bbox":[-2.3,-267.3,1263.8,127.3],"start":[0.0,2.5],"startTan":[0.999,0.035],"end":[1261.5,-98.0],"endTan":[0.918,-0.396],"dots":[],"lifts":[{"d":"M853.9 -120L937.9 -120","p0":[853.9,-120],"p1":[937.9,-120],"frac":0.7162}],"startKind":"rise","lead":null}};
var BEATS = [
  ['hello', 'Hello', 'It starts with a conversation.', 'Tell us what you are building. We listen, ask the right questions and shape a plan together.'],
  ['design', 'Design', 'We shape how it looks and feels.', 'Research, wireframes and interfaces designed to feel effortless and look unmistakably yours.'],
  ['websites', 'Websites', 'Sites that load fast and convert.', 'Marketing sites, online stores and landing pages, built to perform and easy to update.'],
  ['apps', 'Apps', 'Apps people love to use.', 'Native iOS and Android apps and web apps, designed and built by one senior team.'],
  ['launch', 'Launch', 'Lift-off, handled.', 'App store submission, go-live, monitoring and a smooth handover. No drama on launch day.'],
  ['growth', 'Growth', 'Then we keep it growing.', 'Analytics, updates and improvements long after launch, so your product keeps earning.']
];

var story = document.getElementById('story');
if (!story) return;
var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
var MOB = innerWidth < 760;
matchMedia('(max-width: 759px)').addEventListener('change', function () { location.reload(); });
var NS = 'http://www.w3.org/2000/svg';
var W = MOB ? 400 : 1200;
var CTA = document.querySelector('.outro .scrib');
var SLOTS = {}; /* home page: blocks that sit under a beat's copy (the contact form, the work galleries); the line routes round them */
document.querySelectorAll('#story .story-slot').forEach(function (e) { SLOTS[+e.dataset.beat] = e; });
var SLOT = document.getElementById('contact');
function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var a in attrs) e.setAttribute(a, attrs[a]); if (parent) parent.appendChild(e); return e; }
function f1(n) { return (Math.round(n * 100) / 100).toString(); }

/* ---------- geometry helpers ---------- */
function cr(P) { /* Catmull-Rom through points -> cubic segments */
  var out = [];
  for (var j = 0; j < P.length - 1; j++) {
    var p0 = P[j - 1] || P[j], q1 = P[j], q2 = P[j + 1], p3 = P[j + 2] || q2;
    out.push([q1, [q1[0] + (q2[0] - p0[0]) / 6, q1[1] + (q2[1] - p0[1]) / 6], [q2[0] - (p3[0] - q1[0]) / 6, q2[1] - (p3[1] - q1[1]) / 6], q2]);
  }
  return out;
}
function dOf(cubs) {
  var d = 'M' + f1(cubs[0][0][0]) + ' ' + f1(cubs[0][0][1]);
  cubs.forEach(function (c) { d += 'C' + f1(c[1][0]) + ' ' + f1(c[1][1]) + ' ' + f1(c[2][0]) + ' ' + f1(c[2][1]) + ' ' + f1(c[3][0]) + ' ' + f1(c[3][1]); });
  return d;
}
function bez(c, t) {
  var u = 1 - t, a = u * u * u, b = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t;
  return [a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0], a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1]];
}
function unit(a, b) { var x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; }
function nrm(v) { var l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }
function docXY(e) { var x = 0, y = 0; while (e) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x, y]; }
/* a word's path (single M, absolute C only) -> cubic list, scaled by sc and placed at (ox, base) */
function wordCubs(d, sc, scy, ox, base) {
  var n = d.match(/-?\d+(?:\.\d+)?/g).map(Number), P = [], i, out = [];
  for (i = 0; i < n.length; i += 2) P.push([ox + n[i] * sc, base + n[i + 1] * scy]);
  for (i = 1; i + 2 < P.length; i += 3) out.push([P[i - 1], P[i], P[i + 1], P[i + 2]]);
  return out;
}
function straight(P0, T, len) { var P1 = [P0[0] + T[0] * len, P0[1] + T[1] * len]; return [[P0, [P0[0] + T[0] * len / 3, P0[1] + T[1] * len / 3], [P1[0] - T[0] * len / 3, P1[1] - T[1] * len / 3], P1]]; }
function hermite(P0, T0, P1, T1, h0, h1) { return [P0, [P0[0] + T0[0] * h0, P0[1] + T0[1] * h0], [P1[0] - T1[0] * h1, P1[1] - T1[1] * h1], P1]; }

/* ---------- connectors: explicit waypoint chains of cubic Hermite segments (exact tangents at every waypoint, so G1 everywhere) ---------- */
function chain(wps) { /* wps: [[x, y, tx, ty], ...] */
  var out = [];
  for (var i = 0; i + 1 < wps.length; i++) {
    var a = wps[i], b = wps[i + 1], c = Math.hypot(b[0] - a[0], b[1] - a[1]), h = c * (a[4] || .4), h2 = c * (b[5] || .4);
    out.push(hermite([a[0], a[1]], [a[2], a[3]], [b[0], b[1]], [b[2], b[3]], h, h2));
  }
  return out;
}
function curvMin(cubs) { /* smallest radius of curvature along a cubic list */
  var m = 1e9;
  cubs.forEach(function (c, ci) {
    for (var i = 0; i <= 20; i++) {
      var t = i / 20, u = 1 - t;
      var dx = 3 * (u * u * (c[1][0] - c[0][0]) + 2 * u * t * (c[2][0] - c[1][0]) + t * t * (c[3][0] - c[2][0]));
      var dy = 3 * (u * u * (c[1][1] - c[0][1]) + 2 * u * t * (c[2][1] - c[1][1]) + t * t * (c[3][1] - c[2][1]));
      var fx = 6 * (u * (c[2][0] - 2 * c[1][0] + c[0][0]) + t * (c[3][0] - 2 * c[2][0] + c[1][0]));
      var fy = 6 * (u * (c[2][1] - 2 * c[1][1] + c[0][1]) + t * (c[3][1] - 2 * c[2][1] + c[1][1]));
      var sp = dx * dx + dy * dy, k = Math.abs(dx * fy - dy * fx) / Math.pow(sp, 1.5);
      if (k > 1e-9 && 1 / k < m) { m = 1 / k; curvMin.at = [ci, cubs.length, Math.round(bez(c, t)[0]), Math.round(bez(c, t)[1])]; }
    }
  });
  return m;
}
function clearance(cubs, rects) { /* smallest distance from the line to any rect (negative = inside) */
  var m = 1e9;
  cubs.forEach(function (c) { for (var i = 0; i <= 24; i++) { var p = bez(c, i / 24);
    rects.forEach(function (r) { var dx = Math.max(r[0] - p[0], 0, p[0] - r[2]), dy = Math.max(r[1] - p[1], 0, p[1] - r[3]); m = Math.min(m, (dx || dy) ? Math.hypot(dx, dy) : -1); }); } });
  return m;
}


/* ---------- build ---------- */
var buildToken = 0, ST = [], splits = [], lenis = null, built = null;
function teardown() {
  buildToken++;
  ST.forEach(function (s) { s.kill(); }); ST = [];
  splits.forEach(function (s) { s.revert(); }); splits = [];
  story.innerHTML = '';
}
/* sit the drawing on a whole pixel so thin strokes and the pen dot rasterise identically */
function snapStory() { story.style.top = '0px'; var fr = story.getBoundingClientRect().top + scrollY; story.style.top = (Math.ceil(fr - .001) - fr).toFixed(3) + 'px'; }
function nrm2(x, y) { return nrm([x, y]); }

function build() {
  var tb0 = performance.now();
  teardown(); var myBuild = buildToken;
  var vh = innerHeight, k = story.clientWidth / W;
  var maxInk = Math.max.apply(null, BEATS.map(function (b) { return WORDS[b[0]].bbox[2] - WORDS[b[0]].bbox[0]; }));
  var SC = MOB ? .80 * W / maxInk : .40, XH = 100 * SC, X = XH; /* mobile: words leave a lane on the right for the trail to run down */
  var PITCH = MOB ? 500 : 600, TOP = MOB ? 190 : 250, TAIL = MOB ? 340 : 300;
  var H = TOP + 5 * PITCH + TAIL, shift = 0;
  var SW = Math.max(STEM * SC, 1.8 / k); /* ONE stroke width for words, connectors, crossbars, i-dot rings, CTA loop */
  var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true' }, story);
  svg.style.pointerEvents = 'none';
  story.style.overflowX = MOB ? 'clip' : ''; /* mobile: the trail turns round just off the left edge */
  snapStory();

  /* copy blocks first (their rects constrain the connectors) */
  var rects = [], words = [];
  BEATS.forEach(function (b, i) {
    var wd0 = WORDS[b[0]], left = MOB ? true : i % 2 === 0, base = TOP + i * PITCH + shift, bb = wd0.bbox, tx = 1;
        var w = (bb[2] - bb[0]) * SC * tx;
    var x = MOB ? W * .04 - bb[0] * SC : (left ? W * .27 - bb[0] * SC : W * .82 - bb[2] * SC);
    var bt = document.createElement('div'); bt.className = 'bt';
    bt.innerHTML = '<h2>' + b[2] + '</h2><p>' + b[3] + '</p>';
    var under = MOB || left;
    if (MOB) { bt.style.top = ((base + Math.max(bb[3], 0) * SC + 56) * k) + 'px'; bt.style.left = '5%'; bt.style.width = '72%'; }
    else { bt.style.top = ((base + (under ? Math.max(bb[3], 0) * SC + 40 : 0) + 34) * k) + 'px'; bt.style.left = '6%'; bt.style.width = '26%'; }
    story.appendChild(bt);
    var sx = bt.offsetLeft / k, sy = bt.offsetTop / k;
    var rc = [sx, sy, sx + bt.offsetWidth / k, sy + bt.offsetHeight / k];
    var SL = SLOTS[i];
    if (SL) { /* the block joins this beat's copy: everything below moves down by its height */
      var sTop = rc[3] + (MOB ? 34 : 48);
      var dl = (MOB ? SL.dataset.ml : SL.dataset.dl) || (MOB ? 5 : 6), dw = (MOB ? SL.dataset.mw : SL.dataset.dw) || (MOB ? 84 : 50);
      SL.style.cssText = 'position:absolute;margin:0;max-width:none;left:' + dl + '%;width:' + dw + '%;top:' + (sTop * k) + 'px';
      story.appendChild(SL);
      var sB = sTop + SL.offsetHeight / k, sR = (SL.offsetLeft + SL.offsetWidth) / k;
      shift += sB - rc[3]; rc = [rc[0], rc[1], Math.max(rc[2], sR), sB];
    }
    rects.push(rc);
    var pad = .25 * XH;
    words.push({ i: i, key: b[0], D: wd0, sx: tx, base: base, x: x, w: w, left: left, under: under, bt: bt, rect: rc,
      ink: [x + bb[0] * SC * tx, base + bb[1] * SC, x + bb[2] * SC * tx, base + bb[3] * SC],
      bbox: [x + bb[0] * SC * tx - pad, base + bb[1] * SC - pad, x + bb[2] * SC * tx + pad, base + Math.max(bb[3], 8) * SC + pad] });
  });

  if (shift) { H += shift; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); }

  /* outro: CTA rect and text rects in svg coordinates */
  var cta = null, ctaRect = null;
  if (CTA) {
    var sd = docXY(story), cd = docXY(CTA);
    var cx0 = (cd[0] - sd[0]) / k, cy0 = (cd[1] - sd[1]) / k;
    cta = { x0: cx0, y0: cy0, x1: cx0 + CTA.offsetWidth / k, y1: cy0 + CTA.offsetHeight / k };
    document.querySelectorAll('.outro h2, .outro p').forEach(function (t) {
      var r = document.createRange(); r.selectNodeContents(t);
      var rs = r.getClientRects(), mn = 1e9, mx = -1e9, i;
      for (i = 0; i < rs.length; i++) { mn = Math.min(mn, rs[i].left); mx = Math.max(mx, rs[i].right); }
      var td = docXY(t);
      rects.push([(mn + scrollX - sd[0]) / k, (td[1] - sd[1]) / k, (mx + scrollX - sd[0]) / k, (td[1] + t.offsetHeight - sd[1]) / k]);
    });
    ctaRect = [cta.x0 + 8, cta.y0 + 8, cta.x1 - 8, cta.y1 - 8];
    rects.push(ctaRect);
  }

  /* word geometry in svg space */
  words.forEach(function (wd) {
    wd.cubs = wordCubs(wd.D.d, SC * wd.sx, SC, wd.x, wd.base);
    wd.start = wd.cubs[0][0]; wd.startTan = unit(wd.cubs[0][0], wd.cubs[0][1]);
    var lc = wd.cubs[wd.cubs.length - 1]; wd.exit = lc[3]; wd.T0 = unit(lc[2], lc[3]);
    if (wd.D.lead) { var lp = wd.D.lead.pt; wd.P = [wd.x + lp[0] * SC * wd.sx, wd.base + lp[1] * SC]; wd.TP = wd.D.lead.tan; wd.leadN = wd.D.lead.n;
      var LN = { websites: 2 }[wd.key]; /* enter the w nearer its tip so the approach is a soft diagonal instead of a vertical run up its stem */
      if (LN) { var lc2 = wd.cubs[LN - 1]; wd.P = lc2[3]; wd.TP = unit(lc2[3], lc2[2]); wd.leadN = LN; } }
    else { wd.P = wd.start; wd.TP = wd.startTan; wd.leadN = 0; }
  });

  /* ---------- connectors: waypoint chains of cubic Hermite segments (exact tangents at every waypoint) ---------- */
  var conns = [], loop = null;
  function wp(x, y, tx, ty, h0, h1) { var t = nrm([tx, ty]); return [x, y, t[0], t[1], h0, h1]; }
  function exitWps(i) { /* leave the word along its own exit stroke, crest wide, then turn clockwise into a long descent */
    var wd = words[i], E = wd.exit, T0 = wd.T0, dx = E[0] + 2.4 * X;
    if (wd.under) dx = Math.max(dx, wd.rect[2] + .8 * X);
    if (MOB) { /* crest, then turn down into the lane right of the copy */
      dx = Math.min(W - 22, Math.max(E[0] + 1.6 * X, wd.rect[2] + 1.3 * X));
      var cw = dx - E[0];
      return [[E[0], E[1], T0[0], T0[1], .5, .45], wp(E[0] + Math.min(.95 * X, .55 * cw), E[1] - Math.min(X, .5 * cw), 1, 0, .5, .5), wp(dx, E[1] + .5 * X, .05, 1, .5, .5)];
    }
    dx = Math.min(dx, W - 36);
    return [[E[0], E[1], T0[0], T0[1], .5, .45], wp(E[0] + 1.1 * X, E[1] - 1.4 * X, 1, 0, .5, .5), wp(dx, E[1] + .2 * X, .3, .95, .5, .5)];
  }
  function intoWps(nx, rl) { /* the scoop that arrives at the next word's entry point from the left, below: wide radii, tangent into the first stroke */
    var P = nx.P, TP = nx.TP, B;
    if (MOB) B = [P[0] - 1.2 * X, P[1] + (TP[1] < -.95 ? 1.1 : .8) * X];
    else B = [P[0] - (rl ? 1.9 : 2.2) * X, P[1] + (rl ? .9 : .8) * X];
    if (!MOB || rl) return [wp(P[0], P[1], TP[0], TP[1], .62, .62)];
    return [wp(B[0], B[1], 1, 0, .6, .6), wp(P[0], P[1], TP[0], TP[1], .55, .55)];
  }
  function ltr(i) { /* left word -> right word: one long S down the middle, wide scoop in from the left */
    var w = exitWps(i), nx = words[i + 1], P = nx.P, wd = words[i];
    if (SLOTS[i]) w.push(wp(Math.max(w[2][0], wd.rect[2] + 1.2 * X), wd.rect[3] - .5 * X, -.12, 1, .5, .5)); /* a tall block (the contact form): keep descending clear of its right side */
    w.push(wp(P[0] - 4.4 * X, P[1] - 2.8 * X, .5, .87, .55, .6));
    return w.concat(intoWps(nx));
  }
  function rtl(i) { /* right word (desktop) or any word (mobile) -> next word on the left: long diagonal sweep, shallow wave, wide round scoop into the next word */
    var wd = words[i], nx = words[i + 1], w = exitWps(i), Dn = w[2], P = nx.P;
    var yLow = Math.max(wd.rect[3], wd.base + Math.max(wd.D.bbox[3], 0) * SC), nTop = nx.base + nx.D.bbox[1] * SC;
    var yr = (yLow + nTop) / 2, xr = MOB ? Math.min(W - 36, Math.max(Dn[0] + .3 * X, wd.rect[2] + .9 * X)) : Math.min(W - 30, Dn[0] + .3 * X);
    var rA = 2.65 * X, yb = wd.rect[3] + .8 * X, Qx, Qy, Ax = P[0] - 1.2 * X;
    if (MOB) { Qx = P[0] - 1.5 * X; Qy = P[1]; } else { Qx = Ax - 3.2 * X; Qy = P[1] - 2.5 * X; }
    var Ty = Qy - 2 * rA;
    if (MOB) {
      w.push(wp(xr, Dn[1] + 2.2 * X, -.1, 1, .45, .45));
      w.push(wp(xr - .15 * X, yb, -.08, 1, .45, .45));
      w.push(wp((xr + Qx) / 2, Ty - .5 * X, -1, .2, .45, .45));
    } else {
      w.push(wp(xr, Dn[1] + 2.6 * X, -.12, 1, .5, .5));
      w.push(wp(W * .80, yr - .5 * X, -1, .3, .5, .5));
    }
    /* a big, slow reversal well left of and above the word (radius 2.5 x-heights), then a long level lead-in run into the word */
    w.push(wp(Qx, Ty, -1, 0, .4, .4));
    w.push(wp(Qx - rA, Qy - rA, 0, 1, .4, .4));
    w.push(wp(Qx, Qy, 1, 0, .4, .4));
    if (!MOB) w.push(wp(Ax, P[1], 1, 0, .4, .4));
    w.push(wp(P[0], P[1], nx.TP[0], nx.TP[1], .33, .33));
    return w;
  }
  function endWps(i) { /* growth: leave, then run to the CTA loop (or the tail on the home page) */
    var w = exitWps(i), Dn = w[2], wd = words[i];
    var xr = MOB ? Math.min(W - 36, Math.max(Dn[0] + .3 * X, wd.rect[2] + .9 * X)) : Math.min(W - 24, Dn[0] + .3 * X), tg;
    if (cta) {
      var ccx = (cta.x0 + cta.x1) / 2, ccy = (cta.y0 + cta.y1) / 2, ra = (cta.x1 - cta.x0) / 2 + 26, rb = (cta.y1 - cta.y0) / 2 + 17, LP = [];
      for (var s = 0; s <= 66; s++) {
        var u = s / 66 * 1.15, th = Math.PI / 2 + u * 2 * Math.PI, rr2 = 1 + .09 * u;
        LP.push([ccx + ra * rr2 * Math.cos(th), ccy + rb * rr2 * Math.sin(th) + 2 * Math.sin(th * 2)]);
      }
      loop = cr(LP); var ls = loop[0][0], lt = unit(loop[0][0], loop[0][1]);
      tg = [ls[0], ls[1], lt[0], lt[1]];
      var yEnd = tg[1], rr = 1.4 * X;
      w.push(wp(xr, Math.max(yEnd - rr - 3 * X, wd.rect[3] + 2 * X, wd.base + 3.2 * X), 0, 1, .4, .4));
      w.push(wp(xr, yEnd - rr, 0, 1, .4, .4)); w.push(wp(xr - rr, yEnd + .25 * X, -1, 0, .4, .4));
    } else {
      tg = [W * .56, H - 4, 0, 1];
      var y1 = MOB ? Math.max(wd.rect[3] + 1.5 * X, wd.base + 3 * X) : wd.base + 2.9 * X;
      w.push(wp(xr, y1, 0, 1, .4, .4));
      w.push(wp((xr + tg[0]) / 2 + .6 * X, y1 + .55 * (H - 4 - y1), -1, .5, .4, .4));
    }
    w.push(wp(tg[0], tg[1], tg[2], tg[3], .4, .4));
    return w;
  }
  /* mobile: a visible trail. The line crests off the word, runs down the lane right of the copy, turns under it and sweeps
     left across the screen, leaving the left edge above the next word; it comes back in from the left edge on the next word's
     baseline (the short turn-around off-screen is a pen lift). The last word runs down the lane to the CTA loop / page tail. */
  function mobConn(i) {
    var wd = words[i], nx = words[i + 1], w = exitWps(i), A;
    if (!nx) { w = endWps(i); A = chain(w); conns[i] = { cubs: A, wps: w, retr: 0, n0: A.length }; return; }
    var xr = w[2][0], yb = Math.max(wd.rect[3] - .2 * X, w[2][1] + 1.5 * X);
    var yOut = nx.base + nx.D.bbox[1] * SC - .9 * X;
    w.push(wp(xr - .3 * X, yb, -.1, 1, .27, .5));  /* leaning gently down the lane, then ... */
    w.push(wp(-16, yOut, -.96, .28, .45, .45));    /* ... one wide, round swoosh under the copy that flattens as it leaves the left edge */
    A = chain(w);
    var Ae = A[A.length - 1][3], Ls = nx.P[0] + 14, B0 = [nx.P[0] - nx.TP[0] * Ls, nx.P[1] - nx.TP[1] * Ls], Bc = straight(B0, nx.TP, Ls), Bs = Bc[0][0];
    conns[i] = { cubs: A.concat([[Ae, Ae, Bs, Bs]], Bc), wps: w, retr: 0, n0: A.length + 1 + Bc.length, J: A.length };
  }
  words.forEach(function (wd, i) {
    var w, cubs, nx = words[i + 1], retr = 0;
    if (MOB) { mobConn(i); return; }
    if (i === 5) w = endWps(5); else w = (MOB || !wd.left) ? rtl(i) : ltr(i);
    cubs = chain(w);
    if (nx && nx.leadN) { /* follow the first lead.n cubics of the next word backwards, so the word starts by reversing over this ink */
      for (var q = nx.leadN - 1; q >= 0; q--) { var c = nx.cubs[q]; cubs.push([c[3], c[2], c[1], c[0]]); retr++; }
    }
    conns[i] = { cubs: cubs, wps: w, retr: retr, n0: cubs.length - retr };
  });
  finish();

  function finish() {
  /* ---------- ONE path for the whole story ---------- */
  var all = [], pieces = [];
  words.forEach(function (wd, i) {
    pieces.push({ kind: 'word', wd: wd, a: all.length }); all = all.concat(wd.cubs); pieces[pieces.length - 1].b = all.length;
    pieces.push({ kind: 'conn', a: all.length, J: conns[i].J == null ? null : all.length + conns[i].J }); all = all.concat(conns[i].cubs); pieces[pieces.length - 1].b = all.length;
  });
  if (loop) { pieces.push({ kind: 'loop', a: all.length }); all = all.concat(loop); pieces[pieces.length - 1].b = all.length; }
  var g = el('g', {}, svg);
  /* arc length as the browser measures it (so it matches the dash), taken per piece and accumulated: anchors every 2 cubics, own dense polyline in between */
  var tmp = el('path', {}, svg), NC = all.length, DN = 80, own = [0], poly = [], j, t;
  for (j = 0; j < NC; j++) {
    for (t = 0; t < DN; t++) { var q = bez(all[j], t / DN), pl = poly.length ? poly[poly.length - 1] : null; poly.push(q); own.push(own[own.length - 1] + (pl ? Math.hypot(q[0] - pl[0], q[1] - pl[1]) : 0)); }
  }
  own.shift(); poly.push(all[NC - 1][3]); own.push(own[own.length - 1] + Math.hypot(all[NC - 1][3][0] - poly[poly.length - 2][0], all[NC - 1][3][1] - poly[poly.length - 2][1]));
  var ancJ = [], ancL = [], cum = 0;
  pieces.forEach(function (p, pi) {
    var full, base0 = 0, lenA = 0;
    if (p.J != null) { tmp.setAttribute('d', dOf(all.slice(p.a, p.J))); lenA = tmp.getTotalLength(); tmp.setAttribute('d', dOf(all.slice(p.J + 1, p.b))); full = lenA + tmp.getTotalLength(); p.lenA = lenA; }
    else { tmp.setAttribute('d', dOf(all.slice(p.a, p.b))); full = tmp.getTotalLength(); }
    p.L0 = cum;
    function lenTo(jj) { if (p.J != null && jj > p.J) { if (jj === p.J + 1) return lenA; tmp.setAttribute('d', dOf(all.slice(p.J + 1, jj))); return lenA + tmp.getTotalLength(); } if (jj <= p.a) return 0; tmp.setAttribute('d', dOf(all.slice(p.a, jj))); return tmp.getTotalLength(); }
    var idx = []; for (var jj = p.a; jj < p.b; jj += 2) idx.push(jj);
    if (p.J != null) { idx = idx.filter(function (q) { return q < p.J; }); idx.push(p.J, p.J + 1); for (var q2 = p.J + 3; q2 < p.b; q2 += 2) idx.push(q2); }
    idx.forEach(function (jj) { if (jj === p.a && pi) return; ancJ.push(jj); ancL.push(cum + lenTo(jj)); });
    cum += full; p.L1 = cum;
    ancJ.push(p.b); ancL.push(cum);
  });
  var total = cum;
  svg.removeChild(tmp);
  var ancO = ancJ.map(function (jj) { return own[jj * DN]; });
  function ptAt(L) {
    L = Math.max(0, Math.min(total, L));
    var lo = 0, hi = ancL.length - 1;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (ancL[m] <= L) lo = m; else hi = m; }
    var r = (L - ancL[lo]) / Math.max(1e-9, ancL[hi] - ancL[lo]), ol = ancO[lo] + (ancO[hi] - ancO[lo]) * r;
    var a = ancJ[lo] * DN, b = ancJ[hi] * DN;
    while (b - a > 1) { var m2 = (a + b) >> 1; if (own[m2] <= ol) a = m2; else b = m2; }
    var span = own[b] - own[a] || 1, rr = Math.max(0, Math.min(1, (ol - own[a]) / span));
    return [poly[a][0] + (poly[b][0] - poly[a][0]) * rr, poly[a][1] + (poly[b][1] - poly[a][1]) * rr];
  }

  /* ---------- visible ink: plain round-capped strokes of ONE width, revealed by dash length (no masks, no fills) ---------- */
  var dash = [], dots = [], lifts = [];
  function strokeEl(tag, attrs, w) {
    var e = el(tag, attrs, g);
    e.style.fill = 'none'; e.style.stroke = 'var(--fg)'; e.style.strokeLinecap = 'round'; e.style.strokeLinejoin = 'round'; e.setAttribute('stroke-width', f1(w));
    return e;
  }
  function mkDash(e, a, b) { /* reveal e between master lengths a..b */
    var o = e.getTotalLength(), d = { el: e, own: o, L0: a, L1: Math.max(a + 1e-6, b) };
    e.style.strokeDasharray = f1(o + 4) + ' ' + f1(o + 4); e.style.strokeDashoffset = f1(o + 4); e.style.visibility = 'hidden';
    dash.push(d); return d;
  }
  pieces.forEach(function (p, pi) {
    if (p.J != null) { /* pen lift: two separate strokes, one up to the right edge, one from the left edge */
      mkDash(strokeEl('path', { d: dOf(all.slice(p.a, p.J)) }, SW), p.L0, p.L0 + p.lenA);
      mkDash(strokeEl('path', { d: dOf(all.slice(p.J + 1, p.b)) }, SW), p.L0 + p.lenA, p.L1);
    } else { var e = strokeEl('path', { d: dOf(all.slice(p.a, p.b)) }, SW); mkDash(e, p.L0, p.L1); }
    if (p.kind !== 'word') return;
    var wd = p.wd, D = wd.D;
    (D.dots || []).forEach(function (dd) {
      var cx = wd.x + dd[0] * SC * wd.sx, cy = wd.base + dd[1] * SC, R = Math.max((dd[3] + dd[4] / 2) * SC, 1.15 * SW), L0 = p.L0 + dd[2] * (p.L1 - p.L0);
      var c = el('circle', { cx: f1(cx), cy: f1(cy), r: f1(R) }, g); /* solid dot: a disc of radius R, grown by the pen (stroke-less) */
      c.style.fill = 'var(--fg)'; c.style.stroke = 'none'; c.style.visibility = 'hidden';
      dash.push({ el: c, dot: R, own: 1, L0: L0, L1: L0 + .35 * XH });
      var pts = []; for (var s = 0; s < 24; s++) pts.push([cx + R * Math.cos(s / 24 * 2 * Math.PI), cy + R * Math.sin(s / 24 * 2 * Math.PI)]);
      lifts.push({ L: L0, pts: pts, w: 0 });
    });
    (D.lifts || []).forEach(function (lf) {
      var a = [wd.x + lf.p0[0] * SC * wd.sx, wd.base + lf.p0[1] * SC], b = [wd.x + lf.p1[0] * SC * wd.sx, wd.base + lf.p1[1] * SC], L0 = p.L0 + lf.frac * (p.L1 - p.L0);
      var c = strokeEl('path', { d: 'M' + f1(a[0]) + ' ' + f1(a[1]) + 'L' + f1(b[0]) + ' ' + f1(b[1]) }, SW);
      mkDash(c, L0, L0 + .8 * XH);
      var n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))), pts = [];
      for (var s = 0; s <= n; s++) pts.push([a[0] + (b[0] - a[0]) * s / n, a[1] + (b[1] - a[1]) * s / n]);
      lifts.push({ L: L0, pts: pts, w: SW });
    });
  });
  /* the pen: a fountain-pen nib whose tip sits on the ink, held at a fixed writing slant (body up and to the right) */
  var pen = el('g', {}, svg), nib = el('g', { transform: 'scale(' + (1 / k).toFixed(4) + ') rotate(38)' }, pen);
  var nibA = 38;
  el('path', { d: 'M0 0C1.6 -4.5 7 -11 7 -18.5L6.4 -27H-6.4L-7 -18.5C-7 -11 -1.6 -4.5 0 0Z', fill: 'var(--fg)' }, nib);
  el('path', { d: 'M-6.4 -27H6.4L6.9 -33.5Q7 -35 5.5 -35H-5.5Q-7 -35 -6.9 -33.5Z', fill: 'var(--fg)', opacity: '.78' }, nib);
  el('path', { d: 'M0 -1.6V-12.6', stroke: 'var(--bg)', 'stroke-width': '1.1', 'stroke-linecap': 'round', fill: 'none' }, nib);
  el('circle', { cx: 0, cy: -14.6, r: 1.9, fill: 'var(--bg)' }, nib);
  pen.style.willChange = 'transform'; pen.style.opacity = 0; pen.style.transition = 'opacity .2s';

  var curL = -1;
  function setLen(L) {
    L = Math.max(0, Math.min(total, L));
    if (L === curL) return; curL = L;
    for (var j = 0; j < dash.length; j++) {
      var dp = dash[j], f = Math.max(0, Math.min(1, (L - dp.L0) / (dp.L1 - dp.L0)));
      if (dp.dot) { dp.el.setAttribute('r', (dp.dot * Math.min(1, f * 1.0)).toFixed(2)); dp.el.style.visibility = f < .08 ? 'hidden' : ''; continue; }
      var v = f >= 1 ? dp.own : Math.max(0, f * dp.own - SW / 2); /* the round cap puts the ink tip exactly on the pen */
      dp.el.style.strokeDashoffset = v >= dp.own - .01 ? '0' : (dp.own + 4 - v).toFixed(2);
      dp.el.style.visibility = v < .05 ? 'hidden' : '';
    }
    var p = ptAt(L);
    pen.style.transform = 'translate(' + p[0].toFixed(2) + 'px,' + p[1].toFixed(2) + 'px)';
    /* keep the whole nib on the page: near the right edge it leans back towards upright (then up-left) instead of poking off-screen */
    var room = (W - p[0]) * k - 9, ang = Math.max(-38, Math.min(38, Math.asin(Math.max(-1, Math.min(1, room / 36))) * 180 / Math.PI));
    if (ang !== nibA) { nibA = ang; nib.setAttribute('transform', 'scale(' + (1 / k).toFixed(4) + ') rotate(' + ang.toFixed(1) + ')'); }
    var lift = false; for (var q = 0; q < pieces.length; q++) if (pieces[q].J != null && Math.abs(L - pieces[q].L0 - pieces[q].lenA) < 1e-3) lift = true;
    pen.style.opacity = (L < .05 || lift) ? 0 : 1;
  }

  /* ---------- scroll timing: scrollY -> length, piecewise linear and monotone ---------- */
  var docTop = story.getBoundingClientRect().top + scrollY;
  var maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  var tPrev = Math.max(0, docTop - .64 * vh);
  words.forEach(function (wd, i) {
    var bd = docTop + wd.base * k, pc = pieces[i * 2], cn = pieces[i * 2 + 1];
    wd.t0 = Math.max(tPrev + 40, bd - .64 * vh); wd.t1 = Math.max(wd.t0 + 80, bd - .38 * vh);
    pc.t0 = wd.t0; pc.t1 = wd.t1; cn.t0 = wd.t1; tPrev = wd.t1;
    if (i) pieces[i * 2 - 1].t1 = wd.t0;
  });
  var cEnd = pieces[11], loopP = loop ? pieces[12] : null, tEnd;
  if (cta) {
    var ctaC = docTop + ((cta.y0 + cta.y1) / 2) * k;
    tEnd = Math.min(Math.max(ctaC - .5 * vh, tPrev + 500), maxScroll - 4);
    var loopT0 = Math.max(cEnd.t0 + 160, tEnd - Math.max(.22 * vh, 140));
    if (loopT0 > tEnd - 60) loopT0 = tEnd - 60;
    cEnd.t1 = loopT0; loopP.t0 = loopT0; loopP.t1 = tEnd;
  } else {
    tEnd = Math.min(Math.max(docTop + H * k - .6 * vh, tPrev + 200), maxScroll - 4);
    cEnd.t1 = tEnd;
  }
  if (cEnd.t1 <= cEnd.t0 + 20) cEnd.t1 = cEnd.t0 + 20;
  if (tEnd <= cEnd.t1) tEnd = cEnd.t1 + 20;
  if (loopP && loopP.t1 <= loopP.t0 + 20) loopP.t1 = loopP.t0 + 20;
  function lenAt(y) {
    var first = pieces[0];
    if (y <= first.t0) return 0;
    for (var i = 0; i < pieces.length; i++) {
      var p = pieces[i];
      if (y < p.t1) return p.L0 + (p.L1 - p.L0) * Math.max(0, (y - p.t0) / Math.max(1e-6, p.t1 - p.t0));
    }
    return total;
  }

  /* ---------- geometry self-check (rules R1-R6), in svg units ---------- */
  function dense(cubs, n) { var o = [], s = 0, prev = null; cubs.forEach(function (c) { for (var i = 0; i < n; i++) { var p = bez(c, i / n); if (prev) s += Math.hypot(p[0] - prev[0], p[1] - prev[1]); o.push([p[0], p[1], s]); prev = p; } }); var e = cubs[cubs.length - 1][3]; s += prev ? Math.hypot(e[0] - prev[0], e[1] - prev[1]) : 0; o.push([e[0], e[1], s]); return o; }
  function segX(a, b, c, d) { function o(p, q, r) { return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); } var d1 = o(a, b, c), d2 = o(a, b, d), d3 = o(c, d, a), d4 = o(c, d, b); return d1 * d2 < 0 && d3 * d4 < 0; }
  function angDeg(a, b) { return Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))) * 180 / Math.PI; }
  function check() {
    var wl = words.map(function (wd) { return dense(wd.cubs, 12); }), out = [], dn = conns.map(function (c) { if (c.J == null) return dense(c.cubs.slice(0, c.n0), 16); var a = dense(c.cubs.slice(0, c.J), 16), b = dense(c.cubs.slice(c.J + 1), 16), o = a[a.length - 1][2]; b.forEach(function (p, q) { p[2] += o; if (!q) p[3] = true; }); return a.concat(b); }); /* mobile: the off-screen span is a pen lift, so the two visible strokes are checked separately (b[0][3] marks the break) */
    conns.forEach(function (c, i) {
      var wd = words[i], nx = words[i + 1], pts = dn[i], tot = pts[pts.length - 1][2], r = {}, m, p, q;
      var chs = c.J == null ? [c.cubs.slice(0, c.n0)] : [c.cubs.slice(0, c.J), c.cubs.slice(c.J + 1)], rcs = rects.filter(function (rc) { return rc !== ctaRect; });
      r.rmin = Math.min.apply(null, chs.map(function (h) { return curvMin(h); })) / X; r.rat = curvMin.at;
      r.clear = Math.min.apply(null, chs.map(function (h) { return clearance(h, rcs); })) / X;
      /* edge */
      r.edge = Math.min.apply(null, pts.filter(function (p) { return c.J == null || (p[0] >= 14 && p[0] <= W - 14); }).map(function (p) { return Math.min(p[0], W - p[0]); }));
      /* R3 distance from word centrelines */
      m = 1e9;
      pts.forEach(function (p) { if (p[2] < .9 * X || (nx && tot - p[2] < 1.8 * X)) return; wl.forEach(function (w, wi) { for (var a = 0; a < w.length; a++) { var d = Math.hypot(p[0] - w[a][0], p[1] - w[a][1]); if (d < m) { m = d; r.inkAt = [Math.round(p[0]), Math.round(p[1]), wi, Math.round(p[2] / X * 10) / 10]; } } }); });
      r.ink = (m - SW) / X; /* needs >= .55 */
      /* cross */
      var cx = 0, mine = pts, oth = [];
      for (var a = 0; a + 3 < mine.length; a++) for (var b = a + 3; b + 1 < mine.length; b++) if (!mine[a + 1][3] && !mine[b + 1][3] && segX(mine[a], mine[a + 1], mine[b], mine[b + 1])) cx++;
      dn.forEach(function (o, oi) { if (oi <= i) return; for (var a = 0; a + 1 < mine.length; a++) for (var b = 0; b + 1 < o.length; b++) if (!mine[a + 1][3] && !o[b + 1][3] && segX(mine[a], mine[a + 1], o[b], o[b + 1])) cx++; });
      r.cross = cx;
      /* R1 */
      m = true; pts.forEach(function (p) { if (p[2] <= 1.0 * X && p[0] < wd.exit[0] - .02 * X) m = false; });
      for (var a = 1; a < pts.length && pts[a][2] <= 1.0 * X; a++) if (pts[a][0] < pts[a - 1][0] - 1e-6) m = false;
      r.exitMono = m;
      /* R2 */
      if (nx) { var P = nx.P, ok = true, bx = nx.ink; var bi = 0; pts.forEach(function (p, qi) { if (p[3]) bi = qi; }); pts.forEach(function (p, qi) { var d = tot - p[2]; if (qi >= bi && d <= 1.2 * X) { if (p[0] > P[0] + .05 * X) ok = false; var dP = Math.hypot(p[0] - P[0], p[1] - P[1]); if (dP > .35 * X && p[0] > bx[0] && p[0] < bx[2] && p[1] > bx[1] && p[1] < bx[3]) ok = false; } }); r.entryLeft = ok; }
      /* R6 */
      var f = c.cubs[0], tt = unit(f[0], f[1]); r.g1a = angDeg(tt, wd.T0);
      if (nx) { var l = c.cubs[c.n0 - 1], te = unit(l[2], l[3]); r.g1b = angDeg(te, nx.TP); } else r.g1b = 0;
      r.pass = r.rmin >= .3 && r.clear >= (MOB ? .45 : .6) && r.edge >= 14 && r.ink >= .55 && r.cross === 0 && r.exitMono && r.entryLeft !== false && r.g1a < 2 && r.g1b < 2;
      ['rmin', 'clear', 'ink', 'g1a', 'g1b'].forEach(function (n) { r[n] = Math.round(r[n] * 100) / 100; }); r.edge = Math.round(r.edge);
      out.push(r);
    });
    return out;
  }

  built = { k: k, SC: SC, XH: XH, SW: SW, H: H, W: W, PITCH: PITCH, words: words, conns: conns, loop: loop, cta: cta, rects: rects, pen: pen, svg: svg, tEnd: tEnd, total: total, pieces: pieces, dots: dots, lifts: lifts, setLen: setLen, lenAt: lenAt, ptAt: ptAt, check: check };
  window.__story = built;
  built.buildMs = Math.round(performance.now() - tb0);

  /* ---------- reduced motion: everything drawn, no pen, no scrub ---------- */
  if (REDUCED) {
    pen.style.display = 'none';
    dash.forEach(function (dp) { if (dp.dot) { dp.el.setAttribute('r', dp.dot); dp.el.style.visibility = ''; return; } dp.el.style.strokeDasharray = 'none'; dp.el.style.strokeDashoffset = '0'; dp.el.style.visibility = ''; });
    gsap.set('.bt', { clearProps: 'all' });
    return;
  }

  function upd() { if (window.__freeze) return; setLen(lenAt(scrollY)); }
  built.upd = upd;
  ST.push(ScrollTrigger.create({ start: 0, end: 'max', onUpdate: upd, onRefresh: upd }));
  upd();

  /* ---------- copy reveals, triggered at each word's write start ---------- */
  document.fonts.ready.then(function () {
    if (myBuild !== buildToken) return;
    words.forEach(function (wd) {
      var b = wd.bt, sh = SplitText.create(b.querySelector('h2'), { type: 'lines', mask: 'lines' }), sp = SplitText.create(b.querySelector('p'), { type: 'lines', mask: 'lines' });
      splits.push(sh, sp);
      var c = gsap.timeline({ paused: true });
      c.from(sh.lines, { yPercent: 105, duration: .9, ease: 'expo.out', stagger: .08 }, .05)
       .from(sp.lines, { yPercent: 105, duration: .8, ease: 'expo.out', stagger: .05 }, .25);
      ST.push(ScrollTrigger.create({ start: wd.t0, end: wd.t0 + 2, onEnter: function () { c.play(); }, onLeaveBack: function () { c.reverse(); } }));
      if (scrollY >= wd.t0) c.progress(1);
    });
  });
}
}

/* ---------- boot ---------- */
gsap.registerPlugin(ScrollTrigger, SplitText);
if (!REDUCED && window.Lenis) {
  lenis = new Lenis({ lerp: 0.1, anchors: { offset: -96 } });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (tm) { lenis.raf(tm * 1000); });
  gsap.ticker.lagSmoothing(0);
  new MutationObserver(function () { document.body.classList.contains('noscroll') ? lenis.stop() : lenis.start(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}
addEventListener('scroll', function () { if (built && built.upd) built.upd(); }, { passive: true });
var prog = document.querySelector('.top .prog i');
if (prog) ScrollTrigger.create({ trigger: story, start: 'top 58%', end: 'bottom 58%', onUpdate: function (s) { gsap.set(prog, { scaleX: s.progress }); } });
if (!REDUCED) {
  if (document.querySelector('.intro')) gsap.from('.intro > *', { y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: .08 });
}
var started = false, rz, lastW = innerWidth;
var hashDone = false;
function go() { build(); ScrollTrigger.refresh();
  if (!hashDone && SLOT && location.hash === '#contact') { hashDone = document.readyState === 'complete'; /* arriving from another page: the form only gets its place once the story is built */
    requestAnimationFrame(function () { var ty = SLOT.getBoundingClientRect().top + scrollY - 96; if (lenis) { lenis.resize(); lenis.scrollTo(ty, { immediate: true, force: true }); } else scrollTo(0, ty); }); } setTimeout(function () { if (!REDUCED || true) { snapStory(); } }, 700); }
document.fonts.ready.then(function () { started = true; go(); });
addEventListener('load', function () { if (started) go(); });
addEventListener('resize', function () { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(rz); rz = setTimeout(go, 250); });
})();
