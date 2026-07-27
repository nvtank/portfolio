"use client";

import React, { useMemo, type CSSProperties } from "react";

type Position = "top" | "bottom" | "left" | "right";
type Curve = "linear" | "bezier" | "ease-in" | "ease-out" | "ease-in-out";

type GradualBlurProps = {
  position?: Position;
  strength?: number;
  height?: string;
  width?: string;
  divCount?: number;
  exponential?: boolean;
  zIndex?: number;
  opacity?: number;
  curve?: Curve;
  /** "parent" pins it inside the nearest positioned ancestor, "page" fixes it to the viewport. */
  target?: "parent" | "page";
  className?: string;
  style?: CSSProperties;
};

const CURVE_FUNCTIONS: Record<Curve, (p: number) => number> = {
  linear: (p) => p,
  bezier: (p) => p * p * (3 - 2 * p),
  "ease-in": (p) => p * p,
  "ease-out": (p) => 1 - Math.pow(1 - p, 2),
  "ease-in-out": (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2),
};

const GRADIENT_DIRECTION: Record<Position, string> = {
  top: "to top",
  bottom: "to bottom",
  left: "to left",
  right: "to right",
};

/**
 * React Bits GradualBlur — a stack of masked backdrop-filter layers that fades content
 * out toward an edge. Trimmed to the props this site actually uses (no hover/scroll
 * animation, no responsive overrides), so it stays a purely presentational element.
 */
function GradualBlurBase({
  position = "bottom",
  strength = 2,
  height = "6rem",
  width,
  divCount = 5,
  exponential = false,
  zIndex = 3,
  opacity = 1,
  curve = "linear",
  target = "parent",
  className = "",
  style,
}: GradualBlurProps) {
  const blurDivs = useMemo(() => {
    const divs: React.ReactElement[] = [];
    const increment = 100 / divCount;
    const curveFunc = CURVE_FUNCTIONS[curve] ?? CURVE_FUNCTIONS.linear;
    const direction = GRADIENT_DIRECTION[position];

    for (let i = 1; i <= divCount; i++) {
      const progress = curveFunc(i / divCount);
      const blurValue = exponential
        ? Math.pow(2, progress * 4) * 0.0625 * strength
        : 0.0625 * (progress * divCount + 1) * strength;

      const p1 = Math.round((increment * i - increment) * 10) / 10;
      const p2 = Math.round(increment * i * 10) / 10;
      const p3 = Math.round((increment * i + increment) * 10) / 10;
      const p4 = Math.round((increment * i + increment * 2) * 10) / 10;

      let gradient = `transparent ${p1}%, black ${p2}%`;
      if (p3 <= 100) gradient += `, black ${p3}%`;
      if (p4 <= 100) gradient += `, transparent ${p4}%`;

      divs.push(
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            maskImage: `linear-gradient(${direction}, ${gradient})`,
            WebkitMaskImage: `linear-gradient(${direction}, ${gradient})`,
            backdropFilter: `blur(${blurValue.toFixed(3)}rem)`,
            WebkitBackdropFilter: `blur(${blurValue.toFixed(3)}rem)`,
            opacity,
          }}
        />,
      );
    }

    return divs;
  }, [curve, divCount, exponential, opacity, position, strength]);

  const containerStyle = useMemo<CSSProperties>(() => {
    const isVertical = position === "top" || position === "bottom";
    const isPage = target === "page";
    const base: CSSProperties = {
      position: isPage ? "fixed" : "absolute",
      pointerEvents: "none",
      zIndex: isPage ? zIndex + 100 : zIndex,
      ...style,
    };

    if (isVertical) {
      base.height = height;
      base.width = width ?? "100%";
      base[position] = 0;
      base.left = 0;
      base.right = 0;
    } else {
      base.width = width ?? height;
      base.height = "100%";
      base[position] = 0;
      base.top = 0;
      base.bottom = 0;
    }

    return base;
  }, [height, position, style, target, width, zIndex]);

  return (
    <div
      aria-hidden="true"
      className={`gradual-blur ${target === "page" ? "gradual-blur-page" : "gradual-blur-parent"} ${className}`.trim()}
      style={containerStyle}
    >
      <div className="gradual-blur-inner">{blurDivs}</div>
    </div>
  );
}

export const GradualBlur = React.memo(GradualBlurBase);
GradualBlur.displayName = "GradualBlur";

export default GradualBlur;
