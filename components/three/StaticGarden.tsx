"use client";

import { copy } from "@/content/i18n";

type CanopyLobe = {
  id: string;
  transform: string;
  delay: string;
  tone: 0 | 1 | 2;
};

/**
 * Checked-in geometry is intentional. The fallback is rendered on the server before
 * capability detection, so procedural Math.sin/cos values would serialize differently
 * in Node and Chromium and trigger a React hydration mismatch.
 */
const CANOPY_LOBES: readonly CanopyLobe[] = [
  {
    id: "rear-left",
    transform: "translate(408 285) scale(0.92 0.86)",
    delay: "-2.6s",
    tone: 0,
  },
  {
    id: "left",
    transform: "translate(364 329) scale(0.96 0.8)",
    delay: "-4.8s",
    tone: 1,
  },
  {
    id: "upper-left",
    transform: "translate(448 221) scale(1.02 0.92)",
    delay: "-1.1s",
    tone: 2,
  },
  {
    id: "crown",
    transform: "translate(520 170) scale(1.04 0.94)",
    delay: "-3.7s",
    tone: 1,
  },
  {
    id: "upper-right",
    transform: "translate(598 216) scale(1.03 0.9)",
    delay: "-5.2s",
    tone: 2,
  },
  {
    id: "right",
    transform: "translate(666 290) scale(0.98 0.82)",
    delay: "-1.9s",
    tone: 0,
  },
  {
    id: "far-right",
    transform: "translate(704 336) scale(0.78 0.67)",
    delay: "-4.1s",
    tone: 1,
  },
  {
    id: "front-left",
    transform: "translate(432 338) scale(1.08 0.84)",
    delay: "-0.7s",
    tone: 2,
  },
  {
    id: "front",
    transform: "translate(524 322) scale(1.13 0.88)",
    delay: "-3.1s",
    tone: 1,
  },
  {
    id: "front-right",
    transform: "translate(612 342) scale(1.03 0.8)",
    delay: "-5.5s",
    tone: 2,
  },
] as const;

const FACET_TONES = [
  [
    "#123d2d",
    "#1a543c",
    "#236a49",
    "#2c7b54",
    "#358b5e",
    "#1d6043",
    "#164b36",
    "#2f8159",
    "#205f43",
    "#174934",
  ],
  [
    "#184b36",
    "#236448",
    "#2d7b55",
    "#398d61",
    "#46a06d",
    "#2a704e",
    "#1d5940",
    "#3b9164",
    "#286f4e",
    "#1b523b",
  ],
  [
    "#1d573e",
    "#2a704f",
    "#37895d",
    "#46a06c",
    "#58ae78",
    "#347e57",
    "#246348",
    "#479b6b",
    "#307c56",
    "#205c42",
  ],
] as const;

function FacetedLobe({ lobe }: { lobe: CanopyLobe }) {
  const tone = FACET_TONES[lobe.tone];

  return (
    <g transform={lobe.transform}>
      <g className="static-canopy-lobe" style={{ animationDelay: lobe.delay }}>
        <polygon points="-78,-8 -62,-43 -28,-68 -2,-5" fill={tone[0]} />
        <polygon points="-28,-68 14,-72 -2,-5" fill={tone[1]} />
        <polygon points="14,-72 54,-50 34,-8 -2,-5" fill={tone[2]} />
        <polygon points="54,-50 80,-17 34,-8" fill={tone[3]} />
        <polygon points="80,-17 74,24 34,-8" fill={tone[4]} />
        <polygon points="74,24 48,54 6,63 18,20 34,-8" fill={tone[5]} />
        <polygon points="6,63 -38,50 -18,18 18,20" fill={tone[6]} />
        <polygon points="-38,50 -72,24 -78,-8 -18,18" fill={tone[7]} />
        <polygon points="-78,-8 -2,-5 -18,18" fill={tone[8]} />
        <polygon points="-2,-5 34,-8 18,20 -18,18" fill={tone[9]} />
      </g>
    </g>
  );
}

export function StaticGarden() {
  return (
    <div className="static-garden" aria-hidden="true">
      <svg viewBox="0 0 900 720" role="presentation" focusable="false">
        <defs>
          <radialGradient id="static-sun-glow">
            <stop stopColor="#ffd980" stopOpacity=".92" />
            <stop offset=".3" stopColor="#f2b84b" stopOpacity=".26" />
            <stop offset="1" stopColor="#f2b84b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="static-trunk" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#8b5b36" />
            <stop offset=".5" stopColor="#5f3d28" />
            <stop offset="1" stopColor="#38251c" />
          </linearGradient>
          <filter
            id="static-soft-glow"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter
            id="static-island-shadow"
            x="-30%"
            y="-30%"
            width="160%"
            height="190%"
          >
            <feDropShadow
              dx="0"
              dy="24"
              stdDeviation="20"
              floodColor="#020d0a"
              floodOpacity=".7"
            />
          </filter>
        </defs>

        <circle
          className="static-garden-sun"
          cx="726"
          cy="144"
          r="132"
          fill="url(#static-sun-glow)"
        />

        <g className="static-orbit-echo" fill="none">
          <path d="M300 314C344 102 678 44 790 274" />
          <path d="M332 386C414 118 736 122 768 356" />
          <path d="M374 430C526 268 704 244 804 358" />
        </g>

        <g transform="translate(50 0)">
          <g filter="url(#static-island-shadow)">
            <g className="static-island-cliff">
              <polygon
                points="248,476 320,518 382,540 430,632 300,560"
                fill="#123b2d"
              />
              <polygon points="320,518 472,548 430,632 382,540" fill="#0d3024" />
              <polygon points="472,548 552,660 430,632" fill="#08241b" />
              <polygon points="472,548 620,534 552,660" fill="#0a2a20" />
              <polygon points="620,534 718,502 636,586 552,660" fill="#103529" />
              <polygon points="718,502 770,470 706,548 636,586" fill="#174434" />
            </g>

            <g className="static-island-top">
              <polygon
                points="246,474 314,439 424,420 505,474 364,491"
                fill="#2d7651"
              />
              <polygon points="424,420 548,414 505,474" fill="#3f9565" />
              <polygon points="548,414 666,431 620,479 505,474" fill="#4aa16d" />
              <polygon points="666,431 772,469 620,479" fill="#347f58" />
              <polygon points="246,474 364,491 318,520 268,501" fill="#205f43" />
              <polygon points="364,491 505,474 472,540 318,520" fill="#39895e" />
              <polygon points="505,474 620,479 618,530 472,540" fill="#2f7b55" />
              <polygon points="620,479 772,469 718,502 618,530" fill="#23694a" />
            </g>
          </g>

          <g className="static-terrain-network">
            <path d="M302 472 366 456 426 481 492 449 554 484 626 452 704 478" />
            <path d="M366 456 382 508 426 481 472 522 554 484 618 516 626 452" />
            <path d="M492 449 472 522" />
            <g>
              <circle cx="302" cy="472" r="3" />
              <circle cx="366" cy="456" r="3.5" />
              <circle cx="426" cy="481" r="3" />
              <circle cx="492" cy="449" r="4" />
              <circle cx="554" cy="484" r="3" />
              <circle cx="626" cy="452" r="3.5" />
              <circle cx="704" cy="478" r="3" />
              <circle cx="382" cy="508" r="2.5" />
              <circle cx="472" cy="522" r="3" />
              <circle cx="618" cy="516" r="2.5" />
            </g>
          </g>
        </g>

        <g className="static-tree" transform="translate(204 0)">
          <g
            className="static-tree-branches"
            fill="none"
            stroke="#4b3022"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M524 416C514 348 520 287 516 220" strokeWidth="34" />
            <path d="M516 315C482 276 445 253 390 242" strokeWidth="22" />
            <path d="M521 292C558 251 604 234 660 238" strokeWidth="20" />
            <path d="M517 259C486 222 464 190 452 157" strokeWidth="15" />
            <path d="M525 245C558 206 586 180 622 159" strokeWidth="14" />
            <path d="M508 342C474 326 435 322 394 332" strokeWidth="16" />
            <path d="M530 336C570 310 616 305 665 321" strokeWidth="16" />
          </g>

          <path
            className="static-tree-trunk"
            d="M485 444C500 404 502 360 500 320C499 285 507 250 516 220C526 258 535 293 538 327C541 364 550 404 570 442L548 449L526 426L506 451Z"
            fill="url(#static-trunk)"
          />

          {CANOPY_LOBES.map((lobe) => (
            <FacetedLobe key={lobe.id} lobe={lobe} />
          ))}

          <g
            className="static-tree-roots"
            fill="none"
            stroke="#513323"
            strokeLinecap="round"
          >
            <path d="M513 424C477 448 441 456 390 454" />
            <path d="M520 430C494 467 464 479 425 486" />
            <path d="M532 430C556 464 588 477 630 482" />
            <path d="M540 420C580 444 618 450 664 444" />
          </g>

          <g className="static-canopy-network">
            <path d="M390 282 442 218 504 250 558 182 618 234 682 292" />
            <path d="M408 334 474 292 528 326 590 276 650 340" />
            <path d="M442 218 474 292 504 250 528 326 590 276 618 234" />
            <g>
              <circle cx="390" cy="282" r="3.2" />
              <circle cx="442" cy="218" r="3.2" />
              <circle cx="504" cy="250" r="4" />
              <circle cx="558" cy="182" r="3.2" />
              <circle cx="618" cy="234" r="3.5" />
              <circle cx="682" cy="292" r="3.2" />
              <circle cx="408" cy="334" r="3" />
              <circle cx="474" cy="292" r="3" />
              <circle cx="528" cy="326" r="3.5" />
              <circle cx="590" cy="276" r="3" />
              <circle cx="650" cy="340" r="3" />
            </g>
          </g>
        </g>

        <g className="static-rocks">
          <polygon points="324,464 342,438 359,463" fill="#174b37" />
          <polygon points="324,464 359,463 346,478" fill="#0e3427" />
          <polygon points="684,468 706,444 723,474" fill="#1c5740" />
          <polygon points="684,468 723,474 704,484" fill="#113a2c" />
          <polygon points="735,481 748,461 760,483" fill="#286c4b" />
        </g>

        <g className="static-motes" fill="#ffd980">
          <circle cx="356" cy="250" r="2.2" />
          <circle cx="384" cy="194" r="1.8" />
          <circle cx="420" cy="142" r="2.4" />
          <circle cx="471" cy="118" r="1.8" />
          <circle cx="532" cy="104" r="2.4" />
          <circle cx="596" cy="128" r="1.7" />
          <circle cx="654" cy="164" r="2.2" />
          <circle cx="711" cy="230" r="1.8" />
          <circle cx="740" cy="320" r="2.2" />
          <circle cx="326" cy="352" r="1.7" />
          <circle cx="408" cy="396" r="2.2" />
          <circle cx="670" cy="402" r="1.8" />
        </g>
      </svg>
      <p className="static-garden-note">{copy.hero.staticNote}</p>
    </div>
  );
}
