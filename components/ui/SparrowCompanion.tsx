"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** How far you must scroll (as a share of one viewport) before the bird is fully airborne. */
const TAKEOFF_DISTANCE = 0.5;
/** Wings keep beating this long after the last scroll tick, then the bird glides. */
const GLIDE_DELAY = 420;

type Perch = { x: number; y: number };

function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

/**
 * A sparrow that perches on the hero's peach branch and takes off once you scroll.
 * Its position is a pure function of scrollY, so scrolling back up retraces the flight
 * exactly — only the facing flips, which is what makes the reversal read as deliberate.
 *
 * Everything below runs on refs and direct style writes: the bird must never re-render
 * React on scroll.
 */
export function SparrowCompanion() {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const perchRef = useRef<Perch | null>(null);
  const frameRef = useRef(0);
  const perchFrameRef = useRef(0);
  const glideTimerRef = useRef(0);
  const lastXRef = useRef(0);
  const facingRef = useRef(1);
  const flappingRef = useRef(false);
  const perchedRef = useRef(true);
  const [active, setActive] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    /** Live viewport position of the branch tip, or null when the branch isn't rendered. */
    const readPerch = (): Perch | null => {
      const marker = document.querySelector(".peach-perch");
      if (!marker) return null;
      const rect = marker.getBoundingClientRect();
      // A hidden branch (mobile breakpoint) collapses to a zero box.
      if (rect.width === 0 && rect.height === 0) return null;
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    };

    const perch = readPerch();
    perchRef.current = perch;
    setActive(Boolean(perch));
    if (!perch) return;

    const root = rootRef.current;
    const body = bodyRef.current;
    if (!root || !body) return;

    const place = (x: number, y: number) => {
      root.style.setProperty("--sparrow-x", `${x}px`);
      root.style.setProperty("--sparrow-y", `${y}px`);
    };

    place(perch.x, perch.y);
    body.style.setProperty("--sparrow-face", "1");

    if (reducedMotion) {
      // Stay perched: no flight, no flapping, no scroll listener.
      const onResize = () => {
        const next = readPerch();
        if (!next) return setActive(false);
        perchRef.current = next;
        place(next.x, next.y);
      };
      window.addEventListener("resize", onResize, { passive: true });
      return () => window.removeEventListener("resize", onResize);
    }

    const setFlapping = (value: boolean) => {
      if (flappingRef.current === value) return;
      flappingRef.current = value;
      root.classList.toggle("is-flapping", value);
    };

    const setPerched = (value: boolean) => {
      if (perchedRef.current === value) return;
      perchedRef.current = value;
      root.classList.toggle("is-perched", value);
    };

    /**
     * The branch sways, so a perch measured once drifts out from under the bird's feet.
     * While it's on (or nearly on) the branch we re-read the marker every frame and ride
     * along; the loop is cancelled the moment the bird is properly airborne.
     */
    const rideBranch = () => {
      const next = readPerch();
      if (next) {
        perchRef.current = next;
        if (perchedRef.current) {
          place(next.x, next.y);
          lastXRef.current = next.x;
        }
      }
      perchFrameRef.current = window.requestAnimationFrame(rideBranch);
    };

    const startRiding = () => {
      if (perchFrameRef.current) return;
      perchFrameRef.current = window.requestAnimationFrame(rideBranch);
    };

    const stopRiding = () => {
      window.cancelAnimationFrame(perchFrameRef.current);
      perchFrameRef.current = 0;
    };

    const measure = () => {
      const current = perchRef.current;
      if (!current) return;

      const viewportW = window.innerWidth || 1;
      const viewportH = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const scrollable = document.documentElement.scrollHeight - viewportH;
      const journey = scrollable > 0 ? clamp01(scrollY / scrollable) : 0;

      const raw = clamp01(scrollY / (viewportH * TAKEOFF_DISTANCE));
      const takeoff = 1 - (1 - raw) * (1 - raw); // ease-out: launches quickly, settles softly

      // Keep the branch tracked slightly past the perch so returning to the top lands cleanly.
      if (takeoff < 0.15) startRiding();
      else stopRiding();

      const perched = takeoff < 0.02;
      setPerched(perched);
      if (perched) return; // rideBranch owns the position while it's sitting down

      // Lazy wander across the viewport; the two frequencies keep it from looping obviously.
      // Y stays clear of the fixed navbar up top and the scroll cue at the bottom.
      const flightX =
        (48 + 40 * Math.sin(journey * Math.PI * 2.6 + 0.4)) * (viewportW / 100);
      const flightY =
        (43 + 22 * Math.sin(journey * Math.PI * 4.3 + 1.9)) * (viewportH / 100);

      const x = current.x + (flightX - current.x) * takeoff;
      const y = current.y + (flightY - current.y) * takeoff;
      place(x, y);

      const dx = x - lastXRef.current;
      lastXRef.current = x;

      // Only commit a turn on real horizontal travel, or the bird twitches at the apexes.
      if (Math.abs(dx) > 0.6) {
        const facing = dx >= 0 ? 1 : -1;
        if (facing !== facingRef.current) {
          facingRef.current = facing;
          body.style.setProperty("--sparrow-face", String(facing));
        }
        // Bank into the direction of travel.
        body.style.setProperty(
          "--sparrow-tilt",
          `${Math.max(-16, Math.min(16, dx * 0.5))}deg`,
        );
      }

      setFlapping(true);
      window.clearTimeout(glideTimerRef.current);
      glideTimerRef.current = window.setTimeout(
        () => setFlapping(false),
        GLIDE_DELAY,
      );
    };

    const schedule = () => {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = window.requestAnimationFrame(measure);
    };

    const onResize = () => {
      if (!readPerch()) {
        stopRiding();
        setActive(false);
        return;
      }
      schedule();
    };

    lastXRef.current = perch.x;
    startRiding();
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(frameRef.current);
      stopRiding();
      window.clearTimeout(glideTimerRef.current);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      className={`sparrow is-perched${active ? " is-active" : ""}`}
      aria-hidden="true"
    >
      <div className="sparrow-bob">
        <div className="sparrow-body" ref={bodyRef}>
          <svg viewBox="0 0 64 52" fill="none">
            {/* Tail — short and fanned, the way a sparrow's reads in silhouette */}
            <path className="sparrow-tail" d="M20 29 3 23l4 7-4 6 18 1Z" />
            {/* Legs — only shown while perched */}
            <g className="sparrow-legs">
              <path
                d="M29 37v6M35 37v6"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M26.5 43h5M32.5 43h5"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
            {/* Body */}
            <ellipse
              className="sparrow-belly"
              cx="31"
              cy="28"
              rx="13.5"
              ry="9.5"
            />
            {/* Head + the small pale cheek spot a house sparrow is known for */}
            <circle className="sparrow-cap" cx="45" cy="20" r="8.5" />
            <ellipse
              className="sparrow-cheek"
              cx="46.8"
              cy="22.8"
              rx="4"
              ry="3"
            />
            <path className="sparrow-beak" d="M52.4 19l6.6 2.3-6.6 2.4Z" />
            <circle className="sparrow-eye" cx="46.4" cy="17.4" r="1.8" />
            {/* Wing — grouped so the feather line beats with the wing, not against it */}
            <g className="sparrow-wing">
              <path d="M23 24c6-6 15-6.5 20.5-1.5 3 2.8 2.8 7.6-1.2 10.4-5.8 4-14.5 1.8-19.3-3Z" />
              <path
                className="sparrow-wing-edge"
                d="M26 30c5 2.6 11.2 2.8 15.6.2"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
