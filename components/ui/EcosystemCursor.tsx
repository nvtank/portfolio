"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { LeafIcon } from "./Icons";

export function EcosystemCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const desktopPointerFallback =
      window.innerWidth >= 1024 && navigator.maxTouchPoints === 0;
    if (reducedMotion || (!finePointer.matches && !desktopPointerFallback))
      return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    document.documentElement.classList.add("has-ecosystem-cursor");

    let frame = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let angle = -28;

    const render = () => {
      const deltaX = targetX - currentX;
      const deltaY = targetY - currentY;
      currentX += deltaX * 0.2;
      currentY += deltaY * 0.2;
      if (Math.abs(deltaX) + Math.abs(deltaY) > 0.4) {
        angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 38;
      }
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${angle}deg)`;
      frame = window.requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add("is-visible");
      const target = event.target instanceof Element ? event.target : null;
      cursor.classList.toggle(
        "is-interactive",
        Boolean(target?.closest("a, button, [role='button']")),
      );
      cursor.classList.toggle(
        "is-text",
        Boolean(target?.closest("input, textarea")),
      );
    };
    const onPointerDown = () => cursor.classList.add("is-pressed");
    const onPointerUp = () => cursor.classList.remove("is-pressed");
    const onPointerLeave = () => cursor.classList.remove("is-visible");

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);
    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener(
        "mouseleave",
        onPointerLeave,
      );
      document.documentElement.classList.remove("has-ecosystem-cursor");
    };
  }, [reducedMotion]);

  return (
    <div className="ecosystem-cursor" ref={cursorRef} aria-hidden="true">
      <span className="ecosystem-cursor__halo" />
      <LeafIcon />
    </div>
  );
}
