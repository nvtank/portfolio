"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useEcosystem } from "@/components/providers/EcosystemProvider";
import { copy } from "@/content/i18n";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  AwsIcon,
  CloudIcon,
  CodeIcon,
  CubeIcon,
  InfinityIcon,
  KubernetesIcon,
  ShieldIcon,
  TrendIcon,
} from "@/components/ui/Icons";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { PeachBranch } from "@/components/ui/PeachBranch";
import { StaticGarden } from "@/components/three/StaticGarden";
import { GradualBlur } from "@/components/reactbits/GradualBlur";
import { SplitText } from "@/components/reactbits/SplitText";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <div className="hero-canvas-placeholder" aria-hidden="true" />,
});

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

const STAT_ICONS = [
  <CloudIcon key="c" />,
  <CubeIcon key="b" />,
  <ShieldIcon key="s" />,
  <TrendIcon key="t" />,
];

/**
 * Tech nodes orbiting the canopy. `x`/`y` place them over the canvas; `pull` is where each one
 * is dragged as the hero scrolls out, so they collapse back into the tree before the handoff.
 */
const ORBIT_NODES: Array<{
  id: string;
  icon: ReactNode;
  x: number;
  y: number;
  size: number;
  pullX: number;
  pullY: number;
  delay: number;
}> = [
  {
    id: "aws",
    icon: <AwsIcon />,
    x: 46,
    y: 12,
    size: 4.6,
    pullX: 2,
    pullY: 22,
    delay: 0,
  },
  {
    id: "k8s",
    icon: <KubernetesIcon />,
    x: 18,
    y: 27,
    size: 3.8,
    pullX: 20,
    pullY: 16,
    delay: 1.4,
  },
  {
    id: "cloud",
    icon: <CloudIcon />,
    x: 62,
    y: 30,
    size: 4.1,
    pullX: -22,
    pullY: 14,
    delay: 2.6,
  },
  {
    id: "code",
    icon: <CodeIcon />,
    x: 6,
    y: 50,
    size: 3.5,
    pullX: 26,
    pullY: 4,
    delay: 3.8,
  },
  {
    id: "infinity",
    icon: <InfinityIcon />,
    x: 40,
    y: 64,
    size: 3.7,
    pullX: -22,
    pullY: -6,
    delay: 5.1,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const content = copy.hero;
  const reducedMotion = useReducedMotion();
  const { heroProgress } = useEcosystem();
  const [supportsScene, setSupportsScene] = useState(false);
  const [sceneActive, setSceneActive] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const memory = (navigator as NavigatorWithMemory).deviceMemory ?? 8;
    const threads = navigator.hardwareConcurrency ?? 8;
    const canvas = document.createElement("canvas");
    const hasWebgl = Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl"),
    );
    const allowed =
      !reducedMotion &&
      window.innerWidth >= 768 &&
      memory >= 4 &&
      threads >= 4 &&
      hasWebgl;
    setSupportsScene(allowed);
    if (!allowed) {
      const timer = window.setTimeout(() => setReady(true), 160);
      return () => window.clearTimeout(timer);
    }
  }, [reducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSceneActive(entry.isIntersecting),
      { threshold: 0.02 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!ready || reducedMotion || !supportsScene || !copyRef.current) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import("@/lib/animation").then(({ registerGsap }) => {
      if (cancelled || !copyRef.current) return;
      const { gsap } = registerGsap();
      const scope = gsap.context(() => {
        // The first heading line is handled by the SplitText component below.
        gsap.from("[data-hero-line]", {
          opacity: 0,
          yPercent: 108,
          duration: 0.9,
          delay: 0.24,
          ease: "power3.out",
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
  }, [ready, reducedMotion, supportsScene]);

  const handleReady = useCallback(() => setReady(true), []);

  return (
    <section
      id="hero"
      className="hero-section"
      ref={sectionRef}
      aria-labelledby="hero-title"
    >
      <LoadingOverlay ready={ready} />
      <div className="hero-visual">
        {supportsScene ? (
          <HeroScene
            active={sceneActive}
            scrollProgress={heroProgress}
            onReady={handleReady}
          />
        ) : (
          <StaticGarden />
        )}
      </div>
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-aurora" aria-hidden="true" />

      {supportsScene ? (
        <div className="hero-orbit" role="img" aria-label={content.orbitLabel}>
          <svg
            className="hero-orbit-rings"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <ellipse cx="50" cy="40" rx="42" ry="26" />
            <ellipse cx="50" cy="42" rx="32" ry="34" />
          </svg>
          {ORBIT_NODES.map((node) => (
            <span
              key={node.id}
              className="hero-orbit-node"
              aria-hidden="true"
              style={
                {
                  "--node-x": `${node.x}%`,
                  "--node-y": `${node.y}%`,
                  "--node-size": `${node.size}rem`,
                  "--node-pull-x": `${node.pullX}%`,
                  "--node-pull-y": `${node.pullY}%`,
                  "--node-delay": `-${node.delay}s`,
                } as CSSProperties
              }
            >
              {node.icon}
            </span>
          ))}
        </div>
      ) : null}

      <PeachBranch />

      <div className="hero-grain" aria-hidden="true" />

      <div className="hero-grid" ref={copyRef}>
        <div className="hero-copy">
          <div className="hero-identity" data-hero-reveal>
            <span className="hero-portrait-ring">
              <Image
                src="/portrait.jpg"
                width={200}
                height={200}
                sizes="(max-width: 767px) 84px, 108px"
                priority
                alt={content.portraitAlt}
              />
            </span>
            <span className="hero-identity-text">
              <strong>Nguyen Van Tuan Anh</strong>
              <small>{content.role}</small>
            </span>
          </div>

          <h1 id="hero-title">
            <span className="sr-only">{content.title}</span>
            {/* aria-hidden: the accessible copy of the title lives in the sr-only span. */}
            <span aria-hidden="true" className="hero-line-one-wrap">
              <SplitText
                text={content.lineOne}
                tag="span"
                className="hero-line-one"
                splitType="chars"
                delay={22}
                duration={0.78}
                ease="power3.out"
                from={{ opacity: 0, yPercent: 110, rotate: 3 }}
                to={{ opacity: 1, yPercent: 0, rotate: 0 }}
                threshold={0.05}
                rootMargin="0px"
                textAlign="left"
              />
            </span>
            {/* Not split: SplitText wraps chars in transformed boxes, which breaks the
                background-clip:text gradient on this line. It gets its own reveal instead. */}
            <em data-hero-line aria-hidden="true">
              {content.lineTwo}
            </em>
          </h1>

          <p className="hero-lead" data-hero-reveal>
            {content.lead}
          </p>
          <span className="hero-rule" data-hero-reveal aria-hidden="true" />

          <div className="hero-actions" data-hero-reveal>
            <Link className="button button--sunrise" href="#projects">
              {content.projects} <ArrowUpRightIcon />
            </Link>
            <Link className="button button--ghost-light" href="#contact">
              {content.contact} <ArrowUpRightIcon />
            </Link>
          </div>
        </div>

        <aside className="hero-stats" aria-label={content.statsLabel}>
          <ul>
            {content.stats.map((stat, index) => (
              <li key={stat.value} data-hero-reveal>
                <span className="hero-stat-icon" aria-hidden="true">
                  {STAT_ICONS[index]}
                </span>
                <span className="hero-stat-body">
                  <strong>{stat.value}</strong>
                  <small>{stat.label}</small>
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* Softens the seam where the hero canvas meets the about section. */}
      <GradualBlur
        position="bottom"
        height="7rem"
        strength={2}
        divCount={6}
        curve="bezier"
        exponential
        opacity={0.9}
        zIndex={2}
        className="hero-blur"
      />

      <Link className="scroll-cue" href="#about">
        <span>{content.discover}</span>
        <ArrowDownIcon />
      </Link>
    </section>
  );
}
