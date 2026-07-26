/**
 * A hand-drawn branch with blossoms and leaves, replacing project thumbnails with a living,
 * gently-swaying background instead of a photo. One base composition (anchored bottom-left) is
 * mirrored/rotated per `variant` so it can grow from any corner — the same trick `leaf-mask-N`
 * used for card corner-rounding, now reused to pick which corner the branch grows from.
 */

const LEAF_PATH =
  "M0,-10 C 6,-8 9,-2 6,4 C 4,8 1,10 0,10 C -1,10 -4,8 -6,4 C -9,-2 -6,-8 0,-10 Z";

const VARIANT_TRANSFORM: Record<1 | 2 | 3 | 4, string | undefined> = {
  1: undefined,
  2: "rotate(180 120 120)",
  3: "scale(-1,1) translate(-240,0)",
  4: "scale(1,-1) translate(0,-240)",
};

const LEAVES = [
  { x: 62, y: 172, rotate: -28, scale: 1, delay: 0 },
  { x: 118, y: 118, rotate: 18, scale: 0.85, delay: 0.6 },
  { x: 168, y: 66, rotate: -12, scale: 0.75, delay: 1.1 },
];

const BLOSSOMS = [
  { cx: 86, cy: 148, scale: 1, delay: 0 },
  { cx: 142, cy: 92, scale: 0.82, delay: 0.9 },
  { cx: 196, cy: 40, scale: 0.68, delay: 1.6 },
];

function Blossom({
  cx,
  cy,
  scale,
  delay,
}: {
  cx: number;
  cy: number;
  scale: number;
  delay: number;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <g className="branch-blossom" style={{ animationDelay: `${delay}s` }}>
        <circle cx="-6.4" cy="0" r="5.2" className="branch-blossom-petal" />
        <circle cx="6.4" cy="0" r="5.2" className="branch-blossom-petal" />
        <circle cx="0" cy="-6.4" r="5.2" className="branch-blossom-petal" />
        <circle cx="-4.2" cy="5.6" r="5.2" className="branch-blossom-petal" />
        <circle cx="4.2" cy="5.6" r="5.2" className="branch-blossom-petal" />
        <circle cx="0" cy="0" r="3.1" className="branch-blossom-center" />
      </g>
    </g>
  );
}

function Leaf({
  x,
  y,
  rotate,
  scale,
  delay,
}: {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  delay: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d={LEAF_PATH}
        className="branch-leaf"
        style={{ animationDelay: `${delay}s` }}
      />
    </g>
  );
}

function PerchedBird() {
  return (
    <g transform="translate(158 84)">
      <g className="branch-bird-body">
        <path
          d="M-14 6C-9-4 4-6 12 1c3 3 5 3 8 1-3 5-6 6-9 5 1 4-2 8-7 9-9 2-16-4-18-10Z"
          className="branch-bird-wing"
        />
        <path d="m18 3 8 3-8 3Z" className="branch-bird-beak" />
        <circle cx="9" cy="-1" r="1.6" className="branch-bird-eye" />
      </g>
    </g>
  );
}

export function BranchOrnament({
  variant,
  withBird = false,
  className,
}: {
  variant: 1 | 2 | 3 | 4;
  withBird?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`branch-ornament${className ? ` ${className}` : ""}`}
      viewBox="0 0 240 240"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g transform={VARIANT_TRANSFORM[variant]}>
        <g className="branch-sway">
          <path
            d="M10 230C60 190 70 140 130 110C170 90 190 60 210 20"
            className="branch-line"
            fill="none"
            strokeLinecap="round"
          />
          {LEAVES.map((leaf, index) => (
            <Leaf key={index} {...leaf} />
          ))}
          {BLOSSOMS.map((blossom, index) => (
            <Blossom key={index} {...blossom} />
          ))}
          {withBird ? <PerchedBird /> : null}
        </g>
      </g>
    </svg>
  );
}
