import type { CSSProperties } from "react";

/**
 * Hoa đào — peach blossom branches framing the hero.
 *
 * One bough is drawn once and reused at four anchors; each instance gets its own scale,
 * flip and animation offset so the repetition doesn't read. Only the `main` variant carries
 * `.peach-perch`, the marker SparrowCompanion measures to land the bird on the wood.
 */

type Variant = {
  id: string;
  /** Corner the bough grows from. */
  place: "bottom-right" | "top-right" | "bottom-left" | "top-left";
  /** Width relative to the viewport, as a CSS clamp() string. */
  width: string;
  /** Seconds of negative delay, so the branches never sway in lockstep. */
  offset: number;
  /** Sway amplitude multiplier. */
  force: number;
  perch?: boolean;
};

const VARIANTS: Variant[] = [
  {
    id: "main",
    place: "bottom-right",
    width: "clamp(19rem, 27vw, 28rem)",
    offset: 0,
    force: 1,
    perch: true,
  },
  {
    id: "top",
    place: "top-right",
    width: "clamp(13rem, 18vw, 19rem)",
    offset: -2.6,
    force: 1.35,
  },
  {
    id: "far",
    place: "bottom-left",
    width: "clamp(11rem, 16vw, 17rem)",
    offset: -4.9,
    force: 1.6,
  },
  {
    id: "wisp",
    place: "top-left",
    width: "clamp(8rem, 11vw, 12rem)",
    offset: -1.4,
    force: 1.9,
  },
];

const BLOSSOMS = [
  { x: 92, y: 196, scale: 1, delay: 0 },
  { x: 168, y: 162, scale: 0.78, delay: 1.3 },
  { x: 236, y: 126, scale: 0.9, delay: 2.4 },
  { x: 342, y: 70, scale: 0.72, delay: 3.1 },
];

const BUDS = [
  { x: 132, y: 168, delay: 0.6 },
  { x: 204, y: 156, delay: 1.8 },
  { x: 272, y: 96, delay: 2.9 },
  { x: 318, y: 108, delay: 3.6 },
];

function Blossom({
  x,
  y,
  scale,
  delay,
}: {
  x: number;
  y: number;
  scale: number;
  delay: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="peach-blossom" style={{ animationDelay: `${delay}s` }}>
        <circle cx="-8" cy="-1" r="6.4" className="peach-petal" />
        <circle cx="8" cy="-1" r="6.4" className="peach-petal" />
        <circle cx="0" cy="-8.5" r="6.4" className="peach-petal" />
        <circle cx="-5.4" cy="7" r="6.4" className="peach-petal" />
        <circle cx="5.4" cy="7" r="6.4" className="peach-petal" />
        <circle cx="0" cy="0" r="3.4" className="peach-pistil" />
      </g>
    </g>
  );
}

function Bough({ variant }: { variant: Variant }) {
  return (
    <div
      className={`peach-branch peach-branch--${variant.place}`}
      style={
        {
          "--branch-width": variant.width,
          "--branch-offset": `${variant.offset}s`,
          "--branch-force": variant.force,
        } as CSSProperties
      }
    >
      <svg viewBox="0 0 420 260" fill="none">
        <g className="peach-sway">
          {/* Main bough plus two offshoots. */}
          <path
            className="peach-bough"
            d="M-12 216C68 208 128 190 184 158 238 128 286 100 348 72"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            className="peach-bough peach-bough--thin"
            d="M126 194c14-16 30-26 52-30"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            className="peach-bough peach-bough--thin"
            d="M262 114c16 2 30 10 40 22"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {BUDS.map((bud, index) => (
            <circle
              key={index}
              className="peach-bud"
              cx={bud.x}
              cy={bud.y}
              r="3.6"
              style={{ animationDelay: `${bud.delay}s` }}
            />
          ))}

          {BLOSSOMS.map((blossom, index) => (
            <Blossom key={index} {...blossom} />
          ))}

          {/* Sparrow landing spot — measured at runtime, never painted. */}
          {variant.perch ? (
            <circle
              className="peach-perch"
              cx="300"
              cy="86"
              r="1"
              fill="none"
            />
          ) : null}
        </g>
      </svg>
    </div>
  );
}

export function PeachBranch() {
  return (
    <div className="peach-grove" aria-hidden="true">
      {VARIANTS.map((variant) => (
        <Bough key={variant.id} variant={variant} />
      ))}
    </div>
  );
}
