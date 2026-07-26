"use client";

import { type ReactNode, useEffect } from "react";

type SmoothScrollProviderProps = {
  children: ReactNode;
};

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactViewport = window.matchMedia("(max-width: 767px)");
    if (media.matches || compactViewport.matches) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;

    void Promise.all([import("lenis"), import("@/lib/animation")]).then(
      ([lenisModule, animationModule]) => {
        if (cancelled) return;
        const { gsap, ScrollTrigger } = animationModule.registerGsap();
        const lenis = new lenisModule.default({
          duration: 1.05,
          smoothWheel: true,
          syncTouch: false,
          wheelMultiplier: 0.9,
        });

        const update = (time: number) => lenis.raf(time * 1000);
        const refresh = () => lenis.resize();

        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);

        ScrollTrigger.scrollerProxy(document.documentElement, {
          scrollTop(value?: number) {
            if (typeof value === "number") {
              lenis.scrollTo(value, { immediate: true });
            }
            return lenis.scroll;
          },
          getBoundingClientRect() {
            return {
              top: 0,
              left: 0,
              width: window.innerWidth,
              height: window.innerHeight,
            };
          },
          pinType: "fixed",
        });

        ScrollTrigger.addEventListener("refresh", refresh);
        ScrollTrigger.refresh();
        dispose = () => {
          ScrollTrigger.removeEventListener("refresh", refresh);
          gsap.ticker.remove(update);
          lenis.destroy();
        };
      },
    );

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return children;
}
