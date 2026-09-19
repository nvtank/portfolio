"use client";
import { type ReactNode, useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const lenis = new Lenis({
          duration: 1.1,
          smoothWheel: true,
          syncTouch: false,
          anchors: { offset: -88 },
          wheelMultiplier: 0.9,
        });
        const update = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        const wrap = (event: Event) =>
          lenis.scrollTo((event as CustomEvent<{ top: number }>).detail.top, {
            immediate: true,
          });
        window.addEventListener("portfolio:wrap", wrap);
        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);
        const modalObserver = new MutationObserver(() => {
          if (document.body.style.overflow === "hidden") lenis.stop();
          else lenis.start();
        });
        modalObserver.observe(document.body, {
          attributes: true,
          attributeFilter: ["style"],
        });
        if (document.body.style.overflow === "hidden") lenis.stop();
        return () => {
          modalObserver.disconnect();
          gsap.ticker.remove(update);
          window.removeEventListener("portfolio:wrap", wrap);
          lenis.destroy();
        };
      },
    );
    return () => media.revert();
  }, []);
  return children;
}
