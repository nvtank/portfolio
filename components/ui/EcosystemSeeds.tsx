"use client";

import { memo } from "react";
import { useEcosystem } from "@/components/providers/EcosystemProvider";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Glowing seeds shaken loose from the hero tree as it scrolls away, drifting down into the
 * about section where its tree germinates. Positions are pure CSS driven by --eco-handoff, so
 * scrolling costs no React work.
 */
const SEEDS = Array.from({ length: 14 }, (_, index) => {
  const spread = (index / 13) * 2 - 1;
  return {
    id: index,
    // Clustered around the hero tree (right of centre on desktop) and fanning outwards.
    x: 62 + spread * 26,
    drift: spread * 12 - 6,
    delay: (index % 5) * 0.055,
    scale: 0.55 + ((index * 37) % 100) / 140,
    hue: index % 3,
  };
});

/** Static markup — every position is resolved in CSS from --eco-handoff. */
const SeedField = memo(function SeedField() {
  return (
    <div className="ecosystem-seeds" aria-hidden="true">
      {SEEDS.map((seed) => (
        <span
          key={seed.id}
          className={`ecosystem-seed ecosystem-seed--${seed.hue}`}
          style={
            {
              "--seed-x": `${seed.x}vw`,
              "--seed-drift": `${seed.drift}vw`,
              "--seed-delay": `${seed.delay}`,
              "--seed-scale": seed.scale,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
});

export function EcosystemSeeds() {
  const { handoff, heroProgress } = useEcosystem();
  const reducedMotion = useReducedMotion();

  // Only alive during the hero → about handover.
  const alive = !reducedMotion && heroProgress > 0.12 && handoff < 0.995;
  if (!alive) return null;

  return <SeedField />;
}
