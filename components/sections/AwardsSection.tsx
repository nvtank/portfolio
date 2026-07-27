"use client";

import { useLayoutEffect, useRef } from "react";
import { copy } from "@/content/i18n";
import { awards } from "@/content/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

function Owl({ ariaLabel }: { ariaLabel: string }) {
  return (
    <svg
      className="award-owl"
      viewBox="0 0 150 170"
      role="img"
      aria-label={ariaLabel}
    >
      <path d="M28 55 18 17l37 24M122 55l10-38-37 24" fill="#f2b84b" />
      <path
        d="M24 87c0-40 23-66 51-66s51 26 51 66c0 42-20 70-51 70S24 129 24 87Z"
        fill="#fff8e7"
        stroke="#12372a"
        strokeWidth="5"
      />
      <path d="M75 78 61 98h28Z" fill="#ec8f5e" />
      <circle cx="52" cy="70" r="21" fill="#2d6a4f" />
      <circle cx="98" cy="70" r="21" fill="#2d6a4f" />
      <circle cx="52" cy="70" r="7" fill="#ffd980" />
      <circle cx="98" cy="70" r="7" fill="#ffd980" />
      <path
        d="M48 123c18 10 36 10 54 0"
        fill="none"
        stroke="#95d5b2"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AwardsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const content = copy.awards;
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
      const { gsap } = registerGsap();
      const scope = gsap.context(() => {
        gsap.set(".award-path-line", { drawSVG: "0%" });
        gsap.to(".award-path-line", {
          drawSVG: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".awards-path",
            start: "top 78%",
            end: "bottom 58%",
            scrub: 0.65,
          },
        });
        gsap.from(".award-marker", {
          scale: 0.6,
          opacity: 0,
          stagger: 0.1,
          duration: 0.55,
          ease: "back.out(1.8)",
          scrollTrigger: { trigger: ".awards-path", start: "top 68%" },
        });
        gsap.fromTo(
          ".award-owl",
          { y: 14, rotate: -3 },
          {
            y: -8,
            rotate: 3,
            repeat: -1,
            yoyo: true,
            duration: 2.3,
            ease: "sine.inOut",
            scrollTrigger: {
              trigger: ".award-highlight",
              start: "top bottom",
              end: "bottom top",
              toggleActions: "play pause resume pause",
            },
          },
        );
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
      id="awards"
      className="awards-section"
      ref={sectionRef}
      aria-labelledby="awards-title"
    >
      <div className="section-shell">
        <SectionHeading
          id="awards-title"
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
          light
          float
        />
        <div className="awards-path">
          <svg
            viewBox="0 0 1200 430"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="award-path-shadow"
              d="M40 277C170 81 319 367 472 190S755 80 846 241s183 121 314-79"
              fill="none"
              stroke="#061b14"
              strokeWidth="28"
              strokeLinecap="round"
              opacity=".5"
            />
            <path
              className="award-path-line"
              d="M40 277C170 81 319 367 472 190S755 80 846 241s183 121 314-79"
              fill="none"
              stroke="#f2b84b"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="8 13"
            />
          </svg>
          <ol className="award-list">
            {awards.map((award, index) => (
              <li
                key={award.id}
                className={`award-marker award-marker--${index + 1}${award.highlight ? " award-highlight" : ""}`}
                style={
                  {
                    "--path-position": `${award.pathPosition}%`,
                  } as React.CSSProperties
                }
              >
                <span className="award-dot" />
                <article>
                  <time>{award.year}</time>
                  <h3>{award.title}</h3>
                  <p>{award.level}</p>
                </article>
                {award.highlight ? <Owl ariaLabel={content.owlAria} /> : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
