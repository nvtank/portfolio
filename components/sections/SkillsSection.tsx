"use client";

import { useLayoutEffect, useRef } from "react";
import { copy } from "@/content/i18n";
import { skillStations } from "@/content/site";
import type { SkillStation } from "@/content/types";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

function StationIllustration({ type }: { type: SkillStation["illustration"] }) {
  if (type === "cloud") {
    return (
      <svg viewBox="0 0 320 210" aria-hidden="true">
        <path
          d="M59 153c-22 0-38-14-38-35 0-19 14-33 32-35 8-37 40-61 79-57 31 3 55 23 64 49 34-4 62 17 62 47 0 29-23 51-55 51H59Z"
          fill="#d8f3dc"
        />
        <path
          d="M89 116h145M111 91h101M119 139h84"
          stroke="#2d6a4f"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="4 12"
        />
        <g fill="#f2b84b">
          <circle cx="90" cy="116" r="8" />
          <circle cx="161" cy="91" r="8" />
          <circle cx="233" cy="116" r="8" />
          <circle cx="161" cy="139" r="8" />
        </g>
      </svg>
    );
  }
  if (type === "pipeline") {
    return (
      <svg viewBox="0 0 320 210" aria-hidden="true">
        <path
          d="M41 104h55c19 0 18-45 40-45s23 88 47 88 23-43 46-43h49"
          fill="none"
          stroke="#95d5b2"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M41 104h55c19 0 18-45 40-45s23 88 47 88 23-43 46-43h49"
          fill="none"
          stroke="#2d6a4f"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="8 11"
        />
        <g fill="#f2b84b" stroke="#fff8e7" strokeWidth="4">
          <circle cx="41" cy="104" r="13" />
          <circle cx="136" cy="59" r="13" />
          <circle cx="183" cy="147" r="13" />
          <circle cx="278" cy="104" r="13" />
        </g>
      </svg>
    );
  }
  if (type === "canopy") {
    return (
      <svg viewBox="0 0 320 210" aria-hidden="true">
        <g fill="#40916c">
          <circle cx="93" cy="75" r="45" />
          <circle cx="156" cy="54" r="54" />
          <circle cx="221" cy="82" r="47" />
          <circle cx="160" cy="112" r="60" />
        </g>
        <path
          d="M159 182V97m0 27-45-35m45 20 52-39"
          stroke="#5f3d2b"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <g fill="#ffd980">
          <rect x="82" y="64" width="22" height="22" rx="5" />
          <rect x="145" y="40" width="22" height="22" rx="5" />
          <rect x="210" y="70" width="22" height="22" rx="5" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" aria-hidden="true">
      <path
        d="M22 64c47 0 45 86 91 86s42-90 90-90 46 78 95 78"
        fill="none"
        stroke="#67d6d0"
        strokeWidth="28"
        strokeLinecap="round"
        opacity=".6"
      />
      <path
        d="M22 64c47 0 45 86 91 86s42-90 90-90 46 78 95 78"
        fill="none"
        stroke="#fff8e7"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="5 12"
      />
      <g fill="#f2b84b">
        <path d="m74 118 16-39 16 39Z" />
        <path d="m164 112 19-48 20 48Z" />
        <path d="m246 121 15-37 15 37Z" />
      </g>
    </svg>
  );
}

function LandscapeLayers() {
  return (
    <div className="skills-landscape" aria-hidden="true">
      <svg
        className="landscape-layer landscape-mountains"
        viewBox="0 0 1600 300"
        preserveAspectRatio="none"
      >
        <path
          d="M0 300V211L228 72l188 154L641 34l259 193 198-130 230 140 272-148v211Z"
          fill="#102f25"
        />
      </svg>
      <svg
        className="landscape-layer landscape-trees"
        viewBox="0 0 1600 220"
        preserveAspectRatio="none"
      >
        <g fill="#194837">
          {Array.from({ length: 18 }, (_, index) => (
            <path key={index} d={`M${index * 94 - 30} 220l55-146 55 146Z`} />
          ))}
        </g>
      </svg>
      <svg
        className="landscape-layer landscape-grass"
        viewBox="0 0 1600 110"
        preserveAspectRatio="none"
      >
        <path
          d="M0 110V70c194-50 325 15 492-17 196-38 305 14 492-6 247-26 368 14 616-25v88Z"
          fill="#0a271d"
        />
      </svg>
    </div>
  );
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const content = copy.skills;
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (
      reducedMotion ||
      window.matchMedia("(max-width: 767px)").matches ||
      !sectionRef.current ||
      !viewportRef.current ||
      !trackRef.current
    ) {
      return;
    }

    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import("@/lib/animation").then(({ registerGsap }) => {
      if (
        cancelled ||
        !sectionRef.current ||
        !viewportRef.current ||
        !trackRef.current
      )
        return;
      const { gsap, ScrollTrigger } = registerGsap();
      let refreshFrame = 0;
      const refresh = () => {
        window.cancelAnimationFrame(refreshFrame);
        refreshFrame = window.requestAnimationFrame(() =>
          ScrollTrigger.refresh(),
        );
      };
      const media = gsap.matchMedia();
      const scope = gsap.context(() => {
        media.add("(min-width: 768px)", () => {
          const track = trackRef.current;
          const viewport = viewportRef.current;
          if (!track || !viewport) return;
          const getDistance = () =>
            Math.max(
              0,
              track.scrollWidth - window.innerWidth + window.innerWidth * 0.1,
            );
          const horizontal = gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: viewport,
              start: "top top",
              end: () => `+=${getDistance() + window.innerHeight * 0.55}`,
              scrub: 0.65,
              pin: true,
              invalidateOnRefresh: true,
            },
          });

          gsap.set("#skills-motion-path", { drawSVG: "0%" });
          gsap.to("#skills-motion-path", {
            drawSVG: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: viewport,
              start: "top top",
              end: () => `+=${getDistance() + window.innerHeight * 0.55}`,
              scrub: 0.65,
            },
          });
          gsap.to("#pipeline-seed", {
            motionPath: {
              path: "#skills-motion-path",
              align: "#skills-motion-path",
              alignOrigin: [0.5, 0.5],
            },
            ease: "none",
            scrollTrigger: {
              trigger: viewport,
              start: "top top",
              end: () => `+=${getDistance() + window.innerHeight * 0.55}`,
              scrub: 0.65,
            },
          });
          gsap.to(".landscape-mountains", {
            xPercent: -7,
            ease: "none",
            scrollTrigger: { trigger: viewport, scrub: 1 },
          });
          gsap.to(".landscape-trees", {
            xPercent: -15,
            ease: "none",
            scrollTrigger: { trigger: viewport, scrub: 0.8 },
          });
          gsap.to(".landscape-grass", {
            xPercent: -24,
            ease: "none",
            scrollTrigger: { trigger: viewport, scrub: 0.55 },
          });

          return () => horizontal.kill();
        });

        window.addEventListener("resize", refresh);
      }, sectionRef);
      dispose = () => {
        window.cancelAnimationFrame(refreshFrame);
        window.removeEventListener("resize", refresh);
        media.revert();
        scope.revert();
      };
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [reducedMotion]);

  return (
    <section
      id="skills"
      className="skills-section"
      ref={sectionRef}
      aria-labelledby="skills-title"
    >
      <div className="skills-viewport" ref={viewportRef}>
        <div className="skills-header section-shell">
          <SectionHeading
            id="skills-title"
            eyebrow={content.eyebrow}
            title={content.title}
            intro={content.intro}
            light
          />
        </div>
        <div className="skills-track" ref={trackRef}>
          <svg
            className="skills-pipeline"
            viewBox="0 0 2200 240"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              id="skills-motion-path"
              d="M50 150C280 25 420 215 620 116S970 30 1120 145s345 67 475-32 319-101 555 21"
              fill="none"
              stroke="#95d5b2"
              strokeWidth="3"
              strokeDasharray="6 11"
            />
            <circle
              id="pipeline-seed"
              cx="0"
              cy="0"
              r="11"
              fill="#f2b84b"
              stroke="#fff8e7"
              strokeWidth="4"
            />
          </svg>
          {skillStations.map((station, index) => (
            <article
              className="skill-station"
              key={station.id}
              data-reveal="scale"
              data-reveal-order={index % 6}
            >
              <div className="station-number">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="station-illustration">
                <StationIllustration type={station.illustration} />
              </div>
              <p className="station-metaphor">{station.metaphor}</p>
              <h3>{station.title}</h3>
              <ul>
                {station.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <LandscapeLayers />
      </div>
    </section>
  );
}
