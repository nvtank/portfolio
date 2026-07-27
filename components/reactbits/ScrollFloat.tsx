"use client";

import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type ScrollFloatProps = {
  children: string;
  containerClassName?: string;
  textClassName?: string;
  animationDuration?: number;
  ease?: string;
  scrollStart?: string;
  scrollEnd?: string;
  stagger?: number;
  /** Rendered element — headings should keep their real level for the outline. */
  tag?: "h1" | "h2" | "h3" | "p" | "span";
  id?: string;
};

/**
 * React Bits ScrollFloat. Characters rise and un-squash as the heading scrolls in.
 * GSAP is loaded lazily; with reduced motion the text renders plainly.
 */
export function ScrollFloat({
  children,
  containerClassName = "",
  textClassName = "",
  animationDuration = 1,
  ease = "back.inOut(2)",
  scrollStart = "center bottom+=50%",
  scrollEnd = "bottom bottom-=40%",
  stagger = 0.03,
  tag: Tag = "h2",
  id,
}: ScrollFloatProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const reducedMotion = useReducedMotion();

  const splitText: ReactNode[] = useMemo(
    () =>
      children.split("").map((char, index) => (
        <span className="char" key={`${char}-${index}`}>
          {char === " " ? " " : char}
        </span>
      )),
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
          el.querySelectorAll(".char"),
          {
            willChange: "opacity, transform",
            opacity: 0,
            yPercent: 120,
            scaleY: 2.3,
            scaleX: 0.7,
            transformOrigin: "50% 0%",
          },
          {
            duration: animationDuration,
            ease,
            opacity: 1,
            yPercent: 0,
            scaleY: 1,
            scaleX: 1,
            stagger,
            scrollTrigger: {
              trigger: el,
              start: scrollStart,
              end: scrollEnd,
              scrub: true,
            },
          },
        );
      }, containerRef);
      dispose = () => scope.revert();
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [
    reducedMotion,
    animationDuration,
    ease,
    scrollStart,
    scrollEnd,
    stagger,
    children,
  ]);

  return (
    <Tag
      id={id}
      ref={containerRef}
      className={`scroll-float ${containerClassName}`.trim()}
    >
      <span className={`scroll-float-text ${textClassName}`.trim()}>
        {splitText}
      </span>
    </Tag>
  );
}

export default ScrollFloat;
