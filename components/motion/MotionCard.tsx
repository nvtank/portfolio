"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

/** Independent transform layers keep scroll, attraction, and tilt from fighting. */
export function MotionCard({
  children,
  className = "",
  strength = 12,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current,
      surface = plane.current;
    if (!element || !surface) return;
    const media = gsap.matchMedia();
    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const x = gsap.quickTo(surface, "x", {
          duration: 0.55,
          ease: "power3.out",
        });
        const y = gsap.quickTo(surface, "y", {
          duration: 0.55,
          ease: "power3.out",
        });
        const rx = gsap.quickTo(surface, "rotationX", {
          duration: 0.7,
          ease: "power3.out",
        });
        const ry = gsap.quickTo(surface, "rotationY", {
          duration: 0.7,
          ease: "power3.out",
        });
        let bounds: DOMRect | null = null;
        const enter = () => {
          bounds = element.getBoundingClientRect();
        };
        const move = (event: PointerEvent) => {
          if (!bounds) enter();
          if (!bounds) return;
          const dx = (event.clientX - bounds.left) / bounds.width - 0.5;
          const dy = (event.clientY - bounds.top) / bounds.height - 0.5;
          x(dx * strength);
          y(dy * strength);
          rx(-dy * 9);
          ry(dx * 12);
          surface.style.setProperty("--light-x", `${(dx + 0.5) * 100}%`);
          surface.style.setProperty("--light-y", `${(dy + 0.5) * 100}%`);
        };
        const leave = () => {
          x(0);
          y(0);
          rx(0);
          ry(0);
          bounds = null;
        };
        element.addEventListener("pointerenter", enter);
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", leave);
        return () => {
          element.removeEventListener("pointerenter", enter);
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", leave);
          gsap.killTweensOf(surface);
          gsap.set(surface, { clearProps: "transform" });
        };
      },
    );
    return () => media.revert();
  }, [strength]);
  return (
    <div ref={root} className={`magnetic-card ${className}`}>
      <div ref={plane} className="tilt-plane">
        {children}
        <span className="card-sheen" aria-hidden="true" />
      </div>
    </div>
  );
}
