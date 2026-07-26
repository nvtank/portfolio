"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { copy, translate } from "@/content/i18n";
import { projects } from "@/content/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ArrowUpRightIcon, GithubIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROJECT_ACCENTS = ["var(--gold)", "var(--sky)", "var(--sunset)", "var(--forest-300)", "var(--gold-light)"];

type AccentStyle = CSSProperties & { "--accent": string };

function Butterfly({ ariaLabel }: { ariaLabel: string }) {
  return (
    <svg className="projects-butterfly" viewBox="0 0 90 72" aria-label={ariaLabel} role="img">
      <g className="butterfly-wings">
        <path d="M42 37C12 35 4 14 12 7c10-8 28 7 33 25Z" fill="#f2b84b" />
        <path d="M48 37C78 35 86 14 78 7 68-1 50 14 45 32Z" fill="#ffd980" />
        <path d="M42 39C19 42 17 63 29 66c10 2 16-12 17-24Z" fill="#ec8f5e" />
        <path d="M48 39c23 3 25 24 13 27-10 2-16-12-17-24Z" fill="#f2b84b" />
      </g>
      <path d="M45 29v26" stroke="#12372a" strokeWidth="4" strokeLinecap="round" />
      <path d="M44 29c-7-9-8-15-6-20M46 29c7-9 8-15 6-20" fill="none" stroke="#12372a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const { language } = useLanguage();
  const content = copy[language].projects;
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || window.matchMedia("(max-width: 767px)").matches || !sectionRef.current) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import("@/lib/animation").then(({ registerGsap }) => {
      if (cancelled || !sectionRef.current) return;
      const { gsap } = registerGsap();
      const scope = gsap.context(() => {
        gsap.from(".project-card", {
          y: 70,
          opacity: 0,
          rotate: 1.2,
          stagger: 0.09,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".projects-grid", start: "top 82%" },
        });
        gsap.to(".projects-butterfly", {
          x: "min(62vw, 760px)",
          y: -80,
          rotate: 12,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", end: "bottom 35%", scrub: 0.7 },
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
    <section id="projects" className="projects-section section-shell" ref={sectionRef} aria-labelledby="projects-title">
      <div className="projects-heading-row">
        <SectionHeading
          id="projects-title"
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
        />
        <Butterfly ariaLabel={content.butterflyAria} />
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => {
          const expanded = activeSlug === project.slug;
          return (
            <article
              key={project.slug}
              className={`project-card project-card--${project.size} leaf-mask-${project.leafVariant}${expanded ? " is-expanded" : ""}`}
              style={{ "--accent": PROJECT_ACCENTS[index % PROJECT_ACCENTS.length] } as AccentStyle}
            >
              <Image
                src={project.thumbnail}
                alt={`${content.imageAlt} ${project.title}`}
                fill
                sizes={project.size === "large" ? "(min-width: 900px) 64vw, 100vw" : "(min-width: 900px) 32vw, 100vw"}
                priority={index === 0}
              />
              <span className="project-shade" />
              <span className="project-topline">
                <span className="project-topline-start">
                  <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                  {index === 0 ? <span className="project-featured">{content.featured}</span> : null}
                </span>
                <span>{project.period ? translate(project.period, language) : content.caseStudy}</span>
              </span>
              <span className="project-summary">
                <strong>{project.title}</strong>
                <span className="project-tags-preview">{project.tags.slice(0, 2).join(" · ")}</span>
              </span>
              <span className="project-overlay">
                <span className="project-overlay-copy">
                  <span className="project-description">{translate(project.description, language)}</span>
                  <span className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                </span>
                <span className="project-links" aria-label={content.linksAria}>
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.kind === "repository" ? <GithubIcon /> : null}
                      <span>{link.kind === "repository" ? content.repository : content.demo}</span>
                      <ArrowUpRightIcon />
                    </a>
                  ))}
                </span>
              </span>
              <button
                type="button"
                className="project-card-toggle"
                aria-label={`${content.expand}: ${project.title}`}
                aria-expanded={expanded}
                onClick={() => setActiveSlug((value) => (value === project.slug ? null : project.slug))}
              >
                <span aria-hidden="true">{expanded ? "−" : "+"}</span>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
