"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useEcosystem } from "@/components/providers/EcosystemProvider";
import { copy } from "@/content/i18n";
import { aboutChapters } from "@/content/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

function TreeIllustration() {
  const [activeRoot, setActiveRoot] = useState<string | null>(null);
  const { handoff } = useEcosystem();
  const content = copy.about;

  return (
    <div
      className={`about-tree-wrap${handoff > 0.3 ? " is-germinating" : ""}`}
      style={{ "--germination": handoff } as CSSProperties}
    >
      {/* Landing pulse for the seeds shaken loose from the hero island. */}
      <span className="tree-seed-landing" aria-hidden="true" />
      <svg
        className="about-tree"
        viewBox="0 0 520 680"
        role="img"
        aria-label={content.treeAria}
      >
        <defs>
          <linearGradient id="trunkGradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#734f38" />
            <stop offset="1" stopColor="#3f2a21" />
          </linearGradient>
          <filter id="treeShadow">
            <feDropShadow
              dx="0"
              dy="14"
              stdDeviation="14"
              floodColor="#061b14"
              floodOpacity=".18"
            />
          </filter>
        </defs>
        <g filter="url(#treeShadow)">
          <path
            className="tree-trunk"
            d="M260 565c-16-83-25-156-5-240 13-55 7-112-3-165 31 53 42 116 32 177-12 76 5 154 25 228Z"
            fill="url(#trunkGradient)"
          />
          <g
            className="tree-branches"
            fill="none"
            stroke="#5f3d2b"
            strokeWidth="17"
            strokeLinecap="round"
          >
            <path d="M267 374c-48-55-85-87-139-105" />
            <path d="M277 326c48-67 92-95 150-113" />
            <path d="M271 276c-31-59-49-94-86-124" />
            <path d="M278 238c37-59 61-90 96-113" />
          </g>
          {/* Grows with the hero handoff — the canopy lights up as the seeds arrive. */}
          <g className="tree-glow" fill="#f2b84b">
            <circle cx="247" cy="196" r="150" />
            <circle cx="363" cy="225" r="112" />
            <circle cx="150" cy="262" r="104" />
          </g>
          <g className="tree-crown">
            <circle cx="157" cy="245" r="87" fill="#40916c" />
            <circle cx="247" cy="166" r="104" fill="#2d6a4f" />
            <circle cx="363" cy="205" r="100" fill="#1b4d3a" />
            <circle cx="281" cy="270" r="112" fill="#367c5b" />
            <circle cx="407" cy="306" r="69" fill="#2d6a4f" />
            <circle cx="121" cy="338" r="67" fill="#5aa97d" />
          </g>
          <g className="tree-speckles" fill="#f2b84b">
            <circle cx="126" cy="211" r="6" />
            <circle cx="228" cy="102" r="5" />
            <circle cx="352" cy="138" r="6" />
            <circle cx="419" cy="250" r="4" />
            <circle cx="203" cy="278" r="4" />
            <circle cx="331" cy="294" r="5" />
          </g>
          <g
            className="tree-roots"
            fill="none"
            stroke="#5f3d2b"
            strokeWidth="8"
            strokeLinecap="round"
          >
            <path d="M281 545C232 583 182 598 93 607" />
            <path d="M286 553c-22 61-55 79-107 103" />
            <path d="M298 555c27 60 70 76 128 90" />
            <path d="M302 544c47 35 87 48 145 50" />
          </g>
        </g>
      </svg>
      <div className="root-tooltips" aria-label={content.rootsAria}>
        {aboutChapters.map((chapter, index) => (
          <div
            key={chapter.id}
            className={`root-marker root-marker--${index + 1}`}
          >
            <button
              type="button"
              aria-describedby={`tooltip-${chapter.id}`}
              aria-expanded={activeRoot === chapter.id}
              onPointerEnter={() => setActiveRoot(chapter.id)}
              onPointerLeave={() => setActiveRoot(null)}
              onFocus={() => setActiveRoot(chapter.id)}
              onBlur={() => setActiveRoot(null)}
              onClick={() =>
                setActiveRoot((value) =>
                  value === chapter.id ? null : chapter.id,
                )
              }
            >
              <span aria-hidden="true" />
              <span className="sr-only">
                {content.rootValue}: {chapter.rootLabel}
              </span>
            </button>
            <span
              id={`tooltip-${chapter.id}`}
              role="tooltip"
              className={activeRoot === chapter.id ? "is-visible" : ""}
            >
              {chapter.rootLabel}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const content = copy.about;
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (
      reducedMotion ||
      window.matchMedia("(max-width: 767px)").matches ||
      !sectionRef.current
    )
      return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import("@/lib/animation").then(({ registerGsap }) => {
      if (cancelled || !sectionRef.current) return;
      const { gsap, ScrollTrigger } = registerGsap();
      const scope = gsap.context(() => {
        const roots = gsap.utils.toArray<SVGPathElement>(".tree-roots path");
        const branches = gsap.utils.toArray<SVGPathElement>(
          ".tree-branches path",
        );
        gsap.set([...roots, ...branches], { drawSVG: "0%" });

        gsap.to(roots, {
          drawSVG: "100%",
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            end: "bottom 72%",
            scrub: 0.5,
          },
        });
        gsap.to(branches, {
          drawSVG: "100%",
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 48%",
            end: "70% 65%",
            scrub: 0.5,
          },
        });
        gsap.fromTo(
          ".tree-crown circle",
          { scale: 0.64, transformOrigin: "center" },
          {
            scale: 1,
            stagger: 0.05,
            ease: "power1.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 44%",
              end: "75% 60%",
              scrub: 0.6,
            },
          },
        );

        gsap.utils.toArray<HTMLElement>(".about-chapter").forEach((chapter) => {
          gsap.from(chapter, {
            opacity: 0.25,
            y: 64,
            scrollTrigger: {
              trigger: chapter,
              start: "top 86%",
              end: "top 54%",
              scrub: 0.5,
            },
          });
        });

        ScrollTrigger.matchMedia({
          "(min-width: 900px)": () => {
            ScrollTrigger.create({
              trigger: ".about-layout",
              start: "top 12%",
              end: "bottom 88%",
              pin: ".about-tree-column",
              pinSpacing: false,
            });
          },
        });
      }, sectionRef);
      dispose = () => scope.revert();
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [reducedMotion]);

  return (
    <section
      id="about"
      className="about-section"
      ref={sectionRef}
      aria-labelledby="about-title"
    >
      <div className="section-shell">
        <SectionHeading
          id="about-title"
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
        />
        <div className="about-layout">
          <div className="about-tree-column">
            <p className="tree-label">{content.treeLabel}</p>
            <TreeIllustration />
          </div>
          <div className="about-chapters">
            {aboutChapters.map((chapter, index) => (
              <article className="about-chapter" key={chapter.id}>
                <span className="chapter-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="chapter-label">{chapter.label}</p>
                  <h3>{chapter.title}</h3>
                  {chapter.period ? (
                    <p className="chapter-period">{chapter.period}</p>
                  ) : null}
                  <p>{chapter.body}</p>
                  {chapter.details ? (
                    <ul className="chapter-details">
                      {chapter.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
