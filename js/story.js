/* Scroll story: one pen line writes hello → design → websites → apps → launch → growth.
   Used by scroll-story.html and the home page. Needs GSAP + ScrollTrigger, SplitText, DrawSVG (+ Lenis, optional).
   Lettering: filled outlines of "Allura" (Copyright 2012 TypeSomething, SIL Open Font License 1.1) revealed by a
   centreline mask. The centrelines derive from the single-stroke font "EMS Allure" by Evil Mad Scientist Laboratories
   (SIL OFL 1.1), refitted to Allura's ink. Glyph data is baked below; no runtime font.
   G[char] = [advance, outline path (y down), mask stroke widths per stroke, centreline strokes (y up)], 1000 upm. */
(function () {
'use strict';
var G={"a":[453,"M319 10Q302 10 288 2Q273 -6 266 -28Q263 -37 263 -53Q263 -75 269 -102Q275 -129 282 -148Q277 -146 264 -130Q250 -115 230 -94Q211 -72 188 -50Q164 -29 139 -15Q114 -1 90 -1Q74 -1 56 -10Q38 -20 27 -35Q12 -55 12 -76Q12 -103 30 -132Q49 -161 78 -188Q108 -216 142 -238Q175 -261 206 -276Q236 -292 255 -297Q275 -303 300 -303Q314 -303 329 -300Q344 -296 354 -288Q362 -284 367 -277Q372 -270 372 -262Q372 -254 365 -257Q357 -269 344 -272Q330 -276 316 -276Q276 -276 228 -250Q180 -224 142 -189Q130 -179 110 -154Q89 -130 72 -101Q55 -72 55 -48Q55 -35 62 -25Q66 -18 75 -18Q89 -18 112 -33Q136 -48 161 -70Q186 -91 206 -111Q227 -131 236 -140Q241 -145 256 -160Q270 -176 287 -194Q304 -212 318 -225Q331 -238 335 -238Q340 -238 352 -236Q363 -233 371 -228Q379 -223 374 -215Q348 -177 332 -136Q317 -94 314 -70Q313 -66 313 -62Q313 -59 313 -55Q313 -15 341 -15Q356 -15 381 -33Q406 -51 432 -76Q458 -101 480 -124Q501 -148 509 -160Q512 -163 515 -163Q519 -163 522 -160Q525 -156 522 -151Q511 -133 490 -108Q469 -83 443 -58Q417 -33 392 -15Q379 -5 359 2Q339 10 319 10Z",[68],[[348,285,281,285,213,264,120,206,44,118,39,45,75,7,148,38,236,111,320,191,335,217,301,108,291,43,315,7,364,17,426,56,468,100,499,142]]],"b":[382,"M80 28Q70 28 56 26Q43 24 33 21Q23 18 23 16Q23 14 32 12Q42 11 66 11Q91 11 120 -2Q150 -14 177 -31Q204 -48 223 -61Q253 -83 285 -118Q317 -152 330 -193Q332 -200 335 -212Q338 -224 338 -236Q338 -247 334 -254Q330 -262 319 -262Q299 -262 278 -251Q256 -240 236 -226Q217 -211 203 -198Q191 -189 174 -171Q157 -153 140 -131Q124 -109 114 -88Q104 -66 107 -49Q109 -45 104 -33Q100 -21 89 -21Q80 -21 68 -38Q61 -46 61 -71Q61 -94 66 -121Q71 -148 75 -165Q65 -153 58 -140Q50 -126 27 -100Q23 -96 18 -96Q11 -96 11 -104Q11 -110 15 -114Q51 -160 76 -192Q100 -225 106 -239Q114 -260 128 -293Q141 -326 158 -364Q175 -401 193 -436Q211 -472 228 -498Q243 -521 263 -544Q283 -568 308 -584Q333 -599 362 -599Q373 -599 386 -596Q387 -596 391 -594L401 -591Q403 -590 404 -590Q405 -590 406 -589Q434 -572 434 -542Q434 -518 418 -488Q404 -460 372 -424Q341 -387 300 -350Q260 -312 218 -278Q175 -243 140 -219Q130 -200 122 -175Q114 -150 109 -125Q129 -154 154 -182Q179 -209 198 -225Q229 -251 258 -266Q288 -282 313 -282Q325 -282 342 -274Q360 -266 374 -254Q389 -241 391 -227Q391 -224 392 -222Q392 -219 392 -216Q392 -189 377 -161Q362 -133 340 -108Q317 -83 292 -63Q268 -43 249 -30Q211 -5 168 12Q126 28 80 28ZM151 -259Q197 -289 243 -330Q289 -371 328 -416Q368 -461 392 -500Q407 -524 407 -547Q407 -558 402 -566Q398 -573 388 -573Q381 -573 372 -569Q362 -565 351 -555Q309 -523 273 -475Q237 -427 207 -372Q177 -316 151 -259Z",[71],[[36,142,102,199,173,262,256,327,322,385,390,474,408,549,372,588,299,554,225,458,144,288,95,158,86,50,95,35,104,110,173,192,270,251,340,267,366,236,369,199,335,142,301,90,220,24,175,6,52,-17]]],"c":[312,"M158 11Q140 14 122 14Q78 14 49 -7Q20 -28 20 -68Q20 -92 34 -126Q44 -149 71 -179Q98 -209 134 -238Q170 -266 207 -284Q244 -303 274 -303Q285 -303 294 -300Q305 -296 313 -289Q321 -282 321 -268Q321 -265 321 -262Q321 -259 319 -255Q319 -252 314 -242Q310 -232 304 -224Q299 -217 295 -221Q291 -224 291 -229Q291 -234 294 -240Q296 -247 296 -252Q296 -259 292 -266Q289 -272 281 -272Q262 -272 232 -255Q202 -238 170 -210Q139 -181 114 -147Q89 -113 79 -79Q76 -71 75 -64Q74 -56 74 -49Q74 -27 88 -18Q103 -8 124 -8Q147 -8 171 -15Q239 -35 282 -70Q324 -105 367 -160Q371 -165 374 -164Q377 -163 379 -163Q382 -162 382 -157Q382 -155 381 -152Q380 -149 379 -147Q336 -89 284 -46Q232 -2 158 11Z",[65],[[303,241,300,277,266,289,187,259,91,161,65,129,45,80,50,44,65,10,151,3,257,37,324,91,362,140]]],"d":[374,"M308 109Q282 105 271 84Q260 63 260 32Q260 -5 270 -48Q281 -91 295 -129Q309 -167 317 -187Q294 -160 264 -128Q235 -96 203 -67Q171 -38 142 -20Q112 -1 90 -1Q74 -1 56 -10Q38 -20 27 -35Q12 -55 12 -76Q12 -103 30 -132Q49 -161 78 -188Q108 -216 142 -238Q175 -261 206 -276Q236 -292 255 -297Q265 -299 276 -301Q287 -303 299 -303Q314 -303 329 -300Q344 -296 354 -288L358 -285Q382 -340 411 -396Q440 -453 473 -500Q506 -547 543 -576Q580 -604 620 -604Q625 -604 630 -604Q635 -603 639 -602Q664 -597 674 -584Q685 -572 685 -555Q685 -543 680 -530Q676 -516 668 -503Q646 -464 610 -426Q575 -388 533 -352Q491 -317 450 -284Q408 -251 374 -222Q359 -187 344 -140Q329 -93 319 -60Q313 -36 310 -15Q306 6 306 24Q306 57 318 78Q328 94 343 94Q354 94 363 86Q367 84 370 81Q374 78 379 75Q385 72 389 72Q396 72 390 83Q387 86 383 90Q379 95 374 100Q367 105 353 108Q339 111 325 111Q321 111 316 110Q312 110 308 109ZM404 -279Q444 -306 491 -346Q538 -387 579 -434Q620 -480 642 -522Q655 -546 655 -560Q655 -577 640 -577Q626 -577 603 -561Q536 -509 490 -438Q444 -366 404 -279ZM62 -25Q67 -19 75 -19Q90 -19 110 -32Q131 -45 138 -52Q189 -93 240 -140Q292 -188 337 -236Q341 -245 344 -254Q347 -262 351 -270Q336 -276 316 -276Q276 -276 228 -250Q180 -224 142 -189Q130 -179 110 -154Q89 -130 72 -101Q55 -72 55 -48Q55 -35 62 -25Z",[60,56],[[214,269,128,212,57,138,37,81,42,34,100,5,155,44,235,115,319,201,410,269,531,371,643,483,664,546,662,580,619,590,555,560,512,517,455,426,410,345,332,172,293,47,282,-45,303,-89,340,-102,371,-92],[361,251,340,287,303,298,214,269]]],"e":[319,"M131 15Q86 15 53 -6Q20 -27 20 -70Q20 -93 34 -126Q44 -149 71 -179Q98 -209 134 -238Q170 -266 207 -284Q244 -303 274 -303Q285 -303 294 -300Q311 -294 318 -281Q324 -268 324 -254Q324 -241 320 -229Q316 -217 310 -208Q292 -181 258 -160Q225 -139 190 -127Q156 -115 134 -113L132 -113Q119 -113 119 -121Q119 -126 127 -126Q151 -128 188 -148Q224 -169 252 -191Q264 -201 280 -219Q297 -237 297 -254Q297 -272 280 -272Q271 -272 262 -268Q252 -264 246 -262Q217 -248 182 -218Q147 -189 118 -152Q90 -116 79 -79Q76 -71 75 -64Q74 -56 74 -49Q74 -25 90 -15Q105 -5 127 -5Q160 -5 195 -20Q230 -34 263 -57Q296 -80 324 -106Q351 -133 370 -158Q373 -162 377 -162Q381 -163 382 -161Q386 -160 386 -156Q386 -151 384 -147Q356 -108 316 -71Q277 -34 230 -10Q182 15 131 15Z",[77],[[154,128,223,162,280,194,309,242,299,278,249,283,152,226,112,196,70,146,44,102,39,59,57,23,126,-6,241,23,278,54,330,99,362,139]]],"g":[415,"M-2 367Q-14 364 -23 361Q-42 351 -50 338Q-58 326 -58 312Q-58 289 -42 262Q-27 236 -2 208Q23 178 62 147Q100 116 142 88Q184 59 216 38Q251 -33 278 -96Q305 -160 316 -194Q295 -171 271 -142Q247 -114 236 -101Q217 -81 193 -58Q169 -34 142 -18Q116 -1 91 -1Q75 -1 57 -10Q39 -20 28 -35Q13 -55 13 -76Q13 -103 32 -132Q50 -161 80 -188Q109 -216 142 -238Q176 -261 206 -276Q237 -292 256 -297Q274 -303 300 -303Q312 -303 329 -299Q346 -295 360 -286Q373 -278 373 -262Q373 -254 365 -257Q358 -269 344 -272Q331 -276 317 -276Q278 -276 230 -250Q181 -224 143 -189Q131 -179 110 -154Q89 -130 72 -101Q56 -72 56 -48Q56 -35 63 -25Q66 -20 75 -20Q94 -20 122 -37Q149 -54 180 -80Q211 -106 240 -136Q270 -165 293 -190Q316 -215 327 -228Q329 -233 334 -235Q339 -237 345 -237Q361 -237 378 -228Q396 -220 393 -214Q374 -173 348 -119Q323 -65 295 -6Q308 -13 338 -37Q368 -61 404 -94Q440 -128 471 -164Q483 -177 489 -177Q495 -177 492 -166Q489 -156 476 -140Q460 -121 432 -94Q404 -68 373 -40Q342 -13 316 8Q289 30 274 38Q243 104 214 162Q185 221 161 257Q145 282 122 308Q99 334 72 352Q45 369 15 369Q11 369 7 368Q3 368 -2 367ZM-12 341Q-6 345 6 341Q17 337 35 323Q74 292 102 250Q130 209 153 164Q176 118 197 76Q158 105 109 144Q60 184 20 223Q0 243 -14 268Q-27 292 -27 312Q-27 333 -12 341Z",[73],[[347,275,256,277,153,223,83,156,49,122,31,78,47,35,80,4,171,45,240,118,313,195,331,213,357,213,230,-82,125,-283,78,-324,37,-348,0,-353,-41,-324,-25,-242,31,-192,114,-120,166,-84,308,6,399,78,455,138]]],"h":[455,"M48 13Q40 13 44 6Q46 0 54 -24Q63 -48 75 -82Q87 -116 100 -152Q113 -187 124 -215Q117 -206 102 -189Q88 -172 72 -153Q56 -134 42 -120Q39 -117 38 -117Q35 -117 35 -123Q35 -135 41 -145Q63 -173 84 -198Q104 -222 121 -244Q111 -250 111 -259Q111 -273 125 -273Q131 -273 134 -271Q135 -270 136 -270Q137 -270 138 -268Q143 -275 146 -281Q150 -287 153 -294Q157 -303 170 -328Q182 -354 201 -389Q220 -424 244 -462Q269 -499 298 -532Q326 -564 356 -584Q387 -604 419 -604Q423 -604 427 -604Q431 -603 435 -602Q460 -597 470 -584Q480 -572 480 -555Q480 -543 476 -530Q471 -516 463 -503Q443 -468 410 -432Q377 -397 336 -362Q296 -328 256 -296Q215 -263 180 -234Q156 -183 143 -144Q130 -104 123 -80Q134 -94 156 -120Q178 -146 206 -176Q234 -206 264 -234Q294 -261 321 -278Q348 -296 367 -296Q391 -296 391 -271Q391 -247 374 -218Q357 -189 346 -169Q332 -140 324 -114Q315 -87 313 -70Q312 -66 312 -62Q312 -59 312 -55Q312 -15 340 -15Q355 -15 380 -33Q405 -51 431 -76Q457 -101 478 -124Q500 -148 508 -160Q511 -163 515 -163Q519 -163 521 -160Q523 -157 521 -152Q511 -135 490 -110Q469 -84 443 -58Q417 -33 392 -15Q379 -5 358 2Q338 10 318 10Q302 10 287 2Q272 -6 265 -28Q262 -37 262 -53Q262 -58 262 -64Q262 -69 263 -75Q267 -107 284 -142Q302 -178 317 -206Q321 -214 324 -220Q326 -226 326 -230Q326 -238 319 -238Q312 -238 297 -229Q282 -220 257 -198Q235 -179 210 -148Q186 -118 162 -86Q139 -54 122 -31Q104 -8 97 -4Q92 -1 74 6Q56 13 48 13ZM199 -279Q239 -306 286 -346Q333 -387 374 -434Q416 -480 438 -522Q450 -545 450 -560Q450 -577 435 -577Q428 -577 419 -574Q410 -570 398 -561Q331 -509 285 -438Q239 -366 199 -279Z",[78],[[48,146,167,255,357,393,443,494,461,574,399,587,341,541,284,478,222,372,157,250,85,21,165,117,232,203,311,255,345,271,363,252,354,210,313,146,289,58,308,11,363,11,415,47,472,101,510,146]]],"i":[226,"M198 -348Q185 -348 171 -350Q157 -353 157 -369Q157 -372 170 -383Q184 -394 198 -406Q213 -417 216 -419Q233 -433 237 -433Q242 -433 237 -420Q232 -407 232 -397Q232 -392 226 -380Q220 -368 212 -358Q204 -348 198 -348ZM89 10Q71 10 56 2Q42 -6 35 -28Q34 -31 34 -34Q33 -37 33 -41Q33 -61 42 -91Q51 -121 64 -149Q58 -141 50 -130Q42 -118 27 -100Q23 -96 18 -96Q11 -96 11 -104Q11 -110 15 -114Q41 -147 62 -173Q82 -199 92 -217Q92 -218 92 -218Q91 -219 91 -220Q91 -223 94 -229Q102 -253 110 -270Q119 -286 129 -288Q131 -288 133 -288Q135 -289 137 -289Q148 -289 157 -284Q166 -279 166 -269Q166 -260 160 -247Q153 -234 143 -215Q121 -169 104 -132Q86 -94 84 -70Q83 -66 83 -62Q83 -59 83 -55Q83 -15 109 -15Q125 -15 150 -32Q175 -50 201 -76Q227 -101 248 -124Q270 -148 278 -160Q281 -163 284 -163Q288 -163 290 -160Q293 -157 291 -152Q282 -135 260 -110Q239 -84 212 -58Q186 -33 161 -15Q148 -5 128 2Q109 10 89 10Z",[100,100],[[63,155,122,199,141,277,58,72,74,19,136,5,202,58,245,109,273,155],[194,402,169,370]]],"l":[234,"M104 10Q62 10 46 -11Q29 -32 29 -63Q29 -92 42 -136Q56 -180 78 -231Q100 -282 126 -332Q151 -383 176 -426Q202 -468 221 -494Q240 -519 262 -544Q284 -569 311 -586Q338 -603 372 -603Q395 -603 412 -590Q428 -578 428 -553Q428 -543 424 -530Q421 -517 413 -503Q352 -397 268 -307Q183 -217 89 -140Q85 -125 82 -113Q78 -101 76 -94Q75 -89 75 -84Q75 -78 75 -73Q75 -49 83 -31Q91 -13 110 -13Q128 -13 154 -30Q181 -48 208 -74Q235 -99 257 -123Q279 -147 288 -160Q291 -163 294 -163Q298 -163 300 -159Q303 -155 300 -149Q290 -132 268 -107Q246 -82 219 -56Q192 -31 167 -12Q136 10 104 10ZM103 -180Q141 -206 182 -248Q223 -289 262 -338Q302 -387 334 -435Q367 -483 387 -522Q393 -533 396 -542Q398 -550 398 -557Q398 -576 382 -576Q368 -576 347 -561Q293 -519 247 -454Q201 -388 165 -316Q129 -244 103 -180Z",[61],[[65,137,162,211,284,346,373,480,413,540,402,579,345,587,288,550,209,433,120,273,63,155,44,62,68,12,123,7,186,36,248,101,277,143]]],"n":[404,"M-2 13Q-9 13 -6 6Q-3 0 5 -22Q13 -43 24 -73Q34 -103 45 -135Q56 -167 66 -195Q75 -223 81 -239Q83 -245 85 -256Q87 -268 94 -278Q100 -287 116 -287Q146 -287 146 -273Q146 -268 141 -256Q129 -229 115 -194Q101 -159 90 -128Q79 -97 73 -80Q83 -94 106 -120Q128 -146 156 -176Q184 -206 214 -234Q245 -262 272 -280Q298 -297 317 -297Q341 -297 341 -271Q341 -262 336 -244Q327 -219 313 -196Q299 -172 288 -146Q269 -99 266 -70Q265 -66 265 -62Q265 -59 265 -55Q265 -15 292 -15Q307 -15 332 -33Q357 -51 384 -76Q410 -101 431 -124Q452 -148 460 -160Q463 -163 466 -163Q470 -163 472 -160Q475 -157 473 -152Q464 -135 442 -110Q421 -84 395 -58Q369 -33 344 -15Q329 -5 307 3Q285 11 263 10Q235 7 223 -10Q211 -26 211 -49Q211 -76 222 -106Q232 -137 245 -164Q258 -191 266 -205Q274 -221 274 -230Q274 -238 267 -238Q260 -238 246 -229Q232 -220 208 -198Q186 -179 161 -148Q136 -118 112 -86Q89 -54 72 -31Q54 -8 47 -4Q42 -1 24 6Q7 13 -2 13Z",[64],[[115,267,25,12,145,147,219,226,272,258,311,274,322,253,269,155,235,76,237,30,267,4,316,12,369,49,422,102,451,145]]],"o":[347,"M118 11Q90 11 69 -2Q34 -23 34 -78Q34 -101 42 -131Q49 -156 67 -186Q85 -215 110 -242Q134 -269 163 -286Q192 -303 221 -303Q233 -303 242 -300Q254 -296 262 -286Q271 -275 271 -259Q271 -242 262 -240Q254 -238 254 -244Q254 -246 254 -248Q255 -250 255 -251Q255 -259 250 -266Q246 -272 234 -272Q218 -272 194 -255Q171 -238 146 -210Q122 -181 104 -147Q85 -113 79 -79Q78 -74 78 -70Q77 -65 77 -60Q77 -37 88 -22Q98 -6 121 -6Q149 -6 175 -28Q201 -49 222 -79Q242 -109 252 -132Q260 -150 263 -163Q266 -176 266 -185Q266 -193 264 -199Q263 -205 261 -209Q259 -215 259 -218Q259 -226 266 -231Q272 -236 279 -236Q285 -236 292 -232Q300 -230 314 -229Q328 -228 344 -228Q361 -228 378 -229Q396 -230 409 -233Q411 -234 415 -234Q422 -234 422 -230Q422 -226 415 -223Q380 -207 352 -206Q325 -205 305 -205Q307 -180 294 -152Q281 -123 267 -101Q250 -76 228 -50Q206 -24 179 -6Q152 11 118 11Z",[56,56],[[255,263,212,286,150,245,92,179,64,120,51,52,108,-3,179,23,245,79,283,158,291,189,291,220,275,220],[275,220,330,222,358,219,386,222,414,230]]],"p":[369,"M-128 342Q-140 342 -140 332Q-140 328 -137 321Q-125 295 -103 244Q-81 192 -54 126Q-28 59 -1 -11Q23 -73 46 -132Q68 -191 83 -238Q98 -286 98 -312Q98 -320 109 -322Q120 -323 130 -323Q163 -323 163 -301Q163 -283 143 -254Q125 -225 112 -194Q99 -164 86 -132Q110 -164 131 -195Q152 -226 180 -248Q202 -265 224 -276Q245 -286 270 -286Q296 -286 322 -274Q348 -261 352 -234Q353 -231 353 -228Q353 -224 353 -221Q353 -186 332 -152Q312 -119 284 -93Q256 -67 232 -51Q212 -39 184 -25Q155 -11 124 -1Q92 9 63 9Q45 9 33 5Q20 35 3 82Q-14 130 -29 176Q-36 196 -34 208Q-32 221 -39 240Q-45 260 -52 278Q-59 297 -68 314Q-70 318 -80 325Q-91 332 -104 337Q-118 342 -128 342ZM41 -11Q73 -11 108 -26Q143 -41 177 -66Q211 -91 238 -120Q266 -150 283 -178Q303 -210 303 -237Q303 -268 276 -268Q269 -268 259 -266Q249 -263 236 -256Q183 -228 149 -190Q115 -153 91 -108Q67 -63 41 -11Z",[86],[[117,288,36,37,-50,-169,-92,-300,-116,-316,20,22,59,1,167,42,269,102,310,178,318,238,284,277,211,256,156,217,109,154,75,113,20,17]]],"r":[314,"M172 12Q155 12 142 4Q129 -3 124 -24Q121 -35 121 -46Q121 -76 136 -104Q152 -133 173 -158Q194 -182 209 -199Q217 -207 228 -220Q238 -233 238 -246Q238 -254 230 -262Q222 -269 201 -272Q189 -274 178 -276Q168 -277 157 -277Q129 -239 102 -200Q76 -162 46 -125Q39 -118 34 -118Q28 -118 28 -124Q28 -130 34 -136Q88 -202 127 -277Q122 -277 112 -278Q102 -278 96 -279Q89 -281 85 -285Q81 -289 81 -293Q81 -299 86 -300Q99 -304 114 -312Q129 -320 142 -333Q156 -347 168 -362Q180 -378 187 -386Q194 -391 202 -391Q207 -391 212 -388Q216 -385 216 -379Q216 -372 210 -361Q201 -347 190 -330Q180 -313 171 -299Q189 -298 207 -297Q225 -296 244 -296Q254 -296 264 -296Q273 -297 283 -297Q313 -297 313 -282Q313 -272 302 -258Q292 -243 277 -226Q243 -187 219 -144Q195 -101 187 -78Q179 -54 179 -42Q179 -18 198 -18Q215 -18 240 -35Q264 -52 290 -76Q316 -101 337 -124Q358 -148 367 -160Q369 -163 373 -163Q377 -163 380 -160Q383 -156 380 -151Q369 -134 348 -108Q327 -83 301 -58Q275 -33 250 -15Q237 -5 214 4Q192 12 172 12Z",[70],[[55,143,110,229,208,374,120,315,120,293,130,286,294,283,201,169,149,75,162,10,234,15,325,101,359,143]]],"s":[296,"M51 50Q11 50 11 28Q11 12 28 -5Q41 -18 57 -26Q73 -34 77 -34Q82 -34 82 -30Q83 -26 78 -24Q68 -18 56 -8Q43 3 43 15Q43 31 62 31Q85 31 110 18Q135 4 156 -17Q178 -38 192 -60Q205 -81 205 -97Q205 -110 196 -121Q187 -132 159 -147Q140 -158 122 -170Q105 -182 96 -199Q88 -185 76 -166Q63 -146 46 -125Q40 -119 34 -119Q28 -119 28 -124Q28 -127 33 -134Q60 -166 73 -193Q86 -220 91 -234Q95 -263 118 -289Q141 -315 174 -334Q207 -354 242 -365Q276 -376 303 -376Q330 -376 351 -366Q372 -356 372 -334Q372 -322 365 -308Q356 -289 335 -274Q334 -273 332 -273Q324 -273 324 -280Q324 -285 329 -290Q337 -297 342 -307Q347 -317 347 -326Q347 -344 326 -344Q304 -344 268 -332Q233 -320 203 -301Q169 -279 146 -253Q123 -227 123 -207Q123 -197 130 -188Q136 -180 155 -169Q165 -163 183 -154Q201 -144 214 -136Q255 -111 255 -83Q255 -60 235 -36Q215 -13 184 6Q152 26 117 38Q82 50 51 50Z",[65,62],[[39,138,72,166,94,202,119,258,162,312,270,356,307,362,348,353,354,328,348,301,336,288],[110,213,124,179,198,138,228,98,226,60,190,16,130,-18,91,-36,44,-39,36,-29,36,0,52,16]]],"t":[226,"M89 10Q71 10 56 2Q42 -6 35 -28Q34 -31 34 -34Q33 -37 33 -41Q33 -61 42 -91Q51 -121 64 -149Q58 -141 50 -130Q42 -118 27 -100Q23 -96 18 -96Q11 -96 11 -104Q11 -110 15 -114Q41 -147 62 -173Q82 -199 92 -217Q92 -219 98 -230Q104 -240 114 -259Q106 -258 100 -258Q95 -257 91 -257Q84 -257 79 -263Q74 -269 78 -278Q83 -292 100 -294Q117 -296 130 -297Q131 -299 134 -299Q146 -321 157 -342Q168 -363 176 -377Q183 -391 183 -392Q203 -424 209 -434Q215 -445 225 -447Q236 -448 248 -446Q261 -444 265 -437Q268 -433 268 -427Q268 -418 264 -410Q260 -401 256 -396Q252 -389 246 -386Q239 -384 234 -374Q224 -355 212 -333Q200 -311 187 -291L199 -292Q223 -294 244 -297Q266 -300 294 -299Q299 -299 304 -298Q310 -296 310 -293Q310 -289 284 -282Q274 -278 240 -274Q207 -269 172 -265Q162 -246 154 -234Q146 -221 143 -215Q121 -169 104 -132Q86 -94 84 -70Q83 -66 83 -62Q83 -59 83 -55Q83 -15 109 -15Q125 -15 150 -32Q175 -50 201 -76Q227 -101 248 -124Q270 -148 278 -160Q281 -163 284 -163Q288 -163 290 -160Q293 -157 291 -152Q282 -135 260 -110Q239 -84 212 -58Q186 -33 161 -15Q148 -5 128 2Q109 10 89 10Z",[95,100],[[37,139,78,172,107,202,152,264,211,361,239,404,211,410,70,113,58,44,78,9,142,14,219,80,272,139],[107,271,272,279]]],"u":[444,"M307 10Q289 10 275 2Q261 -6 254 -28Q253 -33 252 -40Q250 -46 250 -53Q250 -77 256 -107Q263 -137 271 -157Q267 -154 257 -137Q247 -120 232 -98Q217 -75 198 -52Q180 -30 158 -16Q137 -1 113 -1Q97 -1 74 -10Q52 -19 42 -35Q32 -51 32 -75Q32 -104 45 -138Q58 -173 78 -203Q85 -213 94 -227Q103 -241 112 -252Q121 -262 125 -263Q137 -267 153 -267Q170 -267 178 -263Q185 -260 185 -256Q185 -251 177 -243Q166 -233 147 -213Q128 -193 110 -165Q91 -137 79 -103Q69 -76 69 -56Q69 -21 97 -21Q121 -21 148 -41Q175 -61 200 -90Q226 -119 246 -148Q267 -176 278 -193Q288 -207 300 -229Q313 -251 325 -272Q337 -293 344 -303Q351 -303 366 -300Q380 -298 390 -292Q401 -286 396 -277Q390 -267 378 -246Q365 -225 352 -204Q340 -182 333 -169Q309 -123 302 -70Q301 -66 301 -62Q301 -59 301 -55Q301 -15 328 -15Q343 -15 368 -33Q393 -51 420 -76Q446 -101 468 -124Q489 -148 497 -160Q499 -163 503 -163Q507 -163 510 -160Q512 -157 509 -152Q500 -135 478 -110Q457 -84 431 -58Q405 -33 380 -15Q367 -5 347 2Q327 10 307 10Z",[71],[[142,244,87,168,58,90,56,35,96,11,169,33,223,103,291,186,346,281,372,273,281,124,273,69,271,33,315,6,369,22,446,88,487,140]]],"w":[549,"M319 3Q300 3 284 -6Q268 -14 261 -35Q254 -58 254 -92Q254 -109 256 -126Q259 -144 263 -157Q258 -148 244 -124Q230 -99 209 -70Q188 -42 162 -22Q135 -1 104 -1Q64 -1 49 -22Q34 -42 34 -71Q34 -106 48 -144Q63 -181 78 -203Q85 -213 99 -233Q113 -253 126 -270Q140 -288 145 -290Q151 -292 158 -293Q165 -294 172 -294Q188 -294 198 -288Q208 -285 208 -278Q208 -275 203 -270Q192 -261 168 -234Q144 -207 120 -172Q97 -138 85 -104Q72 -72 72 -51Q72 -21 94 -21Q115 -21 154 -52Q182 -74 208 -107Q234 -140 256 -176Q279 -213 297 -244Q300 -251 314 -251Q331 -251 348 -244Q364 -236 357 -226Q328 -179 313 -125Q310 -113 306 -96Q303 -78 303 -61Q303 -43 309 -30Q315 -17 331 -17Q339 -17 348 -20Q356 -22 367 -29Q405 -49 442 -84Q478 -118 506 -160Q534 -203 543 -244Q546 -256 546 -273Q546 -293 540 -312Q533 -330 516 -337Q510 -339 503 -340Q496 -340 488 -339L486 -339Q481 -339 481 -344Q481 -349 486 -351Q498 -354 517 -354Q535 -354 554 -348Q572 -342 579 -325Q587 -306 587 -287Q587 -250 566 -208Q544 -166 511 -127Q485 -95 453 -67Q421 -39 398 -23Q385 -13 364 -5Q342 3 319 3Z",[74],[[167,278,99,180,63,92,58,51,69,20,108,10,157,28,208,87,270,180,304,232,327,229,278,138,270,64,294,20,340,7,431,61,521,162,562,250,562,297,544,340,500,351]]]};
var BEATS = [
  ['hello', 'Hello', 'It starts with a conversation.', 'Tell us what you are building. We listen, ask the right questions and shape a plan together.'],
  ['design', 'Design', 'We shape how it looks and feels.', 'Research, wireframes and interfaces designed to feel effortless and look unmistakably yours.'],
  ['websites', 'Websites', 'Sites that load fast and convert.', 'Marketing sites, online stores and landing pages, built to perform and easy to update.'],
  ['apps', 'Apps', 'Apps people love to use.', 'Native iOS and Android apps and web apps, designed and built by one senior team.'],
  ['launch', 'Launch', 'Lift-off, handled.', 'App store submission, go-live, monitoring and a smooth handover. No drama on launch day.'],
  ['growth', 'Growth', 'Then we keep it growing.', 'Analytics, updates and improvements long after launch, so your product keeps earning.']
];
/* optional per-word heading overrides (screen space, unit vectors): [exit, entry] */
var TAN = { 0: [null, innerWidth < 760 ? [1, -.1] : [.97, -.25]], 4: [null, innerWidth < 760 ? [1, -.1] : [.97, -.25]], 5: [null, [-.93, .37]] };

var story = document.getElementById('story');
if (!story) return;
var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
var MOB = innerWidth < 760;
matchMedia('(max-width: 759px)').addEventListener('change', function () { location.reload(); });
var NS = 'http://www.w3.org/2000/svg';
var W = MOB ? 400 : 1200;
var CTA = document.querySelector('.outro .scrib');
function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var a in attrs) e.setAttribute(a, attrs[a]); if (parent) parent.appendChild(e); return e; }
function f1(n) { return (Math.round(n * 100) / 100).toString(); }

/* ---------- geometry helpers ---------- */
function cr(P) { /* Catmull-Rom through points -> cubic segments */
  var out = [];
  if (P.length < 2) return out;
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
function dense(cubs, n) {
  var pts = [];
  cubs.forEach(function (c, j) { for (var i = j ? 1 : 0; i <= n; i++) pts.push(bez(c, i / n)); });
  return pts;
}
function polyInfo(pts) {
  var cum = [0];
  for (var i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return cum;
}
function at(seg, u) { /* point at fraction u of a polyline segment */
  var L = seg.cum[seg.cum.length - 1], s = Math.max(0, Math.min(1, u)) * L, lo = 0, hi = seg.cum.length - 1;
  while (hi - lo > 1) { var m = (lo + hi) >> 1; if (seg.cum[m] <= s) lo = m; else hi = m; }
  var span = seg.cum[hi] - seg.cum[lo] || 1, r = (s - seg.cum[lo]) / span, a = seg.pts[lo], b = seg.pts[hi];
  return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r];
}
function unit(a, b) { var x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; }
function xfD(d, gx, base, sc) { var n = 0; return d.replace(/-?\d+(?:\.\d+)?/g, function (m) { return f1(n++ % 2 === 0 ? gx + (+m) * sc : base + (+m) * sc); }); }
function docXY(e) { var x = 0, y = 0; while (e) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x, y]; }
function advance(word) { return word.split('').reduce(function (a, c) { return a + G[c][0]; }, 0); }

/* ---------- connector solver: 3 cubic Béziers with G1 joins; deterministic grid search + pattern-search refinement ---------- */
function rot(t, a) { var c = Math.cos(a), s = Math.sin(a); return [t[0] * c - t[1] * s, t[0] * s + t[1] * c]; }
function mkCubs(P0, T0, P1, T1, v) {
  var K = [P0, [v[0], v[1]], [v[2], v[3]], P1], Ta = rot(unit(P0, K[2]), v[7]), Tb = rot(unit(K[1], P1), v[8]), TT = [rot(T0, v[9] || 0), Ta, Tb, T1], cubs = [];
  for (var s = 0; s < 3; s++) {
    var ch = Math.hypot(K[s + 1][0] - K[s][0], K[s + 1][1] - K[s][1]) * v[4 + s];
    cubs.push([K[s], [K[s][0] + TT[s][0] * ch, K[s][1] + TT[s][1] * ch], [K[s + 1][0] - TT[s + 1][0] * ch, K[s + 1][1] - TT[s + 1][1] * ch], K[s + 1]]);
  }
  cubs.v9 = v[9] || 0;
  return cubs;
}
function score(cubs, o, rmin, ns) { /* returns {f, ok} ; f = cost to minimise */
  var kmax = 1 / rmin, ex = 0, i, s, k, c, rc, viol = 0, bb = 0, len = 0, prev = null;
  for (s = 0; s < 3; s++) {
    c = cubs[s];
    for (i = 0; i <= ns; i++) {
      var t = i / ns, u = 1 - t;
      var dx = 3 * (u * u * (c[1][0] - c[0][0]) + 2 * u * t * (c[2][0] - c[1][0]) + t * t * (c[3][0] - c[2][0]));
      var dy = 3 * (u * u * (c[1][1] - c[0][1]) + 2 * u * t * (c[2][1] - c[1][1]) + t * t * (c[3][1] - c[2][1]));
      var fx = 6 * (u * (c[2][0] - 2 * c[1][0] + c[0][0]) + t * (c[3][0] - 2 * c[2][0] + c[1][0]));
      var fy = 6 * (u * (c[2][1] - 2 * c[1][1] + c[0][1]) + t * (c[3][1] - 2 * c[2][1] + c[1][1]));
      var sp = dx * dx + dy * dy, kk = sp < 1e-6 ? 9 : Math.abs(dx * fy - dy * fx) / (sp * Math.sqrt(sp));
      if (kk * rmin - 1 > ex) ex = kk * rmin - 1;
      if (i % 4 === 0 || i === ns) {
        var p = bez(c, t);
        if (prev) len += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
        prev = p;
        if (p[0] < -24 || p[0] > W + 16) viol += 1 + Math.min(10, Math.abs(p[0] < 0 ? p[0] : p[0] - W) / 20);
        for (k = 0; k < o.rects.length; k++) { rc = o.rects[k]; if (p[0] > rc[0] - 12 && p[0] < rc[2] + 12 && p[1] > rc[1] - 12 && p[1] < rc[3] + 12) viol += 1; }
        if (s > 0 || i > ns * .25) for (k = 0; k < o.soft.length; k++) { rc = o.soft[k]; if (p[0] > rc[0] && p[0] < rc[2] && p[1] > rc[1] && p[1] < rc[3]) bb += 1; }
      }
    }
  }
  return { f: len + 500 * Math.abs(cubs.v9 || 0) + 6000 * ex + 500 * viol + 120 * bb, ok: ex < .015 && viol === 0, ex: ex, bb: bb, len: len };
}
function connect(P0, T0, P1, T1, o) {
  var B0 = MOB ? 40 : 60, ladder = [B0, B0, B0 * .87, B0 * .73, B0 * .6, B0 * .47], res = null;
  for (var li = 0; li < ladder.length && !res; li++) {
    var R = ladder[li], cand = [], i, j, a, b, depth = li === 1 ? 40 : 14;
    var xs = [], ys = [];
    var nx = MOB ? 17 : 9;
    for (i = 0; i < nx; i++) xs.push(o.x0 + (o.x1 - o.x0) * i / (nx - 1));
    var ny = o.y1 - o.y0 > 450 ? 8 : 5;
    for (j = 0; j < ny; j++) ys.push(o.y0 + (o.y1 - o.y0) * j / (ny - 1));
    for (a = 0; a < xs.length * ys.length; a++) for (b = 0; b < xs.length * ys.length; b++) {
      if (Math.hypot(xs[b % xs.length] - xs[a % xs.length], ys[(b / xs.length) | 0] - ys[(a / xs.length) | 0]) < 60) continue;
      for (var dd = 0; dd < 5; dd++) { var da = [0, 1, -1, 0, 0][dd], db = [0, 0, 0, 1, -1][dd];
        var v = [xs[a % xs.length], ys[(a / xs.length) | 0], xs[b % xs.length], ys[(b / xs.length) | 0], .4, .4, .4, da * .9, db * .9, 0];
        cand.push({ v: v, f: score(mkCubs(P0, T0, P1, T1, v), o, R, 20).f });
      }
    }
    cand.sort(function (x, y) { return x.f - y.f; });
    var best = null;
    for (var ci = 0; ci < depth && ci < cand.length; ci++) {
      var cur = cand[ci].v.slice(), cs = score(mkCubs(P0, T0, P1, T1, cur), o, R, 120), step = [40, 25, 40, 25, .1, .1, .1, .3, .3, .12];
      for (var it = 0; it < 6; it++) {
        var improved = true, guard = 0;
        while (improved && guard++ < 40) {
          improved = false;
          for (var d = 0; d < 10; d++) for (var sg = -1; sg <= 1; sg += 2) {
            var nv = cur.slice(); nv[d] += sg * step[d];
            if (d >= 4 && d < 7) nv[d] = Math.max(.15, Math.min(.8, nv[d]));
            if (d >= 7 && d < 9) nv[d] = Math.max(-1.6, Math.min(1.6, nv[d]));
            if (d === 9) nv[d] = Math.max(-.3, Math.min(.3, nv[d]));
            if (d === 1 || d === 3) nv[d] = Math.max(o.y0 - 30, Math.min(o.y1 + 30, nv[d]));
            var sc = score(mkCubs(P0, T0, P1, T1, nv), o, R, 120);
            if (sc.f < cs.f - 1e-6) { cur = nv; cs = sc; improved = true; }
          }
        }
        for (d = 0; d < 10; d++) step[d] /= 2;
      }
      var fin = score(mkCubs(P0, T0, P1, T1, cur), o, R, 400);
      if (fin.ok && (!best || fin.f < best.f)) best = { f: fin.f, v: cur };
    }
    if (best) res = { cubs: mkCubs(P0, T0, P1, T1, best.v), rmin: R, cost: best.f };
  }
  if (!res) { var ch0 = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]) * .4; res = { cubs: [[P0, [P0[0] + T0[0] * ch0, P0[1] + T0[1] * ch0], [P1[0] - T1[0] * ch0, P1[1] - T1[1] * ch0], P1]], rmin: 0, cost: 0 }; }
  return res;
}

/* ---------- build ---------- */
var buildToken = 0, ST = [], tl = null, splits = [], lenis = null, built = null;
function teardown() {
  buildToken++;
  ST.forEach(function (s) { s.kill(); }); ST = [];
  if (tl) { tl.kill(); tl = null; }
  splits.forEach(function (s) { s.revert(); }); splits = [];
  story.innerHTML = '';
}

function build() {
  var tb0 = performance.now();
  teardown();
  var vh = innerHeight, k = story.clientWidth / W;
  var maxAdv = Math.max.apply(null, BEATS.map(function (b) { return advance(b[0]); }));
  var SC = MOB ? .84 * W / maxAdv : .26;
  var PITCH = MOB ? 640 : 780, TOP = MOB ? 250 : 330, TAIL = MOB ? 380 : 330;
  var H = TOP + 5 * PITCH + TAIL;
  var HAIR = Math.max(16 * SC, 2.4 / k);
  var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true' }, story);
  svg.style.pointerEvents = 'none';
  var defs = el('defs', {}, svg);

  /* copy blocks first (their rects constrain the connectors) */
  var rects = [], words = [];
  BEATS.forEach(function (b, i) {
    var left = MOB ? true : i % 2 === 0, base = TOP + i * PITCH, w = advance(b[0]) * SC;
    var x = MOB ? W * .05 : (left ? W * .06 : W * .895 - w);
    var bt = document.createElement('div'); bt.className = 'bt';
    bt.innerHTML = '<span class="n">' + String(i + 1).padStart(2, '0') + ' · ' + b[1] + '</span><h2>' + b[2] + '</h2><p>' + b[3] + '</p>';
    if (MOB) { bt.style.top = ((base + 72) / H * 100) + '%'; bt.style.left = '5%'; bt.style.width = '78%'; }
    else { bt.style.top = ((base - 150) / H * 100) + '%'; bt.style[left ? 'right' : 'left'] = '5%'; bt.style.width = '28%'; }
    story.appendChild(bt);
    var sx = bt.offsetLeft / k, sy = bt.offsetTop / k;
    var rc = [sx, sy, sx + bt.offsetWidth / k, sy + bt.offsetHeight / k];
    rects.push(rc);
    words.push({ i: i, word: b[0], base: base, x: x, w: w, left: left, bt: bt, rect: rc, bbox: [x - 8, base - 640 * SC, x + w + 8, base + 430 * SC] });
  });

  /* outro: CTA rect and text rects in svg coordinates */
  var cta = null, outroRects = [], ctaRect = null;
  if (CTA) {
    var sd = docXY(story), cd = docXY(CTA);
    var cx0 = (cd[0] - sd[0]) / k, cy0 = (cd[1] - sd[1]) / k;
    cta = { x0: cx0, y0: cy0, x1: cx0 + CTA.offsetWidth / k, y1: cy0 + CTA.offsetHeight / k };
    document.querySelectorAll('.outro h2, .outro p').forEach(function (t) {
      var r = document.createRange(); r.selectNodeContents(t);
      var rs = r.getClientRects(), mn = 1e9, mx = -1e9, i;
      for (i = 0; i < rs.length; i++) { mn = Math.min(mn, rs[i].left); mx = Math.max(mx, rs[i].right); }
      var td = docXY(t);
      outroRects.push([(mn + scrollX - sd[0]) / k, (td[1] - sd[1]) / k, (mx + scrollX - sd[0]) / k, (td[1] + t.offsetHeight - sd[1]) / k]);
    });
    outroRects.forEach(function (r) { rects.push(r); });
    ctaRect = [cta.x0 + 8, cta.y0 + 8, cta.x1 - 8, cta.y1 - 8];
    rects.push(ctaRect);
  }

  /* groups: connectors and words in drawing order */
  var g = el('g', {}, svg);
  function ink(path, wd) { path.style.fill = 'none'; path.style.stroke = 'var(--fg)'; path.style.strokeLinecap = 'round'; path.style.strokeLinejoin = 'round'; path.setAttribute('stroke-width', f1(wd)); return path; }
  var segs = [], strokesAll = [];

  /* build words */
  words.forEach(function (wd) {
    var gx = wd.x, outline = [], strokes = [];
    wd.word.split('').forEach(function (ch) {
      var gl = G[ch];
      outline.push(xfD(gl[1], gx, wd.base, SC));
      gl[3].forEach(function (s, idx) {
        var P = [];
        for (var j = 0; j < s.length; j += 2) P.push([gx + s[j] * SC, wd.base - s[j + 1] * SC]);
        var cubs = cr(P), pts = dense(cubs, 12);
        strokes.push({ d: dOf(cubs), pts: pts, cum: polyInfo(pts), width: gl[2][idx] * SC });
      });
      gx += gl[0] * SC;
    });
    wd.outline = outline.join(''); wd.strokes = strokes;
    var f = strokes[0].pts, l = strokes[strokes.length - 1].pts;
    wd.entry = f[0]; wd.exit = l[l.length - 1];
    wd.T1 = (TAN[wd.i] && TAN[wd.i][1]) || unit(f[0], f[Math.min(5, f.length - 1)]);
    wd.T0 = (TAN[wd.i] && TAN[wd.i][0]) || unit(l[Math.max(0, l.length - 6)], l[l.length - 1]);
    if (!(TAN[wd.i] && TAN[wd.i][0]) && wd.T0[1] < -.58) { var an = Math.max(Math.atan2(wd.T0[1], wd.T0[0]), -.62); wd.T0 = [Math.cos(an), Math.sin(an)]; } /* ease very steep exit flicks */
  });

  /* connectors: solved one per task so the main thread is never blocked for long */
  var conns = [], tasks = [], loop = null, last = words[words.length - 1], ls, lt;
  var wordsBoxes = words.map(function (w) { return w.bbox; });
  words.forEach(function (wd, i) {
    tasks.push(function () {
      var yA, yB, a = words[i - 1], pp = i ? { p: a.exit, T: a.T0 } : { p: [W / 2, 0], T: [0, 1] };
      if (i === 0) { yA = 40; yB = wd.base + 40; }
      else if (MOB) { yA = a.rect[3] + 16; yB = wd.base - 640 * SC - 36; }
      else { yA = a.base + 150; yB = wd.base - 260; }
      var res = connect(pp.p, pp.T, wd.entry, wd.T1, { x0: 0, x1: W, y0: yA, y1: Math.max(yA + 20, yB), rects: rects, soft: i === 0 ? [wordsBoxes[0]] : [wordsBoxes[i - 1], wordsBoxes[i]] });
      conns[i] = { cubs: res.cubs, rmin: res.rmin };
    });
  });
  tasks.push(function () {
    var endConn;
    if (cta) {
      var ccx = (cta.x0 + cta.x1) / 2, ccy = (cta.y0 + cta.y1) / 2, ra = (cta.x1 - cta.x0) / 2 + 26, rb = (cta.y1 - cta.y0) / 2 + 17, LP = [];
      for (var s = 0; s <= 66; s++) {
        var u = s / 66 * 1.15, th = Math.PI / 2 + u * 2 * Math.PI, rr = 1 + .09 * u;
        LP.push([ccx + ra * rr * Math.cos(th), ccy + rb * rr * Math.sin(th) + 2 * Math.sin(th * 2)]);
      }
      var lc = cr(LP), lpts = dense(lc, 6);
      loop = { d: dOf(lc), pts: lpts, cum: polyInfo(lpts) };
      ls = lpts[0]; lt = unit(lpts[0], lpts[3]);
      endConn = connect(last.exit, last.T0, ls, lt, { x0: 0, x1: W, y0: last.base + 50, y1: Math.max(last.base + 180, ls[1] + 130), rects: rects, soft: [wordsBoxes[5]] });
    } else {
      endConn = connect(last.exit, last.T0, [W * .56, H - 4], [0, 1], { x0: 0, x1: W, y0: last.base + 50, y1: H - 70, rects: rects, soft: [wordsBoxes[5]] });
    }
    conns[6] = { cubs: endConn.cubs, rmin: endConn.rmin };
  });
  var myBuild = ++buildToken;
  (function run(n) {
    if (myBuild !== buildToken) return;
    if (n < tasks.length) { tasks[n](); setTimeout(function () { run(n + 1); }, 0); } else finish();
  })(0);

  function finish() {
  /* ---------- scroll timing (timeline time == scrollY) ---------- */
  var docTop = story.getBoundingClientRect().top + scrollY;
  var maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  var t = Math.max(0, docTop - .78 * vh), tPrev = t;
  words.forEach(function (wd, i) {
    var bd = docTop + wd.base * k;
    wd.t0 = Math.max(tPrev + 40, bd - .72 * vh); wd.t1 = Math.max(wd.t0 + 60, bd - .38 * vh);
    conns[i].t0 = tPrev; conns[i].t1 = wd.t0; tPrev = wd.t1;
  });
  var cEnd = conns[6], loopT0, tEnd;
  cEnd.t0 = tPrev;
  if (cta) {
    var ctaC = docTop + ((cta.y0 + cta.y1) / 2) * k;
    tEnd = Math.min(Math.max(ctaC - .5 * vh, tPrev + 500), maxScroll - 4);
    loopT0 = Math.max(cEnd.t0 + 160, tEnd - Math.max(.22 * vh, 140));
    if (loopT0 > tEnd - 60) loopT0 = tEnd - 60;
    cEnd.t1 = loopT0;
  } else {
    tEnd = Math.min(Math.max(docTop + H * k - .6 * vh, tPrev + 200), maxScroll - 4);
    cEnd.t1 = tEnd;
  }
  if (cEnd.t1 <= cEnd.t0 + 20) cEnd.t1 = cEnd.t0 + 20;
  if (tEnd <= cEnd.t1) tEnd = cEnd.t1 + 20;

  /* ---------- DOM ---------- */
  words.forEach(function (wd, i) {
    var c = conns[i]; c.pts = dense(c.cubs, 32); c.cum = polyInfo(c.pts);
    c.el = ink(el('path', { d: dOf(c.cubs) }, g), HAIR);
    var mk = el('mask', { id: 'mk' + i, maskUnits: 'userSpaceOnUse', x: 0, y: -50, width: W, height: H + 100 }, defs);
    wd.maskEl = mk;
    wd.g = el('g', {}, g);
    var op = el('path', { d: wd.outline }, wd.g); op.style.fill = 'var(--fg)';
    wd.strokes.forEach(function (s) {
      s.el = el('path', { d: s.d, 'stroke-width': f1(s.width) }, mk);
      s.el.style.fill = 'none'; s.el.style.stroke = '#fff'; s.el.style.strokeLinecap = 'butt'; s.el.style.strokeLinejoin = 'round';
    });
  });
  var ce = conns[6]; ce.pts = dense(ce.cubs, 32); ce.cum = polyInfo(ce.pts);
  ce.el = ink(el('path', { d: dOf(ce.cubs) }, g), HAIR);
  if (loop) { loop.el = el('path', { d: loop.d }, g); loop.el.style.fill = 'none'; loop.el.style.stroke = 'var(--acc)'; loop.el.style.strokeLinecap = 'round'; loop.el.style.strokeLinejoin = 'round'; loop.el.setAttribute('stroke-width', f1(HAIR)); }

  var pen = el('circle', { r: f1(7 / k), cx: 0, cy: 0 }, svg);
  pen.style.fill = 'var(--pen)'; pen.style.stroke = 'var(--bg)'; pen.style.strokeWidth = f1(2 / k) + 'px'; pen.style.paintOrder = 'stroke'; pen.style.willChange = 'transform';

  built = { k: k, SC: SC, H: H, W: W, words: words, conns: conns, loop: loop, cta: cta, rects: rects, HAIR: HAIR, pen: pen, svg: svg, tEnd: tEnd };
  window.__story = built; window.__connect = connect;

  built.buildMs = Math.round(performance.now() - tb0);
  /* ---------- reduced motion: everything drawn, no pen ---------- */
  if (REDUCED) {
    pen.style.display = 'none';
    gsap.set('.bt', { clearProps: 'all' });
    return;
  }

  /* ---------- pen path: ordered segments ---------- */
  var pseq = [];
  words.forEach(function (wd, i) {
    pseq.push({ kind: 'conn', o: conns[i], t0: conns[i].t0, t1: conns[i].t1, pts: conns[i].pts, cum: conns[i].cum, draw: conns[i].el });
    var ns = wd.strokes.length, nl = ns - 1, lf = nl ? Math.min(.04, .22 / nl) : 0, win = wd.t1 - wd.t0;
    var tot = wd.strokes.reduce(function (a, s) { return a + s.cum[s.cum.length - 1]; }, 0), tt = wd.t0;
    wd.strokes.forEach(function (s, j) {
      var dur = win * (1 - lf * nl) * s.cum[s.cum.length - 1] / tot;
      s.t0 = tt; s.t1 = tt + dur; tt += dur;
      pseq.push({ kind: 'ink', t0: s.t0, t1: s.t1, pts: s.pts, cum: s.cum, draw: s.el, word: wd });
      if (j < nl) {
        var nxt = wd.strokes[j + 1], a = s.pts[s.pts.length - 1], b = nxt.pts[0], lp = [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 6], b];
        pseq.push({ kind: 'lift', t0: tt, t1: tt + win * lf, pts: lp, cum: polyInfo(lp) }); tt += win * lf;
      }
    });
  });
  pseq.push({ kind: 'conn', t0: cEnd.t0, t1: cEnd.t1, pts: ce.pts, cum: ce.cum, draw: ce.el });
  if (loop) pseq.push({ kind: 'conn', t0: loopT0, t1: tEnd, pts: loop.pts, cum: loop.cum, draw: loop.el });
  built.pseq = pseq;

  /* ---------- timeline: scroll px as time ---------- */
  tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
  pseq.forEach(function (s) {
    if (s.draw) tl.fromTo(s.draw, { drawSVG: '0%' }, { drawSVG: '100%', duration: Math.max(.01, s.t1 - s.t0), immediateRender: true }, s.t0);
  });
  tl.set({}, {}, tEnd);
  function sync() {
    var now = tl.time(), i, w, s, hit = null;
    for (i = 0; i < words.length; i++) {
      w = words[i];
      var vis = now > w.t0 - .001, masked = now > w.t0 - .001 && now < w.t1;
      w.g.style.visibility = vis ? 'visible' : 'hidden';
      if (masked) { if (!w.masked) { w.g.setAttribute('mask', 'url(#mk' + i + ')'); w.masked = true; } }
      else if (w.masked) { w.g.removeAttribute('mask'); w.masked = false; }
    }
    if (now <= pseq[0].t0) { pen.style.opacity = 0; }
    else {
      pen.style.opacity = 1;
      for (i = 0; i < pseq.length; i++) { s = pseq[i]; if (now < s.t1 || i === pseq.length - 1) { hit = s; break; } }
      var u = Math.max(0, Math.min(1, (now - hit.t0) / Math.max(1e-6, hit.t1 - hit.t0))), p = at(hit, u);
      var sc = hit.kind === 'lift' ? 1 - .2 * Math.sin(Math.PI * u) : 1;
      pen.style.transform = 'translate(' + p[0].toFixed(2) + 'px,' + p[1].toFixed(2) + 'px) scale(' + sc.toFixed(3) + ')';
    }
  }
  tl.eventCallback('onUpdate', sync);
  built.sync = sync;
  built.finish = function () { ST.forEach(function (x) { x.kill(); }); tl.progress(1); };
  ST.push(ScrollTrigger.create({ start: 0, end: Math.max(2, tEnd), animation: tl, scrub: true }));
  sync();

  /* ---------- copy reveals, triggered at each word's write start ---------- */
  document.fonts.ready.then(function () {
    words.forEach(function (wd) {
      var b = wd.bt, sh = SplitText.create(b.querySelector('h2'), { type: 'lines', mask: 'lines' }), sp = SplitText.create(b.querySelector('p'), { type: 'lines', mask: 'lines' });
      splits.push(sh, sp);
      var c = gsap.timeline({ paused: true });
      c.from(b.querySelector('.n'), { autoAlpha: 0, x: -16, duration: .5, ease: 'power3.out' })
       .from(sh.lines, { yPercent: 105, duration: .9, ease: 'expo.out', stagger: .08 }, .05)
       .from(sp.lines, { yPercent: 105, duration: .8, ease: 'expo.out', stagger: .05 }, .25);
      ST.push(ScrollTrigger.create({ start: wd.t0, end: wd.t0 + 2, onEnter: function () { c.play(); }, onLeaveBack: function () { c.reverse(); } }));
      if (scrollY >= wd.t0) c.progress(1);
    });
  });
}
}

/* ---------- boot ---------- */
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
if (!REDUCED && window.Lenis) {
  lenis = new Lenis({ lerp: 0.1, anchors: true });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (tm) { lenis.raf(tm * 1000); });
  gsap.ticker.lagSmoothing(0);
  new MutationObserver(function () { document.body.classList.contains('noscroll') ? lenis.stop() : lenis.start(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}
var prog = document.querySelector('.top .prog i');
if (prog) ScrollTrigger.create({ trigger: story, start: 'top 58%', end: 'bottom 58%', onUpdate: function (s) { gsap.set(prog, { scaleX: s.progress }); } });
if (!REDUCED) {
  if (document.querySelector('.intro')) gsap.from('.intro > *', { y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: .08 });
}
var started = false, rz, lastW = innerWidth;
function go() { build(); ScrollTrigger.refresh(); }
document.fonts.ready.then(function () { started = true; go(); });
addEventListener('load', function () { if (started) go(); });
addEventListener('resize', function () { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(rz); rz = setTimeout(go, 250); });
})();
