import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// The dialog is a separate scroll surface. Its clock and triggers must never
// receive input from the wrapped gallery or from the outgoing sheet.
export function useCaseMotion(
  ref: RefObject<HTMLDivElement | null>,
  enabled: boolean,
) {
  const engine = useRef<Lenis | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    gsap.registerPlugin(ScrollTrigger);
    const content = el.querySelector<HTMLElement>("article")!;
    const lenis = new Lenis({
      wrapper: el,
      content,
      autoRaf: false,
      lerp: 0.115,
      smoothWheel: true,
      syncTouch: false,
      overscroll: false,
    });
    engine.current = lenis;
    const tick = (seconds: number) => lenis.raf(seconds * 1000);
    gsap.ticker.add(tick);
    lenis.on("scroll", ScrollTrigger.update);

    // The FLIP-like opening temporarily changes the sheet's bounds.
    // Measure only when it has its final position.
    let ctx: gsap.Context | undefined;
    const start = () => {
      if (ctx) return;
      ctx = gsap.context(() => {
        const hero = el.querySelector<HTMLElement>(".opening")!;
        const scrub = {
          scroller: el,
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.fromTo(
          hero.querySelectorAll(".motion-cover > *"),
          { scale: 1, yPercent: 0 },
          {
            scale: 1.24,
            yPercent: 9,
            ease: "none",
            scrollTrigger: scrub,
          },
        );
        const card = hero.querySelector("[data-float]");
        const sweep = hero.querySelector(".sweep");
        const stack = hero.querySelector(".stack-plates,.shell-window,.crop");
        const desk = hero.querySelector(".workspace-console");
        if (sweep)
          gsap.fromTo(
            sweep,
            { left: "8%" },
            { left: "95%", ease: "none", scrollTrigger: { ...scrub } },
          );
        if (card)
          gsap.to(card, {
            yPercent: -38,
            rotation: -6,
            ease: "none",
            scrollTrigger: { ...scrub },
          });
        if (stack)
          gsap.to(stack, {
            rotation: el.dataset.format === "data" ? -25 : 0,
            yPercent: 7,
            ease: "none",
            scrollTrigger: { ...scrub },
          });
        if (desk)
          gsap.to(desk, {
            yPercent: -14,
            ease: "none",
            scrollTrigger: { ...scrub },
          });
        const bars = content.querySelectorAll(
          ".cpu i,.track-bars i,.auditorium i",
        );
        if (bars.length)
          gsap.from(bars, {
            scaleY: 0,
            transformOrigin: "center bottom",
            duration: 0.5,
            stagger: { amount: 0.62, from: "start" },
            ease: "power3.out",
            scrollTrigger: {
              trigger: bars[0].parentElement,
              scroller: el,
              start: "top 92%",
              once: true,
            },
          });
        gsap.to(hero.querySelector("h2"), {
          yPercent: -28,
          opacity: 0.22,
          ease: "none",
          scrollTrigger: {
            ...scrub,
            start: "top 20%",
            trigger: hero.querySelector("h2")!,
            end: "top -30%",
          },
        });
        for (const panel of content.querySelectorAll<HTMLElement>(
          "[data-rise]",
        )) {
          gsap.from(panel, {
            y: 52,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: panel,
              scroller: el,
              start: "top 96%",
              once: true,
            },
          });
        }
        // Reveal the recorded figures without displaying invented intermediate values.
        const data = hero.querySelector(".case-data dl")!;
        gsap.from(data.children, {
          y: 30,
          opacity: 0,
          stagger: 0.08,
          duration: 0.56,
          ease: "power3.out",
          scrollTrigger: {
            trigger: data,
            scroller: el,
            start: "top 97%",
            once: true,
          },
        });
        const figure = el.querySelector(".study-frame");
        if (figure) {
          gsap.fromTo(
            figure,
            { clipPath: "inset(0 12% 0 12%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: figure,
                scroller: el,
                start: "top 100%",
                end: "center 58%",
                scrub: true,
              },
            },
          );
        }
        const next = el.querySelector(".next-case")!;
        gsap.from(next.querySelector("img"), {
          scale: 1.28,
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            scroller: el,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }, el);
    };
    if (el.hasAttribute("data-settled")) start();
    else el.addEventListener("case-ready", start, { once: true });
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        lenis.resize();
        if (ctx)
          ScrollTrigger.getAll()
            .filter((t) => t.scroller === el)
            .forEach((t) => t.refresh());
      });
    });
    observer.observe(content);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("case-ready", start);
      gsap.ticker.remove(tick);
      lenis.destroy();
      engine.current = null;
      ctx?.revert();
    };
  }, [enabled, ref]);

  return (selector: string) => {
    const target = ref.current?.querySelector<HTMLElement>(selector);
    if (!target) return;
    target.focus({ preventScroll: true });
    if (engine.current)
      engine.current.scrollTo(target, { offset: -24, duration: 1.1 });
    else target.scrollIntoView({ behavior: "instant", block: "start" });
  };
}
