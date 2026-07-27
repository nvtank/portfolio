"use client";

import { useLayoutEffect, useRef } from "react";
import { copy } from "@/content/i18n";
import { principles } from "@/content/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { SplitText } from "@/components/reactbits/SplitText";
import { ScrollReveal } from "@/components/reactbits/ScrollReveal";
import { GradualBlur } from "@/components/reactbits/GradualBlur";

/**
 * A quiet beat between the biography and the skills ride: the working principles,
 * read one word at a time as the section scrolls past.
 */
export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const content = copy.manifesto;
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    void import("@/lib/animation").then(({ registerGsap }) => {
      if (cancelled || !sectionRef.current) return;
      const { gsap } = registerGsap();
      const scope = gsap.context(() => {
        gsap.from(".principle-card", {
          y: 48,
          opacity: 0,
          stagger: 0.08,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: ".principle-grid", start: "top 84%" },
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
      id="manifesto"
      className="manifesto-section"
      ref={sectionRef}
      aria-labelledby="manifesto-title"
    >
      <div className="manifesto-canopy" aria-hidden="true">
        <svg viewBox="0 0 1600 220" preserveAspectRatio="none">
          <path
            d="M0 0h1600v96c-214 62-373-24-586 18-197 39-321-30-508 8C304 158 168 96 0 132Z"
            fill="#fff8e7"
          />
        </svg>
      </div>

      <div className="section-shell manifesto-shell">
        <header className="section-heading section-heading--light manifesto-heading">
          <p className="eyebrow">
            <span aria-hidden="true">✦</span> {content.eyebrow}
          </p>
          <SplitText
            id="manifesto-title"
            tag="h2"
            text={content.title}
            className="manifesto-title"
            splitType="chars"
            delay={24}
            duration={0.85}
            from={{ opacity: 0, y: 42, rotate: 3 }}
            to={{ opacity: 1, y: 0, rotate: 0 }}
            threshold={0.12}
            textAlign="left"
          />
          <SplitText
            tag="p"
            text={content.intro}
            className="section-intro section-intro-split"
            splitType="words"
            delay={12}
            duration={0.62}
            from={{ opacity: 0, y: 16 }}
            to={{ opacity: 1, y: 0 }}
            textAlign="left"
          />
        </header>

        <ScrollReveal
          containerClassName="manifesto-quote"
          baseOpacity={0.08}
          baseRotation={2}
          blurStrength={5}
        >
          {content.quote}
        </ScrollReveal>

        <ol className="principle-grid">
          {principles.map((principle) => (
            <li className="principle-card" key={principle.id}>
              <span className="principle-index">{principle.index}</span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <GradualBlur
        position="bottom"
        height="5rem"
        strength={1.6}
        divCount={5}
        curve="bezier"
        opacity={0.85}
      />
    </section>
  );
}
