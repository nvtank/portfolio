"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useIntro } from "@/components/providers/IntroProvider";
import { animateAwsAtlas, animateCompactAwsAtlas } from "./aws-atlas-motion";

export function usePortfolioMotion(root: RefObject<HTMLElement | null>) {
  const { canAnimate, complete } = useIntro();
  const completed = useRef(complete),
    prepared = useRef(false);
  completed.current = complete;
  useEffect(() => {
    if (!canAnimate) return;
    gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin, ScrambleTextPlugin);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const entry = (trigger: Element) => ({
          trigger,
          start: "top 88%",
          once: true,
        });
        gsap.from(".hero-title .text-char", {
          yPercent: 115,
          rotateX: -80,
          rotation: (i) => (i % 2 ? 8 : -6),
          opacity: 0,
          stagger: 0.035,
          duration: 1.2,
          ease: "power4.out",
          delay: 0.15,
        });
        gsap.from(".hero-meta, .hero-bottom, .hero-footnote", {
          opacity: 0,
          y: 24,
          duration: 1,
          stagger: 0.1,
          delay: 0.7,
        });
        gsap.to(".hero-star", {
          rotation: 150,
          y: 200,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.to(".hero-title", {
          scaleX: 1.045,
          letterSpacing: "-.095em",
          y: -70,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.to(".hero-orbit textPath", {
          attr: { startOffset: "100%" },
          duration: 28,
          repeat: -1,
          ease: "none",
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) =>
          gsap.from(element, {
            y: 65,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: entry(element),
          }),
        );

        gsap.utils
          .toArray<HTMLElement>("[data-text-effect]")
          .filter((el) => !el.closest(".hero-title"))
          .forEach((element) => {
            const effect = element.dataset.textEffect;
            const chars = element.querySelectorAll(".text-char"),
              words = element.querySelectorAll(".text-word"),
              lines = element.querySelectorAll(".text-line-inner");
            const trigger = entry(element);
            if (effect === "highlight") {
              gsap.fromTo(
                words,
                { color: "#bab4a8" },
                {
                  color: "#25241f",
                  stagger: 0.14,
                  ease: "none",
                  scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    end: "bottom 45%",
                    scrub: 0.6,
                  },
                },
              );
            } else if (effect === "words")
              gsap.from(words, {
                yPercent: 105,
                rotate: 4,
                opacity: 0,
                stagger: 0.09,
                duration: 0.9,
                ease: "power4.out",
                scrollTrigger: trigger,
              });
            else if (effect === "lines")
              gsap.from(lines, {
                yPercent: 115,
                stagger: 0.16,
                duration: 1.1,
                ease: "power4.out",
                scrollTrigger: trigger,
              });
            else if (effect === "flip")
              gsap.from(chars, {
                rotateX: -100,
                yPercent: 40,
                opacity: 0,
                transformOrigin: "50% 100%",
                stagger: 0.025,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: trigger,
              });
            else if (effect === "explode")
              gsap.from(chars, {
                x: (i) => Math.sin(i * 7) * 250,
                y: (i) => Math.cos(i * 9) * 180,
                rotation: (i) => (i % 2 ? 100 : -100),
                scale: 0.1,
                opacity: 0,
                stagger: 0.022,
                duration: 1.3,
                ease: "power4.out",
                scrollTrigger: trigger,
              });
            else if (effect === "blur")
              gsap.from(words, {
                filter: "blur(18px)",
                opacity: 0,
                y: 25,
                stagger: 0.08,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: trigger,
              });
            else if (effect === "perspective")
              gsap.from(chars, {
                z: -450,
                rotateY: 70,
                rotateX: 20,
                opacity: 0,
                stagger: 0.025,
                duration: 1.3,
                ease: "power4.out",
                scrollTrigger: trigger,
              });
            else if (effect === "rotation")
              gsap.from(chars, {
                yPercent: 120,
                rotation: (i) => ((i % 3) - 1) * 22,
                opacity: 0,
                stagger: 0.035,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: trigger,
              });
            else if (effect === "spacing")
              gsap.fromTo(
                element,
                { letterSpacing: ".06em", opacity: 0.2 },
                {
                  letterSpacing: "-.07em",
                  opacity: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: element,
                    start: "top bottom",
                    end: "top 35%",
                    scrub: true,
                  },
                },
              );
            else if (effect === "weight")
              gsap.fromTo(
                element,
                { "--type-weight": 300 },
                {
                  "--type-weight": 700,
                  ease: "none",
                  scrollTrigger: {
                    trigger: element,
                    start: "top 95%",
                    end: "top 25%",
                    scrub: true,
                  },
                },
              );
            else if (effect === "stretch")
              gsap.fromTo(
                element,
                { scaleX: 0.72, transformOrigin: "left center" },
                {
                  scaleX: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: element,
                    start: "top 95%",
                    end: "bottom 45%",
                    scrub: 0.5,
                  },
                },
              );
            else if (effect === "wave")
              gsap.to(chars, {
                yPercent: -14,
                stagger: { each: 0.07, repeat: -1, yoyo: true },
                duration: 1.15,
                ease: "sine.inOut",
              });
            else if (effect !== "gradient")
              gsap.from(chars, {
                yPercent: 105,
                opacity: 0,
                stagger: 0.025,
                duration: 0.9,
                ease: "power4.out",
                scrollTrigger: trigger,
              });
          });
        gsap.utils.toArray<HTMLElement>("[data-decode]").forEach((element) =>
          gsap.to(element, {
            duration: 1.5,
            scrambleText: {
              text: element.dataset.decode || element.textContent || "",
              chars: "01<>/{}",
              revealDelay: 0.2,
              speed: 0.5,
            },
            scrollTrigger: entry(element),
          }),
        );
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) =>
          gsap.to(element, {
            yPercent: Number(element.dataset.parallax),
            ease: "none",
            scrollTrigger: {
              trigger: element.closest("section") || element,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }),
        );
        gsap.utils.toArray<HTMLElement>(".image-mask").forEach((element) =>
          gsap.fromTo(
            element,
            { clipPath: "inset(18% 12% 18% 12%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top 95%",
                end: "top 30%",
                scrub: 0.7,
              },
            },
          ),
        );
        gsap.utils.toArray<HTMLElement>(".image-zoom img").forEach((element) =>
          gsap.fromTo(
            element,
            { scale: 1.2 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: element.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          ),
        );
        gsap.utils.toArray<HTMLElement>(".project").forEach((element, i) =>
          gsap.from(element, {
            x: i % 2 ? 60 : -60,
            y: 90,
            rotation: i % 2 ? 3 : -3,
            opacity: 0.25,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "top 42%",
              scrub: 0.6,
            },
          }),
        );
        gsap.fromTo(
          ".work-heading h2",
          { scale: 1.22, transformOrigin: "left top" },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".work-heading",
              start: "top 90%",
              end: "top 25%",
              scrub: 0.8,
            },
          },
        );
        gsap.to(".manifesto-star", {
          rotation: 270,
          scale: 1.4,
          ease: "none",
          scrollTrigger: {
            trigger: ".manifesto",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(".scroll-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
        gsap.fromTo(
          ".about",
          { backgroundColor: "#f6f3eb" },
          {
            backgroundColor: "#f5eddc",
            ease: "none",
            scrollTrigger: {
              trigger: ".about",
              start: "top 80%",
              end: "bottom 30%",
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          ".awards",
          { backgroundColor: "#f6f3eb" },
          {
            backgroundColor: "#f6dfcf",
            ease: "none",
            scrollTrigger: {
              trigger: ".awards",
              start: "top 90%",
              end: "bottom top",
              scrub: true,
            },
          },
        );
        if (document.querySelector(".morph-mark path"))
          gsap.to(".morph-mark path", {
            morphSVG: "M50 3C76 3 97 24 97 50S76 97 50 97 3 76 3 50 24 3 50 3Z",
            rotation: 180,
            transformOrigin: "50% 50%",
            ease: "none",
            scrollTrigger: {
              trigger: ".identity",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        const skewSetters = gsap.utils
          .toArray<HTMLElement>(".velocity-layer")
          .map((element) =>
            gsap.quickTo(element, "skewY", {
              duration: 0.8,
              ease: "power3.out",
            }),
          );
        const parallaxSetters = gsap.utils
          .toArray<HTMLElement>(".velocity-depth")
          .map((element) =>
            gsap.quickTo(element, "y", { duration: 0.9, ease: "power3.out" }),
          );
        const ticker = gsap.to(".velocity-ticker", {
          xPercent: -25,
          duration: 32,
          repeat: -1,
          ease: "none",
        });
        const velocityTrigger = ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const velocity = gsap.utils.clamp(-3000, 3000, self.getVelocity());
            skewSetters.forEach((set) => set(velocity / -1200));
            parallaxSetters.forEach((set, i) =>
              set(velocity / (i % 2 ? -60 : 80)),
            );
            gsap.to(ticker, {
              timeScale: self.direction * (1 + Math.abs(velocity) / 1800),
              duration: 0.7,
              overwrite: true,
            });
          },
        });
        return () => velocityTrigger.kill();
      });
      media.add(
        "(min-width: 1000px) and (prefers-reduced-motion: no-preference)",
        () => {
          const disposeAtlas = root.current
            ? animateAwsAtlas(root.current)
            : undefined;
          gsap.utils
            .toArray<HTMLElement>(".focus-stack-card")
            .forEach((card, i, cards) => {
              if (i === cards.length - 1) return;
              gsap.fromTo(
                card.querySelector(".stack-card-face"),
                { scale: 1, rotationX: 0, filter: "brightness(1)" },
                {
                  scale: 0.91,
                  rotationX: -5,
                  filter: "brightness(.8)",
                  ease: "none",
                  scrollTrigger: {
                    trigger: cards[i + 1],
                    start: "top 90%",
                    end: "top 140px",
                    scrub: true,
                  },
                },
              );
            });
          const panels = gsap.utils.toArray<HTMLElement>(".corridor-panel");
          if (panels.length) {
            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: ".corridor-stage",
                start: "top 88px",
                end: "+=3400",
                scrub: 1,
                pin: true,
                refreshPriority: 3,
                snap: {
                  snapTo: 1 / panels.length,
                  duration: { min: 0.15, max: 0.45 },
                  delay: 0.3,
                },
              },
            });
            panels.forEach((panel, i) => {
              const time = i * 1.5;
              timeline.fromTo(
                panel,
                {
                  z: i === 0 ? 0 : -1800,
                  rotationY: i === 0 ? 0 : i % 2 ? 16 : -16,
                  opacity: i === 0 ? 1 : 0,
                },
                {
                  z: 0,
                  rotationY: 0,
                  opacity: 1,
                  duration: 1.3,
                  ease: "power1.out",
                },
                time,
              );
              if (i !== panels.length - 1)
                timeline.to(
                  panel,
                  { z: 650, opacity: 0, duration: 1, ease: "power1.in" },
                  time + 1.5,
                );
            });
            timeline.to(
              ".corridor-depth-line",
              { scaleX: 1, ease: "none", duration: timeline.duration() },
              0,
            );
            gsap.to(".corridor-grid", {
              rotationX: 65,
              z: 700,
              ease: "none",
              scrollTrigger: {
                trigger: ".corridor-stage",
                start: "top 88px",
                end: "+=3400",
                scrub: 1,
              },
            });
          }
          return disposeAtlas;
        },
      );
      media.add(
        "(max-width: 999px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (root.current) animateCompactAwsAtlas(root.current);
        },
      );
      media.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const disposers = gsap.utils
            .toArray<HTMLElement>(".magnetic-type, .round-link")
            .map((element) => {
              const x = gsap.quickTo(element, "x", {
                  duration: 0.7,
                  ease: "power3.out",
                }),
                y = gsap.quickTo(element, "y", {
                  duration: 0.7,
                  ease: "power3.out",
                });
              const move = (event: PointerEvent) => {
                const box = element.getBoundingClientRect();
                x((event.clientX - box.left - box.width / 2) * 0.07);
                y((event.clientY - box.top - box.height / 2) * 0.12);
              };
              const leave = () => {
                x(0);
                y(0);
              };
              element.addEventListener("pointermove", move);
              element.addEventListener("pointerleave", leave);
              return () => {
                element.removeEventListener("pointermove", move);
                element.removeEventListener("pointerleave", leave);
                gsap.killTweensOf(element);
              };
            });
          return () => disposers.forEach((dispose) => dispose());
        },
      );
    }, root);
    let active = true;
    const refresh = () => {
      if (active) {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }
    };
    const afterToggle = () => requestAnimationFrame(refresh);
    const element = root.current;
    element?.addEventListener("toggle", afterToggle, true);
    document.fonts.ready.then(() =>
      requestAnimationFrame(() => {
        if (!active) return;
        refresh();
        const hash = window.location.hash.slice(1);
        const target = hash ? document.getElementById(hash) : null;
        if (target)
          window.scrollTo({
            top: target.getBoundingClientRect().top + scrollY - 100,
            behavior: "instant",
          });
        prepared.current = true;
        if (element && completed.current) element.dataset.motionReady = "true";
      }),
    );
    return () => {
      active = false;
      prepared.current = false;
      element?.removeAttribute("data-motion-ready");
      element?.removeEventListener("toggle", afterToggle, true);
      media.revert();
      context.revert();
    };
  }, [root, canAnimate]);
  useEffect(() => {
    if (!complete) return;
    const frame = requestAnimationFrame(() => {
      if (prepared.current && root.current) {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        root.current.dataset.motionReady = "true";
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [complete, root]);
}
