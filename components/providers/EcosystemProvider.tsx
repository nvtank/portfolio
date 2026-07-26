"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type EcosystemValue = {
  /** 0 → 1 as the hero scrolls out of the viewport. Drives the floating island. */
  heroProgress: number;
  /** 0 → 1 as the about section takes over. Drives the seeds falling out of the hero tree. */
  handoff: number;
  /** 0 → 1 across the whole document. */
  journey: number;
};

const initial: EcosystemValue = { heroProgress: 0, handoff: 0, journey: 0 };

const EcosystemContext = createContext<EcosystemValue>(initial);

export function useEcosystem() {
  return useContext(EcosystemContext);
}

function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

/** Rounded so the provider only re-renders on visible change, not on every scroll tick. */
function quantize(value: number) {
  return Math.round(value * 200) / 200;
}

export function EcosystemProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<EcosystemValue>(initial);
  const frameRef = useRef(0);
  const lastRef = useRef(initial);

  useEffect(() => {
    const root = document.documentElement;

    const measure = () => {
      const viewport = window.innerHeight || 1;
      const hero = document.getElementById("hero");
      const about = document.getElementById("about");

      let heroProgress = 0;
      if (hero) {
        const rect = hero.getBoundingClientRect();
        heroProgress = clamp01(-rect.top / Math.max(1, rect.height));
      }

      // The seeds travel while the about section climbs the last three quarters of the viewport.
      let handoff = 0;
      if (about) {
        const rect = about.getBoundingClientRect();
        handoff = clamp01((viewport - rect.top) / (viewport * 0.75));
      } else {
        handoff = heroProgress;
      }

      const scrollable = root.scrollHeight - viewport;
      const journey = scrollable > 0 ? clamp01(window.scrollY / scrollable) : 0;

      const next = {
        heroProgress: quantize(heroProgress),
        handoff: quantize(handoff),
        journey: quantize(journey),
      };

      root.style.setProperty("--eco-hero", String(next.heroProgress));
      root.style.setProperty("--eco-handoff", String(next.handoff));
      root.style.setProperty("--eco-journey", String(next.journey));

      const last = lastRef.current;
      if (
        last.heroProgress === next.heroProgress &&
        last.handoff === next.handoff &&
        last.journey === next.journey
      ) {
        return;
      }
      lastRef.current = next;
      setValue(next);
    };

    const schedule = () => {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = window.requestAnimationFrame(measure);
    };

    // The about section is lazy-mounted, so re-measure once the document settles.
    const settle = window.setTimeout(schedule, 600);
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.clearTimeout(settle);
      window.cancelAnimationFrame(frameRef.current);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <EcosystemContext.Provider value={value}>
      {children}
    </EcosystemContext.Provider>
  );
}
