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

function ProjectContourMap() {
  return (
    <svg
      className="project-feature-contours"
      viewBox="0 0 760 620"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none">
        <path d="M64 380C104 184 290 61 481 104c159 36 258 182 223 329-34 142-191 216-354 166C194 551 31 540 64 380Z" />
        <path d="M123 373C152 230 294 132 441 156c126 20 219 126 205 247-17 145-160 193-290 153-127-39-260-53-233-183Z" />
        <path d="M184 367c21-98 119-164 222-154 99 10 174 88 177 179 3 106-96 155-194 130-103-26-227-49-205-155Z" />
      </g>
      <path
        className="project-feature-route"
        d="M76 478 184 367 294 417 406 296 514 350 652 238"
        fill="none"
      />
      <g className="project-feature-nodes">
        <circle cx="76" cy="478" r="4" />
        <circle cx="184" cy="367" r="6" />
        <circle cx="294" cy="417" r="4" />
        <circle cx="406" cy="296" r="7" />
        <circle cx="514" cy="350" r="4" />
        <circle cx="652" cy="238" r="6" />
      </g>
    </svg>
  );
}

function ProjectAtlasRoute() {
  return (
    <svg
      className="projects-atlas-route"
      viewBox="0 0 1200 1620"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="projects-atlas-route-glow"
        d="M112 104C398 52 305 316 582 345s501-70 500 223C1081 801 781 744 642 887c-154 157-488 91-468 332 17 209 307 113 438 283"
      />
      <path
        className="projects-atlas-route-line"
        d="M112 104C398 52 305 316 582 345s501-70 500 223C1081 801 781 744 642 887c-154 157-488 91-468 332 17 209 307 113 438 283"
      />
      <g className="projects-atlas-route-nodes">
        <circle cx="112" cy="104" r="8" />
        <circle cx="582" cy="345" r="11" />
        <circle cx="1082" cy="568" r="8" />
        <circle cx="642" cy="887" r="11" />
        <circle cx="174" cy="1219" r="8" />
        <circle cx="612" cy="1502" r="11" />
      </g>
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
          data-reveal="scale"
        >
          <div
            className={`project-feature-media leaf-mask-${featured.leafVariant}`}
          >
            <ProjectContourMap />
            <BranchOrnament variant={featured.leafVariant} withBird />
            <span className="project-feature-index">
              <span>Case</span>
              <strong>01</strong>
              <span>of {String(projects.length).padStart(2, "0")}</span>
            </span>
            <span className="project-feature-signal" aria-hidden="true">
              <i />
              System in focus
            </span>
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
            <div
              className="project-links project-feature-links"
              role="group"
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
            </div>
          </div>
        </article>

        <div className="projects-atlas">
          <div className="projects-atlas-head" data-reveal>
            <span>
              <i aria-hidden="true" />
              Project field atlas
            </span>
            <span>Cases 02—{String(projects.length).padStart(2, "0")}</span>
          </div>
          <ProjectAtlasRoute />

          <ol className="projects-grid">
            {rest.map((project, restIndex) => {
              const index = restIndex + 1;
              const displayIndex = String(index + 1).padStart(2, "0");
              const expanded = activeSlug === project.slug;
              const panelId = `project-details-${project.slug}`;

              return (
                <li className="project-slot" key={project.slug}>
                  <article
                    className={`project-card leaf-mask-${project.leafVariant}${expanded ? " is-expanded" : ""}`}
                    data-reveal
                    data-reveal-order={restIndex % 6}
                    style={
                      {
                        "--accent":
                          PROJECT_ACCENTS[index % PROJECT_ACCENTS.length],
                      } as AccentStyle
                    }
                  >
                    <BranchOrnament variant={project.leafVariant} />
                    <span className="project-shade" aria-hidden="true" />
                    <span className="project-contour" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="project-card-watermark" aria-hidden="true">
                      {displayIndex}
                    </span>

                    <span className="project-topline">
                      <span className="project-topline-start">
                        <span className="project-index">{displayIndex}</span>
                        <span>Field note</span>
                      </span>
                      <span>
                        {project.period ? project.period : content.caseStudy}
                      </span>
                    </span>

                    <div className="project-summary">
                      <span className="project-summary-kicker">
                        Engineered system
                      </span>
                      <h3>{project.title}</h3>
                      <span className="project-tags-preview">
                        {project.tags.slice(0, 2).join(" · ")}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="project-card-toggle"
                      aria-label={`${expanded ? "Hide project details" : content.expand}: ${project.title}`}
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() =>
                        setActiveSlug((value) =>
                          value === project.slug ? null : project.slug,
                        )
                      }
                    >
                      <span className="project-toggle-glyph" aria-hidden="true">
                        <i />
                        <i />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      className="project-overlay"
                      hidden={!expanded}
                    >
                      <div className="project-overlay-copy">
                        <span
                          className="project-overlay-title"
                          aria-hidden="true"
                        >
                          {project.title}
                        </span>
                        <p className="project-description">
                          {project.description}
                        </p>
                        <span className="project-tags">
                          {project.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </span>
                      </div>
                      <div
                        className="project-links"
                        role="group"
                        aria-label={`${project.title}: ${content.linksAria}`}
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
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="projects-more">
          <div className="projects-more-head" data-reveal>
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
                data-reveal
                data-reveal-order={index % 6}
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
