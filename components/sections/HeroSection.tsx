"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { copy } from "@/content/i18n";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ArrowDownIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { StaticGarden } from "@/components/three/StaticGarden";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <div className="hero-canvas-placeholder" aria-hidden="true" />,
});

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

const HERO_STACK = ["AWS", "Kubernetes", "Next.js", "TypeScript", "AI/ML"];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const content = copy[language].hero;
  const reducedMotion = useReducedMotion();
  const [supportsScene, setSupportsScene] = useState(false);
  const [sceneActive, setSceneActive] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const memory = (navigator as NavigatorWithMemory).deviceMemory ?? 8;
    const threads = navigator.hardwareConcurrency ?? 8;
    const canvas = document.createElement("canvas");
    const hasWebgl = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    const allowed = !reducedMotion && window.innerWidth >= 768 && memory >= 4 && threads >= 4 && hasWebgl;
    setSupportsScene(allowed);
    if (!allowed) {
      const timer = window.setTimeout(() => setReady(true), 160);
      return () => window.clearTimeout(timer);
    }
  }, [reducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setSceneActive(entry.isIntersecting), { threshold: 0.02 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!supportsScene || !sectionRef.current) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import("@/lib/animation").then(({ registerGsap }) => {
      if (cancelled || !sectionRef.current) return;
      const { ScrollTrigger } = registerGsap();
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => setScrollProgress(self.progress),
      });
      dispose = () => trigger.kill();
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [supportsScene]);

  useLayoutEffect(() => {
    if (!ready || reducedMotion || !supportsScene || !copyRef.current) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import("@/lib/animation").then(({ registerGsap }) => {
      if (cancelled || !copyRef.current) return;
      const { gsap, SplitText } = registerGsap();
      const scope = gsap.context(() => {
        const elements = copyRef.current?.querySelectorAll<HTMLElement>("[data-split]");
        elements?.forEach((element, index) => {
          SplitText.create(element, {
            type: "words,chars",
            autoSplit: true,
            aria: "none",
            onSplit(self) {
              return gsap.from(self.chars, {
                opacity: 0,
                yPercent: 110,
                rotate: 3,
                stagger: 0.018,
                duration: 0.72,
                delay: index * 0.08,
                ease: "power3.out",
              });
            },
          });
        });
        gsap.from("[data-hero-reveal]", {
          opacity: 0,
          y: 18,
          stagger: 0.1,
          duration: 0.8,
          delay: 0.32,
          ease: "power2.out",
        });
      }, copyRef);
      dispose = () => scope.revert();
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [language, ready, reducedMotion, supportsScene]);

  const handleReady = useCallback(() => setReady(true), []);

  return (
    <section id="hero" className="hero-section" ref={sectionRef} aria-labelledby="hero-title">
      <LoadingOverlay ready={ready} />
      <div className="hero-visual">
        {supportsScene ? (
          <HeroScene active={sceneActive} scrollProgress={scrollProgress} onReady={handleReady} />
        ) : (
          <StaticGarden />
        )}
      </div>
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-aurora" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-copy" ref={copyRef}>
        <span className="hero-badge" data-hero-reveal>
          <span className="hero-badge-dot" aria-hidden="true" />
          {content.available}
        </span>
        <div className="hero-identity" data-hero-reveal>
          <span className="hero-portrait-ring">
            <Image
              src="/portrait.jpg"
              width={160}
              height={160}
              sizes="(max-width: 767px) 104px, 136px"
              priority
              alt={content.portraitAlt}
            />
          </span>
          <span>
            <strong>Nguyen Van Tuan Anh</strong>
            <small>{content.role}</small>
          </span>
        </div>
        <h1 id="hero-title" key={language}>
          <span className="sr-only">{content.title}</span>
          <span data-split aria-hidden="true">{content.lineOne}</span>
          <em data-split aria-hidden="true">{content.lineTwo}</em>
        </h1>
        <p className="hero-lead" data-hero-reveal>{content.lead}</p>
        <div className="hero-actions" data-hero-reveal>
          <Link className="button button--sunrise" href="#projects">
            {content.projects} <ArrowUpRightIcon />
          </Link>
          <Link className="button button--ghost-light" href="#contact">
            {content.contact}
          </Link>
        </div>
        <ul className="hero-stack" data-hero-reveal aria-label={content.stackLabel}>
          {HERO_STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <SocialLinks
          className="hero-social-links"
          ariaLabel={copy[language].contact.channelsAria}
        />
      </div>
      <Link className="scroll-cue" href="#about">
        <span>{content.discover}</span>
        <ArrowDownIcon />
      </Link>
    </section>
  );
}
