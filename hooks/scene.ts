// An island harbour at sunset, drawn for this mod. Every color is taken from
// darklorebbs.com: the sky ramp from its #ixSky gradient, the sun and lantern
// glows from #ixAfterglow and #ixWarm, the silhouettes from board.css.
//
// Layout: the sun sits right of center, the tavern hugs the bottom-left, the
// sloop and palms the bottom-right, so the middle (where the words sit) is open
// sky and sea. Tall boxes pull the foreground inward via @media.

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice">
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#04030c"/>
    <stop offset="0.30" stop-color="#07061a"/>
    <stop offset="0.50" stop-color="#0d0b28"/>
    <stop offset="0.62" stop-color="#20153b"/>
    <stop offset="0.72" stop-color="#341a44"/>
    <stop offset="0.80" stop-color="#5a2446"/>
    <stop offset="0.87" stop-color="#84303e"/>
    <stop offset="0.93" stop-color="#b4482e"/>
    <stop offset="0.975" stop-color="#e07a34"/>
    <stop offset="1" stop-color="#f2a24a"/>
  </linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#84303e"/>
    <stop offset="0.06" stop-color="#5a2446"/>
    <stop offset="0.22" stop-color="#341a44"/>
    <stop offset="0.50" stop-color="#130e2f"/>
    <stop offset="1" stop-color="#04030c"/>
  </linearGradient>
  <radialGradient id="afterglow" gradientUnits="userSpaceOnUse" cx="1150" cy="640" r="760">
    <stop offset="0" stop-color="#ffb45a" stop-opacity="0.55"/>
    <stop offset="0.25" stop-color="#f07a3a" stop-opacity="0.30"/>
    <stop offset="0.55" stop-color="#b8404a" stop-opacity="0.12"/>
    <stop offset="1" stop-color="#b8404a" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="sunface">
    <stop offset="0" stop-color="#fff4c0"/>
    <stop offset="0.55" stop-color="#ffc672"/>
    <stop offset="1" stop-color="#ff9a44"/>
  </radialGradient>
  <radialGradient id="warm">
    <stop offset="0" stop-color="#ffc672" stop-opacity="0.62"/>
    <stop offset="0.35" stop-color="#ff9a44" stop-opacity="0.26"/>
    <stop offset="1" stop-color="#ff9a44" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="foot" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#050305" stop-opacity="0"/>
    <stop offset="1" stop-color="#050305" stop-opacity="0.9"/>
  </linearGradient>
  <linearGradient id="crown" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#04030c" stop-opacity="0.7"/>
    <stop offset="1" stop-color="#04030c" stop-opacity="0"/>
  </linearGradient>
  <clipPath id="above"><rect width="1600" height="640"/></clipPath>
</defs>
<style>
  /* slow motion only, every part rests in its plain markup */
  .tw { animation: tw 9s ease-in-out infinite alternate; }
  .tw2 { animation: tw 13s ease-in-out infinite alternate; animation-delay: -5s; }
  @keyframes tw { from { opacity: 0.25; } to { opacity: 0.8; } }
  .drift { animation: drift 140s ease-in-out infinite alternate; }
  @keyframes drift { from { transform: translateX(0px); } to { transform: translateX(-70px); } }
  .glow { animation: glow 12s ease-in-out infinite alternate; }
  @keyframes glow { from { opacity: 0.85; } to { opacity: 1; } }
  .gl { animation: gl 7s ease-in-out infinite alternate; }
  .gl:nth-child(2n) { animation-duration: 9s; animation-delay: -3s; }
  .gl:nth-child(3n) { animation-duration: 11s; animation-delay: -6s; }
  @keyframes gl { from { opacity: 0.3; transform: translateX(-6px); } to { opacity: 0.75; transform: translateX(6px); } }
  .bob { animation: bob 8s ease-in-out infinite alternate; }
  .bobfar { animation: bob 11s ease-in-out infinite alternate; }
  @keyframes bob { from { transform: translateY(0px); } to { transform: translateY(3px); } }
  .lamp { animation: lamp 5s ease-in-out infinite alternate; }
  @keyframes lamp { from { opacity: 0.88; } to { opacity: 1; } }
  .sway { transform-box: fill-box; transform-origin: 50% 100%; animation: sway 10s ease-in-out infinite alternate; }
  .sway2 { transform-box: fill-box; transform-origin: 50% 100%; animation: sway 13s ease-in-out infinite alternate; animation-delay: -4s; }
  @keyframes sway { from { transform: rotate(-1.4deg); } to { transform: rotate(1.4deg); } }
  .sign { transform-box: fill-box; transform-origin: 50% 0%; animation: sway 7s ease-in-out infinite alternate; }
  .smoke { animation: smoke 16s linear infinite; }
  .smoke.b { animation-delay: -5s; }
  .smoke.c { animation-delay: -10s; }
  @keyframes smoke { 0% { opacity: 0; transform: translate(0px, 0px); } 15% { opacity: 0.35; } 100% { opacity: 0; transform: translate(-40px, -140px); } }
  /* tall boxes: bring the shore in from the cropped edges */
  @media (max-aspect-ratio: 1/1) {
    .fgL { transform: translateX(380px); }
    .fgR { transform: translateX(-360px); }
    .sunset { transform: translateX(-260px); }
  }
  @media (max-aspect-ratio: 3/5) {
    .fgL { transform: translate(560px, 0px) scale(0.72); transform-origin: 0px 1000px; }
    .fgR { transform: translate(-560px, 0px) scale(0.72); transform-origin: 1600px 1000px; }
    .sunset { transform: translateX(-330px); }
  }
</style>

<!-- sky -->
<rect width="1600" height="640" fill="url(#sky)"/>
<g class="sunset">
  <rect width="1600" height="1000" fill="url(#afterglow)" class="glow"/>
</g>
<rect width="1600" height="260" fill="url(#crown)"/>

<!-- stars -->
<g fill="#fff2d8">
  <circle class="tw" cx="120" cy="60" r="1.6" opacity="0.6"/>
  <circle class="tw2" cx="260" cy="140" r="1.2" opacity="0.5"/>
  <circle class="tw" cx="410" cy="40" r="1.4" opacity="0.6"/>
  <circle class="tw2" cx="530" cy="190" r="1" opacity="0.4"/>
  <circle class="tw" cx="660" cy="90" r="1.8" opacity="0.7"/>
  <circle class="tw2" cx="790" cy="30" r="1.2" opacity="0.5"/>
  <circle class="tw" cx="905" cy="160" r="1" opacity="0.4"/>
  <circle class="tw2" cx="1010" cy="70" r="1.5" opacity="0.6"/>
  <circle class="tw" cx="1130" cy="20" r="1.1" opacity="0.5"/>
  <circle class="tw2" cx="1250" cy="120" r="1.6" opacity="0.6"/>
  <circle class="tw" cx="1380" cy="50" r="1.2" opacity="0.5"/>
  <circle class="tw2" cx="1500" cy="150" r="1.4" opacity="0.5"/>
  <circle class="tw" cx="1560" cy="40" r="1" opacity="0.4"/>
  <circle class="tw2" cx="60" cy="210" r="1" opacity="0.4"/>
  <circle class="tw" cx="340" cy="250" r="0.9" opacity="0.3"/>
  <circle class="tw2" cx="720" cy="230" r="0.9" opacity="0.3"/>
  <circle class="tw" cx="1440" cy="240" r="0.9" opacity="0.3"/>
</g>

<!-- clouds lit from below -->
<g class="drift">
  <path d="M640 430 C700 418 780 420 860 426 C930 431 990 428 1040 434 C980 446 880 444 800 442 C740 441 690 440 640 430 Z" fill="#5a2446" opacity="0.7"/>
  <path d="M700 440 C780 444 900 446 1000 438" stroke="#e07a34" stroke-width="2" fill="none" opacity="0.55"/>
  <path d="M1180 470 C1260 458 1360 460 1450 466 C1520 470 1580 468 1640 474 C1560 486 1460 484 1360 482 C1290 481 1230 480 1180 470 Z" fill="#84303e" opacity="0.65"/>
  <path d="M1230 480 C1320 486 1440 486 1580 478" stroke="#f2a24a" stroke-width="2" fill="none" opacity="0.5"/>
  <path d="M300 520 C380 510 470 512 560 518 C610 521 660 520 700 526 C620 536 520 534 430 532 C370 531 330 530 300 520 Z" fill="#84303e" opacity="0.55"/>
  <path d="M960 560 C1020 553 1090 554 1160 558 C1200 560 1240 560 1270 564 C1200 572 1110 571 1040 570 C1000 569 975 568 960 560 Z" fill="#b4482e" opacity="0.5"/>
</g>

<!-- the sun, half under the sea -->
<g class="sunset">
  <circle cx="1150" cy="640" r="74" fill="url(#sunface)" clip-path="url(#above)" class="glow"/>
</g>

<!-- far islands -->
<path d="M150 640 C190 618 230 600 280 596 C330 592 360 576 400 574 C450 572 490 594 540 606 C580 616 610 630 640 640 Z" fill="#36171c"/>
<path d="M300 590 C298 570 296 556 300 540" stroke="#36171c" stroke-width="3" fill="none"/>
<path d="M300 540 C288 536 276 540 268 548 M300 540 C312 534 324 536 334 544 M300 540 C296 528 286 522 276 522 M300 540 C306 528 318 524 328 526" stroke="#36171c" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M432 578 C431 562 433 550 438 538" stroke="#36171c" stroke-width="3" fill="none"/>
<path d="M438 538 C428 532 416 534 408 542 M438 538 C450 532 462 534 470 542 M438 538 C436 526 428 520 418 520" stroke="#36171c" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M1380 640 C1420 628 1460 622 1500 624 C1540 626 1570 632 1600 638 L1600 640 Z" fill="#2a1e18"/>

<!-- sea -->
<rect y="640" width="1600" height="360" fill="url(#sea)"/>
<rect y="639" width="1600" height="2" fill="#f2a24a" opacity="0.6"/>

<!-- glitter path under the sun -->
<g class="sunset" fill="#ffc672">
  <rect class="gl" x="1126" y="648" width="48" height="2.5" rx="1.2"/>
  <rect class="gl" x="1112" y="660" width="70" height="3" rx="1.5"/>
  <rect class="gl" x="1100" y="674" width="96" height="3" rx="1.5"/>
  <rect class="gl" x="1120" y="690" width="70" height="3.5" rx="1.7"/>
  <rect class="gl" x="1084" y="706" width="130" height="3.5" rx="1.7"/>
  <rect class="gl" x="1110" y="726" width="90" height="4" rx="2"/>
  <rect class="gl" x="1066" y="746" width="160" height="4" rx="2"/>
  <rect class="gl" x="1100" y="770" width="110" height="4.5" rx="2"/>
  <rect class="gl" x="1050" y="796" width="190" height="5" rx="2.5"/>
  <rect class="gl" x="1090" y="826" width="140" height="5" rx="2.5"/>
  <rect class="gl" x="1030" y="860" width="220" height="6" rx="3"/>
  <rect class="gl" x="1080" y="898" width="160" height="6" rx="3"/>
  <rect class="gl" x="1010" y="940" width="260" height="7" rx="3.5"/>
</g>

<!-- a far sail on the horizon -->
<g class="bobfar" fill="#1a1424">
  <path d="M866 636 L908 636 L902 642 L872 642 Z"/>
  <path d="M886 634 L886 600 L904 632 Z"/>
  <path d="M884 634 L884 606 L870 632 Z"/>
</g>

<!-- the tavern on its pier, bottom left -->
<g class="fgL">
  <!-- window and lantern light on the water -->
  <g fill="#ffc672">
    <rect class="gl" x="70" y="860" width="70" height="3" rx="1.5"/>
    <rect class="gl" x="200" y="872" width="60" height="3" rx="1.5"/>
    <rect class="gl" x="60" y="892" width="90" height="3.5" rx="1.7"/>
    <rect class="gl" x="190" y="910" width="80" height="3.5" rx="1.7"/>
    <rect class="gl" x="490" y="866" width="60" height="3" rx="1.5"/>
    <rect class="gl" x="476" y="898" width="80" height="3.5" rx="1.7"/>
    <rect class="gl" x="500" y="934" width="60" height="4" rx="2"/>
  </g>

  <!-- glows -->
  <circle cx="105" cy="690" r="120" fill="url(#warm)" class="lamp"/>
  <circle cx="235" cy="690" r="120" fill="url(#warm)" class="lamp"/>
  <circle cx="530" cy="626" r="150" fill="url(#warm)" class="lamp"/>

  <!-- chimney smoke -->
  <g fill="#5a3818">
    <circle class="smoke" cx="270" cy="500" r="14" opacity="0"/>
    <circle class="smoke b" cx="276" cy="496" r="18" opacity="0"/>
    <circle class="smoke c" cx="266" cy="502" r="12" opacity="0"/>
  </g>

  <g fill="#140800">
    <!-- stilts -->
    <rect x="36" y="820" width="12" height="190"/>
    <rect x="128" y="820" width="12" height="190"/>
    <rect x="220" y="820" width="12" height="190"/>
    <rect x="312" y="820" width="12" height="190"/>
    <rect x="404" y="820" width="12" height="190"/>
    <rect x="496" y="820" width="12" height="190"/>
    <rect x="552" y="820" width="10" height="190"/>
    <path d="M42 840 L134 900 M134 840 L226 900 M226 840 L318 900 M318 840 L410 900 M410 840 L502 900" stroke="#140800" stroke-width="5"/>
    <!-- deck -->
    <rect x="-20" y="812" width="600" height="16"/>
    <!-- walls -->
    <path d="M30 612 L330 612 L330 812 L30 812 Z"/>
    <!-- chimney -->
    <rect x="252" y="508" width="30" height="80"/>
    <rect x="246" y="502" width="42" height="10"/>
    <!-- thatched roof, ragged eave -->
    <path d="M-10 624 L180 488 L372 624 L358 628 L350 622 L338 630 L326 622 L312 631 L300 623 L286 632 L274 623 L260 631 L246 622 L232 632 L218 623 L204 631 L190 622 L176 632 L162 623 L148 631 L134 622 L120 632 L106 623 L92 631 L78 622 L64 632 L50 623 L36 631 L22 622 L8 630 Z"/>
    <!-- barrels and a crate -->
    <rect x="352" y="772" width="34" height="42" rx="8"/>
    <rect x="392" y="780" width="30" height="34" rx="7"/>
    <rect x="430" y="786" width="36" height="28"/>
    <!-- sign bracket -->
    <rect x="330" y="640" width="50" height="5"/>
    <!-- lantern post at the pier end -->
    <rect x="526" y="636" width="8" height="180"/>
    <rect x="516" y="602" width="28" height="6"/>
    <path d="M520 608 L540 608 L536 640 L524 640 Z"/>
    <path d="M512 602 L530 590 L548 602 Z"/>
    <!-- mooring rope to the sloop side -->
    <path d="M562 822 C620 860 700 860 760 840" stroke="#140800" stroke-width="3" fill="none"/>
  </g>

  <!-- the hanging sign, blank board -->
  <g class="sign">
    <path d="M360 645 L360 660 M376 645 L376 660" stroke="#140800" stroke-width="2"/>
    <rect x="344" y="660" width="48" height="30" rx="3" fill="#140800"/>
    <rect x="348" y="664" width="40" height="22" rx="2" fill="none" stroke="#5a3a10" stroke-width="1.5"/>
  </g>

  <!-- lit windows and a door left ajar -->
  <g class="lamp">
    <rect x="76" y="660" width="58" height="52" fill="#ffc672"/>
    <rect x="206" y="660" width="58" height="52" fill="#ffb45a"/>
    <rect x="148" y="716" width="40" height="96" fill="#e07a34"/>
    <rect x="160" y="722" width="22" height="90" fill="#ffc672" opacity="0.7"/>
    <rect x="532" y="612" width="12" height="24" fill="#fff4c0" transform="translate(-8 0)"/>
  </g>
  <g fill="#140800">
    <rect x="102" y="660" width="5" height="52"/>
    <rect x="76" y="684" width="58" height="5"/>
    <rect x="232" y="660" width="5" height="52"/>
    <rect x="206" y="684" width="58" height="5"/>
    <rect x="148" y="716" width="14" height="96"/>
  </g>
</g>

<!-- the moored sloop and palms, bottom right -->
<g class="fgR">
  <g class="bob">
    <path d="M1226 770 L1446 770 L1424 800 L1250 800 Z" fill="#140800"/>
    <rect x="1328" y="420" width="6" height="352" fill="#140800"/>
    <rect x="1268" y="700" width="140" height="6" fill="#140800"/>
    <path d="M1276 698 C1300 690 1360 690 1404 698 L1404 704 L1276 704 Z" fill="#140800"/>
    <path d="M1331 424 L1232 770 M1331 424 L1444 770 M1331 470 L1400 700" stroke="#140800" stroke-width="1.6" fill="none"/>
    <path d="M1330 420 L1352 428 L1330 436 Z" fill="#140800"/>
    <!-- its own small lamp -->
    <circle cx="1440" cy="760" r="60" fill="url(#warm)" class="lamp"/>
    <rect x="1436" y="752" width="8" height="12" fill="#ffc672" class="lamp"/>
  </g>

  <!-- palms leaning over the water -->
  <path d="M1588 1000 C1570 880 1520 720 1452 586 L1466 580 C1534 712 1590 870 1612 1000 Z" fill="#050305"/>
  <g class="sway">
    <path d="M1458 584 C1420 560 1370 560 1326 590 C1372 570 1420 572 1456 592 Z" fill="#050305"/>
    <path d="M1458 584 C1430 540 1390 520 1344 524 C1390 534 1424 556 1452 590 Z" fill="#050305"/>
    <path d="M1458 584 C1462 540 1450 504 1420 480 C1444 512 1452 548 1450 588 Z" fill="#050305"/>
    <path d="M1458 584 C1500 556 1546 552 1590 566 C1546 566 1504 574 1462 594 Z" fill="#050305"/>
    <path d="M1458 584 C1500 600 1530 630 1544 670 C1522 636 1494 612 1454 594 Z" fill="#050305"/>
    <path d="M1458 584 C1424 604 1404 636 1398 672 C1414 640 1432 614 1462 594 Z" fill="#050305"/>
  </g>
  <path d="M1640 1000 C1620 900 1590 800 1548 700 L1560 696 C1604 796 1634 900 1660 1000 Z" fill="#050305"/>
  <g class="sway2">
    <path d="M1554 698 C1520 680 1480 682 1446 704 C1484 690 1520 690 1552 708 Z" fill="#050305"/>
    <path d="M1554 698 C1560 660 1586 634 1620 626 C1594 642 1572 668 1562 704 Z" fill="#050305"/>
    <path d="M1554 698 C1536 664 1506 646 1470 646 C1506 656 1534 676 1550 706 Z" fill="#050305"/>
    <path d="M1554 698 C1590 708 1612 732 1620 762 C1604 736 1584 718 1556 708 Z" fill="#050305"/>
  </g>
  <!-- sand bank -->
  <path d="M1180 1000 C1260 950 1380 930 1500 936 C1560 940 1600 946 1640 950 L1640 1000 Z" fill="#050305"/>
</g>

<!-- keep the foot calm, where the message box sits -->
<rect y="840" width="1600" height="160" fill="url(#foot)"/>
</svg>`
