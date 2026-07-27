"use client";

import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { copy } from "@/content/i18n";
import { moreRepositories, profile, projects } from "@/content/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ArrowUpRightIcon, GithubIcon } from "@/components/ui/Icons";
import { BranchOrnament } from "@/components/ui/BranchOrnament";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROJECT_ACCENTS = [
  "var(--gold)",
  "var(--sky)",
  "var(--sunset)",
  "var(--forest-300)",
  "var(--gold-light)",
];

type AccentStyle = CSSProperties & { "--accent": string };

function Butterfly({ ariaLabel }: { ariaLabel: string }) {
  return (
    <svg
      className="projects-butterfly"
      viewBox="0 0 90 72"
      aria-label={ariaLabel}
      role="img"
    >
      <g className="butterfly-wings">
        <path d="M42 37C12 35 4 14 12 7c10-8 28 7 33 25Z" fill="#f2b84b" />
        <path d="M48 37C78 35 86 14 78 7 68-1 50 14 45 32Z" fill="#ffd980" />
        <path d="M42 39C19 42 17 63 29 66c10 2 16-12 17-24Z" fill="#ec8f5e" />
        <path d="M48 39c23 3 25 24 13 27-10 2-16-12-17-24Z" fill="#f2b84b" />
      </g>
      <path
        d="M45 29v26"
        stroke="#12372a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M44 29c-7-9-8-15-6-20M46 29c7-9 8-15 6-20"
        fill="none"
        stroke="#12372a"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function formatRepoDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const content = copy.projects;
  const reducedMotion = useReducedMotion();
  const [featured, ...rest] = projects;

  const repoDates = useMemo(
    () =>
      Object.fromEntries(
        moreRepositories.map((repo) => [
          repo.href,
          formatRepoDate(repo.updatedAt),
        ]),
      ),
    [],
  );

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
        gsap.from(".project-feature", {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".project-feature", start: "top 82%" },
        });
        gsap.from(".project-card", {
          y: 70,
          opacity: 0,
          rotate: 1.2,
          stagger: 0.09,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".projects-grid", start: "top 82%" },
        });
        gsap.from(".repo-strip li", {
          y: 24,
          opacity: 0,
          stagger: 0.05,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: ".repo-strip", start: "top 88%" },
        });
        gsap.to(".projects-butterfly", {
          x: "min(62vw, 760px)",
          y: -80,
          rotate: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 35%",
            scrub: 0.7,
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
      id="projects"
      className="projects-section"
      ref={sectionRef}
      aria-labelledby="projects-title"
    >
      <div className="section-shell">
        <div className="projects-heading-row">
          <SectionHeading
            id="projects-title"
            eyebrow={content.eyebrow}
            title={content.title}
            intro={content.intro}
            float
          />
          <Butterfly ariaLabel={content.butterflyAria} />
        </div>

        {/* The lead project gets a full case-study treatment instead of a hover tile. */}
        <article
          className="project-feature"
          style={{ "--accent": PROJECT_ACCENTS[0] } as AccentStyle}
        >
          <div
            className={`project-feature-media leaf-mask-${featured.leafVariant}`}
          >
            <BranchOrnament variant={featured.leafVariant} withBird />
            <span className="project-feature-index">01</span>
          </div>
          <div className="project-feature-body">
            <span className="project-feature-eyebrow">
              <span className="project-featured">{content.featured}</span>
              {featured.period ? featured.period : content.caseStudy}
            </span>
            <h3>{featured.title}</h3>
            <p className="project-description">{featured.description}</p>
            <span className="project-tags">
              {featured.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </span>
            <span
              className="project-links project-feature-links"
              aria-label={content.linksAria}
            >
              {featured.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.kind === "repository" ? <GithubIcon /> : null}
                  <span>
                    {link.kind === "repository"
                      ? content.repository
                      : content.demo}
                  </span>
                  <ArrowUpRightIcon />
                </a>
              ))}
            </span>
          </div>
        </article>

        <div className="projects-grid">
          {rest.map((project, restIndex) => {
            const index = restIndex + 1;
            const expanded = activeSlug === project.slug;
            return (
              <article
                key={project.slug}
                className={`project-card leaf-mask-${project.leafVariant}${expanded ? " is-expanded" : ""}`}
                style={
                  {
                    "--accent": PROJECT_ACCENTS[index % PROJECT_ACCENTS.length],
                  } as AccentStyle
                }
              >
                <BranchOrnament variant={project.leafVariant} />
                <span className="project-shade" />
                <span className="project-topline">
                  <span className="project-topline-start">
                    <span className="project-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span>
                    {project.period ? project.period : content.caseStudy}
                  </span>
                </span>
                <span className="project-summary">
                  <strong>{project.title}</strong>
                  <span className="project-tags-preview">
                    {project.tags.slice(0, 2).join(" · ")}
                  </span>
                </span>
                <span className="project-overlay">
                  <span className="project-overlay-copy">
                    <span className="project-description">
                      {project.description}
                    </span>
                    <span className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </span>
                  </span>
                  <span
                    className="project-links"
                    aria-label={content.linksAria}
                  >
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.kind === "repository" ? <GithubIcon /> : null}
                        <span>
                          {link.kind === "repository"
                            ? content.repository
                            : content.demo}
                        </span>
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
                  onClick={() =>
                    setActiveSlug((value) =>
                      value === project.slug ? null : project.slug,
                    )
                  }
                >
                  <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                </button>
              </article>
            );
          })}
        </div>

        <div className="projects-more">
          <div className="projects-more-head">
            <div>
              <p className="eyebrow">{content.moreEyebrow}</p>
              <h3>{content.moreTitle}</h3>
              <p className="section-intro">{content.moreIntro}</p>
            </div>
            <a
              className="button button--outline"
              href={`${profile.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
            >
              {content.viewAllRepos} <ArrowUpRightIcon />
            </a>
          </div>
          <ul className="repo-strip">
            {moreRepositories.map((repo, index) => (
              <li
                key={repo.href}
                style={
                  {
                    "--accent": PROJECT_ACCENTS[index % PROJECT_ACCENTS.length],
                  } as AccentStyle
                }
              >
                <a href={repo.href} target="_blank" rel="noreferrer">
                  <span className="repo-strip-name">
                    {repo.label}
                    <ArrowUpRightIcon />
                  </span>
                  <span className="repo-strip-meta">
                    <span className="repo-lang-dot" aria-hidden="true" />
                    {repo.language}
                    <span>
                      {content.updatedLabel} {repoDates[repo.href]}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
