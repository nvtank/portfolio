import type { CSSProperties } from "react";

export type SectionTransitionVariant =
  | "canopy"
  | "ridge"
  | "river"
  | "dunes"
  | "sunrise";

type SectionTransitionProps = {
  from: string;
  to: string;
  accent?: string;
  variant?: SectionTransitionVariant;
};

type TransitionStyle = CSSProperties & {
  "--transition-from": string;
  "--transition-to": string;
  "--transition-accent": string;
};

const SHAPES: Record<
  SectionTransitionVariant,
  { main: string; accent: string; line: string }
> = {
  canopy: {
    accent:
      "M0 118C194 62 344 135 528 93c184-42 300 11 476-18 198-33 345 44 596-13V220H0Z",
    main: "M0 137c206-43 354 20 542-14 184-34 305 14 478-11 190-28 344 38 580-4v112H0Z",
    line: "M0 137c206-43 354 20 542-14 184-34 305 14 478-11 190-28 344 38 580-4",
  },
  ridge: {
    accent:
      "M0 160 180 72l128 66L478 38l210 116 174-82 164 76 205-111 145 93 224-78v168H0Z",
    main:
      "M0 178 190 103l120 62 170-92 205 105 180-76 160 72 210-101 148 88 237-67v126H0Z",
    line:
      "M0 178 190 103l120 62 170-92 205 105 180-76 160 72 210-101 148 88 237-67",
  },
  river: {
    accent:
      "M0 88c249 93 395-39 624 38 244 81 399-53 640 17 120 35 225 27 336-3v80H0Z",
    main:
      "M0 126c245 79 399-45 624 26 247 78 402-48 637 19 124 36 230 29 339 0v49H0Z",
    line:
      "M0 126c245 79 399-45 624 26 247 78 402-48 637 19 124 36 230 29 339 0",
  },
  dunes: {
    accent:
      "M0 152c167-113 337-99 507 8 184-127 379-125 574-2 167-106 340-103 519-11v73H0Z",
    main:
      "M0 177c176-95 343-81 508 15 188-107 380-105 575-4 163-89 335-85 517-7v39H0Z",
    line:
      "M0 177c176-95 343-81 508 15 188-107 380-105 575-4 163-89 335-85 517-7",
  },
  sunrise: {
    accent:
      "M0 154c224-48 356-35 538 13 205 54 358-78 583-29 166 36 295 43 479 2v80H0Z",
    main:
      "M0 179c220-37 359-23 535 17 208 47 362-63 588-22 166 30 296 35 477 3v43H0Z",
    line:
      "M0 179c220-37 359-23 535 17 208 47 362-63 588-22 166 30 296 35 477 3",
  },
};

export function SectionTransition({
  from,
  to,
  accent = "#f2b84b",
  variant = "canopy",
}: SectionTransitionProps) {
  const shape = SHAPES[variant];
  const style = {
    "--transition-from": from,
    "--transition-to": to,
    "--transition-accent": accent,
  } as TransitionStyle;

  return (
    <div
      className={`section-transition section-transition--${variant}`}
      style={style}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1600 220" preserveAspectRatio="none">
        <rect
          className="section-transition__from"
          width="1600"
          height="220"
        />
        {variant === "sunrise" ? (
          <circle
            className="section-transition__sun"
            cx="1260"
            cy="128"
            r="74"
          />
        ) : null}
        <path className="section-transition__accent" d={shape.accent} />
        <path className="section-transition__to" d={shape.main} />
        <path className="section-transition__line" d={shape.line} />
        <g className="section-transition__seeds">
          <circle cx="220" cy="96" r="5" />
          <circle cx="248" cy="79" r="3" />
          <circle cx="1340" cy="86" r="4" />
        </g>
      </svg>
    </div>
  );
}
