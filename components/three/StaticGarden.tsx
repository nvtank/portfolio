"use client";

import { copy } from "@/content/i18n";

export function StaticGarden() {
  return (
    <div className="static-garden" aria-hidden="true">
      <svg viewBox="0 0 900 720" role="presentation">
        <defs>
          <linearGradient id="island" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#4f9b72" />
            <stop offset="1" stopColor="#12372a" />
          </linearGradient>
          <radialGradient id="sunGlow">
            <stop stopColor="#ffd980" stopOpacity=".95" />
            <stop offset="1" stopColor="#ffd980" stopOpacity="0" />
          </radialGradient>
          <filter id="blur">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <circle
          cx="690"
          cy="170"
          r="120"
          fill="url(#sunGlow)"
          filter="url(#blur)"
        />
        <g className="static-clouds" fill="#fff8e7" opacity=".65">
          <ellipse cx="170" cy="245" rx="90" ry="20" />
          <ellipse cx="740" cy="330" rx="105" ry="24" />
        </g>
        <path
          d="M150 440c78-94 502-104 594 0-30 62-152 98-294 98s-264-36-300-98Z"
          fill="url(#island)"
        />
        <path
          d="M174 447c70 27 173 40 276 40 111 0 214-14 270-42L595 635c-80 50-221 44-302 0Z"
          fill="#0a271d"
        />
        <path d="M448 635 392 520h110Z" fill="#061b14" opacity=".7" />
        <g className="static-tree">
          <path
            d="M420 445c20-81 6-158 36-229 19 71 13 147 37 229Z"
            fill="#5f3d2b"
          />
          <circle cx="454" cy="212" r="90" fill="#2d6a4f" />
          <circle cx="388" cy="260" r="68" fill="#40916c" />
          <circle cx="523" cy="270" r="74" fill="#2d6a4f" />
          <circle cx="459" cy="300" r="82" fill="#1b4d3a" />
        </g>
        <g className="monogram-points" fill="#ffd980">
          {Array.from({ length: 44 }, (_, index) => {
            const col = index % 11;
            const row = Math.floor(index / 11);
            return (
              <circle
                key={index}
                cx={360 + col * 18}
                cy={174 + row * 22}
                r="2.5"
              />
            );
          })}
        </g>
        <g fill="#95d5b2">
          <path d="m246 428 25-75 25 75Z" />
          <path d="m614 437 30-91 30 91Z" />
          <path d="m685 445 19-58 20 58Z" />
        </g>
      </svg>
      <p className="static-garden-note">{copy.hero.staticNote}</p>
    </div>
  );
}
