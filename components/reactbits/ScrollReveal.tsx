"use client";

import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type ScrollRevealProps = {
  children: string;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
};

/**
 * React Bits ScrollReveal — words fade and de-blur word by word as the block scrolls past.
 * Unlike the upstream version this only kills the ScrollTriggers it created, so it can't
 * take the rest of the page's scroll animations down with it on unmount.
 */
export function ScrollReveal({
  children,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  containerClassName = "",
  textClassName = "",
  rotationEnd = "bottom bottom",
  wordAnimationEnd = "bottom bottom",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const splitText: ReactNode[] = useMemo(
    () =>
      children.split(/(\s+)/).map((word, index) => {
        if (/^\s+$/.test(word)) return word;
        return (
          <span className="word" key={`${word}-${index}`}>
            {word}
          </span>
        );
      }),
    [children],
  );

  useLayoutEffect(() => {
    if (reducedMotion) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    void import("@/lib/animation").then(({ registerGsap }) => {
      const el = containerRef.current;
      if (cancelled || !el) return;
      const { gsap } = registerGsap();

      const scope = gsap.context(() => {
        gsap.fromTo(
          el,
          { transformOrigin: "0% 50%", rotate: baseRotation },
          {
            ease: "none",
            rotate: 0,
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: rotationEnd,
              scrub: true,
            },
          },
        );

        const words = el.querySelectorAll(".word");

        gsap.fromTo(
          words,
          { opacity: baseOpacity, willChange: "opacity" },
          {
            ease: "none",
            opacity: 1,
            stagger: 0.05,
            scrollTrigger: {
              trigger: el,
              start: "top bottom-=20%",
              end: wordAnimationEnd,
              scrub: true,
            },
          },
        );

        if (enableBlur) {
          gsap.fromTo(
            words,
            { filter: `blur(${blurStrength}px)` },
            {
              ease: "none",
              filter: "blur(0px)",
              stagger: 0.05,
              scrollTrigger: {
                trigger: el,
                start: "top bottom-=20%",
                end: wordAnimationEnd,
                scrub: true,
              },
            },
          );
        }
      }, containerRef);

      dispose = () => scope.revert();
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [
    reducedMotion,
    enableBlur,
    baseRotation,
    baseOpacity,
    rotationEnd,
    wordAnimationEnd,
    blurStrength,
    children,
  ]);

  return (
    <div
      ref={containerRef}
      className={`scroll-reveal ${containerClassName}`.trim()}
    >
      <p className={`scroll-reveal-text ${textClassName}`.trim()}>
        {splitText}
      </p>
    </div>
  );
}

export default ScrollReveal;
