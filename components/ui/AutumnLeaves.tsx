"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const LEAF_COUNT = 24;
const LEAF_COLORS = [
  "#f2b84b",
  "#ffd980",
  "#ec8f5e",
  "#e0a458",
  "#f7c873",
  "#d98e3c",
];

type Leaf = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  drift: number;
  scale: number;
  rotate: number;
  color: string;
  flip: number;
};

type LeafStyle = CSSProperties & {
  "--drift": string;
  "--flip": number;
  "--rotate-start": string;
  "--scale": number;
};

function createLeaves(): Leaf[] {
  return Array.from({ length: LEAF_COUNT }, (_, id) => ({
    id,
    left: Math.random() * 100,
    delay: Math.random() * 1.6,
    duration: 5.5 + Math.random() * 3.5,
    drift: 50 + Math.random() * 100,
    scale: 0.55 + Math.random() * 0.65,
    rotate: Math.random() * 360,
    color: LEAF_COLORS[id % LEAF_COLORS.length],
    flip: id % 2 === 0 ? 1 : -1,
  }));
}

export function AutumnLeaves() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const leaves = useMemo(createLeaves, []);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    const maxLife = leaves.reduce(
      (max, leaf) => Math.max(max, leaf.delay + leaf.duration),
      0,
    );
    const timer = window.setTimeout(
      () => setVisible(false),
      (maxLife + 0.6) * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [leaves, reducedMotion]);

  if (!visible || reducedMotion) return null;

  return (
    <div className="autumn-leaves" aria-hidden="true">
      {leaves.map((leaf) => (
        <span
          key={leaf.id}
          className="autumn-leaf"
          style={
            {
              left: `${leaf.left}%`,
              animationDelay: `${leaf.delay}s`,
              animationDuration: `${leaf.duration}s`,
              "--drift": `${leaf.drift}px`,
              "--flip": leaf.flip,
              "--rotate-start": `${leaf.rotate}deg`,
              "--scale": leaf.scale,
            } as LeafStyle
          }
        >
          <svg viewBox="0 0 40 40" fill="none">
            <path
              d="M33.5 6.5C19 6.7 8.5 13.4 8.5 24.6c0 5.4 3.7 8.9 8.9 8.9C28.6 33.5 34 22 33.5 6.5Z"
              fill={leaf.color}
            />
            <path
              d="M9 32c4.8-7.1 10.7-12.4 18.3-17"
              stroke="#7a4a1c"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
