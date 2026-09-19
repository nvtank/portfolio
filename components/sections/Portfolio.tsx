"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { MotionCard } from "@/components/motion/MotionCard";
import { usePortfolioMotion } from "@/components/motion/usePortfolioMotion";
import { PerspectiveCorridor } from "./PerspectiveCorridor";
import { AwsAtlas } from "./AwsAtlas";
import { FieldNotes } from "./FieldNotes";
import { RepositoryReel } from "./RepositoryReel";
import { RepositoryIndex } from "./RepositoryIndex";
import { UniverseExplorer } from "./UniverseExplorer";
import { career } from "@/content/gallery";
import {
  aboutChapters,
  awards,
  focusTracks,
  principles,
  profile,
  projects,
} from "@/content/site";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`arrow ${className}`}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="M8 40 40 8M8 8h32v32" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}
function Star({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`star ${className}`}
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="m50 0 9 29L79 9 71 38 100 37 76 54 96 75 66 70 63 100 49 74 27 95 32 65 2 62 28 47 7 25 37 30Z" />
    </svg>
  );
}
function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-label">
      <span>({number})</span>
      <span>{children}</span>
      <span className="label-end">NVT®</span>
    </div>
  );
}

const projectNames = [
  "Real or AI?",
  "Self-healing\nsystems.",
  "Data into\ndecisions.",
  "Hello,\nDa Nang.",
  "One config.\nEverywhere.",
  "Meet\nKeyHub.",
];
const projectCategories = [
  "AI / COMPUTER VISION",
  "CLOUD / PLATFORM ENGINEERING",
  "DATA / ANALYTICS",
  "FULL-STACK / AI",
  "SYSTEMS / OPEN SOURCE",
  "FULL-STACK / COMMERCE",
];

function ProjectArt({ index }: { index: number }) {
  return (
    <div className={`project-art art-${index}`} aria-hidden="true">
      {index === 0 && (
        <>
          <div className="scan-image">
            <div className="scan-orb" />
            <div className="scan-line" />
            <span className="scan-corner tl" />
            <span className="scan-corner tr" />
            <span className="scan-corner bl" />
            <span className="scan-corner br" />
          </div>
          <span className="art-stamp">
            98.6% F1
            <br />
            AUTHENTIC / GENERATED
          </span>
          <span className="art-display">REAL?</span>
        </>
      )}
      {index === 1 && (
        <>
          <div className="node-system">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <span>↻</span>
          </div>
          <span className="art-stamp">DETECT → REMEDIATE → VERIFY</span>
          <span className="art-display">ALWAYS ON.</span>
        </>
      )}
      {index === 2 && (
        <>
          <div className="data-bars">
            {[35, 58, 44, 75, 62, 90, 72, 100].map((height, i) => (
              <i style={{ height: `${height}%` }} key={i} />
            ))}
          </div>
          <span className="art-display">
            36M<span>+</span>
          </span>
          <span className="art-stamp">ROWS. ONE CLEARER PICTURE.</span>
        </>
      )}
      {index === 3 && (
        <>
          <div className="map-grid">
            <span className="map-pin">↗</span>
            <i />
            <i />
          </div>
          <span className="art-display">
            ĐN<span>✳</span>
          </span>
          <span className="art-stamp">YOUR CITY. CONNECTED.</span>
        </>
      )}
      {index === 4 && (
        <>
          <span className="nix-symbol">❄</span>
          <div className="code-strip">&#123; reproducible = true; &#125;</div>
          <span className="art-stamp">NIXOS / DECLARATIVE BY DESIGN</span>
        </>
      )}
      {index === 5 && (
        <>
          <div className="key-visual">
            <span>k</span>
            <i>↗</i>
          </div>
          <span className="art-stamp">PRODUCT. PAYMENTS. PLAY.</span>
        </>
      )}
    </div>
  );
}

export function Portfolio() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  usePortfolioMotion(root);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <>
      <main id="main-content" ref={root}>
        <div className="scroll-progress" aria-hidden="true" />
        <section
          className="hero identity-hero"
          id="home"
          aria-labelledby="hero-heading"
        >
          <div className="hero-meta">
            <span>NVT / ENGINEERING PORTFOLIO</span>
            <span>CLOUD/DEVOPS ENGINEER @ XBRAIN</span>
            <span className="availability">
              <i /> OPEN TO COLLABORATION
            </span>
          </div>
          <h1
            className="hero-title magnetic-type"
            id="hero-heading"
            aria-label="Nguyen Van Tuan Anh — Cloud/DevOps Engineer"
          >
            <AnimatedText
              as="span"
              text="NGUYEN VAN"
              effect="rotation"
              className="hero-line-one"
            />
            <AnimatedText
              as="span"
              text="TUAN ANH."
              effect="rotation"
              className="hero-line-two"
            />
          </h1>
          <AnimatedText
            as="p"
            text="CLOUD / DEVOPS ENGINEER"
            effect="words"
            className="hero-role-display"
          />
          <span className="hero-tagline micro">
            FROM CODE TO CLOUD. AND EVERYTHING IN BETWEEN.
          </span>
          <Star className="hero-star" />
          <svg className="hero-orbit" viewBox="0 0 180 180" aria-hidden="true">
            <defs>
              <path id="hero-orbit-path" d="M90 16a74 74 0 1 1-.01 0" />
            </defs>
            <text>
              <textPath href="#hero-orbit-path" startOffset="0%">
                CURIOUS MIND · BUILDER AT HEART · CODE TO CLOUD ·{" "}
              </textPath>
            </text>
            <text x="90" y="106" textAnchor="middle" className="orbit-center">
              ↗
            </text>
          </svg>
          <div className="hero-bottom">
            <a className="scroll-cue" href="#about">
              <span>
                SCROLL TO
                <br />
                GET TO KNOW ME
              </span>
              <span className="down-arrow">↓</span>
            </a>
            <p>
              AWS platforms. Reliable delivery.
              <br />
              Systems built to stay in motion.
            </p>
            <a
              className="round-link"
              href="#projects"
              aria-label="Explore selected work"
            >
              <Arrow />
            </a>
          </div>
          <div className="hero-footnote">
            <span>DA NANG, VIET NAM ↗</span>
            <span>ENGINEERED WITH INTENTION.</span>
            <span>PORTFOLIO — 2026</span>
          </div>
        </section>
        <div className="ticker" aria-label="Build. Deploy. Scale. Repeat.">
          <div
            className="ticker-track velocity-ticker velocity-layer"
            aria-hidden="true"
          >
            {[0, 1, 2, 3].map((i) => (
              <span key={i}>
                BUILD <Star /> DEPLOY <Star /> SCALE <Star /> REPEAT <Star />
              </span>
            ))}
          </div>
        </div>
        <section
          className="about section-pad"
          id="about"
          aria-labelledby="about-title"
        >
          <SectionLabel number="01">THE PERSON BEHIND THE CODE</SectionLabel>
          <div className="about-layout">
            <div className="about-heading">
              <AnimatedText
                id="about-title"
                text={"Curious mind.\nBuilder\nat heart."}
                effect="lines"
              />
              <div className="about-caption">
                <span>
                  LESS FRICTION.
                  <br />
                  MORE POSSIBILITY.
                </span>
                <Star />
              </div>
            </div>
            <div className="about-right">
              <figure className="portrait-wrap image-mask image-zoom">
                <Image
                  src="/portrait.webp"
                  alt="Portrait of Nguyen Van Tuan Anh"
                  width={720}
                  height={900}
                  sizes="(max-width: 700px) 90vw, 36vw"
                />
                <figcaption>
                  <span>NGUYEN VAN TUAN ANH</span>
                  <span>↗ THAT’S ME</span>
                </figcaption>
              </figure>
              <AnimatedText
                as="p"
                className="about-intro"
                text="Cloud-native thinker. Full-stack builder. I connect the application, the infrastructure, and everything in between."
                effect="highlight"
              />
              <a className="text-link" href="#experience">
                MY JOURNEY <Arrow />
              </a>
            </div>
          </div>
        </section>
        <PerspectiveCorridor />
        <AwsAtlas />
        <section
          className="work section-pad"
          id="projects"
          aria-labelledby="work-title"
        >
          <SectionLabel number="04">IDEAS, MADE REAL</SectionLabel>
          <div className="work-heading">
            <AnimatedText
              id="work-title"
              text={"Selected\nwork."}
              effect="rotation"
            />
            <span className="work-count micro">(06)</span>
            <p>
              A few things I’ve built.
              <br />
              From the first commit
              <br />
              to the bigger picture.
            </p>
            <Arrow />
          </div>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <article className={`project project-${i}`} key={project.slug}>
                <MotionCard strength={20}>
                  <a
                    className="project-visual-link"
                    href={project.links[0].href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View source: ${project.title}`}
                  >
                    <ProjectArt index={i} />
                    <span className="project-open">
                      <Arrow />
                    </span>
                  </a>
                </MotionCard>
                <div className="project-caption">
                  <span className="micro">
                    0{i + 1} / {projectCategories[i]}
                  </span>
                  <span className="micro">{project.period}</span>
                </div>
                <AnimatedText
                  as="h3"
                  text={projectNames[i]}
                  effect={
                    (
                      [
                        "flip",
                        "perspective",
                        "blur",
                        "characters",
                        "explode",
                        "lines",
                      ] as const
                    )[i]
                  }
                />
                <details className="project-details">
                  <summary>
                    THE DETAILS <span>+</span>
                  </summary>
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                    <div className="project-tech">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    {project.links.map((link) => (
                      <a
                        className="text-link"
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.kind === "demo" ? "LIVE DEMO" : "VIEW SOURCE"}{" "}
                        <Arrow />
                      </a>
                    ))}
                  </div>
                </details>
              </article>
            ))}
          </div>
          <a className="text-link more-work-link" href="#repositories">
            EXPLORE MORE REPOSITORIES <Arrow />
          </a>
          <a
            href={profile.github}
            className="github-link"
            target="_blank"
            rel="noreferrer"
          >
            ALL REPOSITORIES ON GITHUB <Arrow />
          </a>
        </section>
        <section
          className="manifesto section-pad"
          id="manifesto"
          aria-labelledby="manifesto-title"
        >
          <SectionLabel number="05">THE WAY I WORK</SectionLabel>
          <AnimatedText
            id="manifesto-title"
            text={"Make it work.\nMake it last.\nMake it matter."}
            effect="words"
          />
          <AnimatedText
            as="p"
            text="BUILD WITH INTENTION."
            effect="wave"
            className="kinetic-line"
          />
          <Star className="manifesto-star" />
          <div className="principle-grid">
            {principles.map((principle) => (
              <details key={principle.id}>
                <summary>
                  <span className="micro">{principle.index} /</span>
                  <h3>{principle.title}</h3>
                  <span>+</span>
                </summary>
                <p>{principle.body}</p>
              </details>
            ))}
          </div>
        </section>
        <section
          className="focus section-pad"
          id="focus"
          aria-labelledby="focus-title"
        >
          <SectionLabel number="06">WHERE I CAN HELP</SectionLabel>
          <div className="focus-heading">
            <AnimatedText
              id="focus-title"
              text={"Big picture.\nEvery detail."}
              effect="weight"
            />
            <span data-decode="FROM ZERO TO PRODUCTION ↙">
              FROM ZERO TO PRODUCTION ↙
            </span>
          </div>
          <div id="pathways" className="focus-stack">
            {focusTracks.map((track, i) => (
              <article
                className={`focus-stack-card focus-stack-${i}`}
                style={{ "--stack-index": i } as React.CSSProperties}
                key={track.id}
              >
                <div className="stack-card-face">
                  <div className="stack-card-top micro">
                    <span>0{i + 1} / 04</span>
                    <span>FROM CODE TO CLOUD</span>
                    <span>↗</span>
                  </div>
                  <div className="stack-card-body">
                    <div>
                      <AnimatedText
                        as="h3"
                        text={track.label}
                        effect="spacing"
                      />
                      <p className="stack-card-title">{track.title}</p>
                    </div>
                    <span className="stack-symbol" aria-hidden="true">
                      {["☁", "↗", "↻", "{} "][i]}
                    </span>
                  </div>
                  <details className="focus-row">
                    <summary>
                      <span>EXPLORE THE APPROACH</span>
                      <span className="focus-plus">+</span>
                    </summary>
                    <div className="focus-content">
                      <p>{track.summary}</p>
                      <ul>
                        {track.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </details>
                  <div className="skill-tags">
                    {track.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section
          className="experience section-pad"
          id="experience"
          aria-labelledby="experience-title"
        >
          <SectionLabel number="07">ALWAYS A WORK IN PROGRESS</SectionLabel>
          <div className="experience-layout">
            <div className="experience-sticky">
              <AnimatedText
                id="experience-title"
                text={"Keep\nbuilding.\nKeep\ngrowing."}
                effect="blur"
              />
              <span className="current-role micro">
                NOW / CLOUD & DEVOPS ENGINEER @ XBRAIN
              </span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                THE FULL STORY ON LINKEDIN ↗
              </a>
            </div>
            <div className="timeline">
              {career.map((chapter, i) => (
                <details key={chapter.id} open={i === 0}>
                  <summary>
                    <span className="micro">{chapter.period}</span>
                    <h3>
                      {chapter.role}
                      <span className="career-company">{chapter.company}</span>
                    </h3>
                    <span className="timeline-plus">+</span>
                  </summary>
                  <div>
                    <span className="career-mode micro">
                      {chapter.mode} / {chapter.location}
                    </span>
                    <p>{chapter.body}</p>
                    {chapter.points.length > 0 && (
                      <ul>
                        {chapter.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </details>
              ))}
              <details>
                <summary>
                  <span className="micro">2023 — 2027 / EDUCATION</span>
                  <h3>Vietnam–Korea University (VKU)</h3>
                  <span className="timeline-plus">+</span>
                </summary>
                <div>
                  <p>{aboutChapters[1].body}</p>
                </div>
              </details>
              <details>
                <summary>
                  <span className="micro">2024 — 2025 / COMMUNITY</span>
                  <h3>Vice Head of VKU Skills Club</h3>
                  <span className="timeline-plus">+</span>
                </summary>
                <div>
                  <p>
                    Served as Vice Head of VKU Skills Club. Recognized for
                    design contributions and outstanding youth and community
                    work.
                  </p>
                  <a className="text-link" href="#field-notes">
                    FROM THE ARCHIVE ↗
                  </a>
                </div>
              </details>
            </div>
          </div>
        </section>
        <RepositoryReel />
        <RepositoryIndex />
        <FieldNotes />
        <section
          className="awards section-pad"
          id="awards"
          aria-labelledby="awards-title"
        >
          <SectionLabel number="09">A FEW MILESTONES</SectionLabel>
          <div className="awards-heading">
            <AnimatedText
              id="awards-title"
              text={"Good work.\nOn record."}
              effect="lines"
            />
            <div className="award-seal" aria-hidden="true">
              <Star />
              <span>
                06
                <br />
                <small>DISTINCTIONS</small>
              </span>
            </div>
          </div>
          <div className="awards-list">
            {[...awards].reverse().map((award, i) => (
              <article key={award.id} data-reveal>
                <span className="award-index">0{i + 1}</span>
                <div>
                  <h3>{award.title}</h3>
                  <p>{award.level}</p>
                </div>
                <span className="award-year">{award.year}</span>
                <Arrow />
              </article>
            ))}
          </div>
        </section>
        <section
          className="identity section-pad"
          id="identity"
          aria-labelledby="identity-title"
        >
          <SectionLabel number="10">WHAT’S NEXT</SectionLabel>
          <AnimatedText
            id="identity-title"
            text={"Still curious.\nStill in motion."}
            effect="explode"
          />
          <svg className="morph-mark" viewBox="0 0 100 100" aria-hidden="true">
            <path d="m50 0 9 29L79 9 71 38 100 37 76 54 96 75 66 70 63 100 49 74 27 95 32 65 2 62 28 47 7 25 37 30Z" />
          </svg>
          <div className="identity-bottom">
            <p>
              Growing toward platform engineering & SRE.
              <br />
              Exploring AIOps and distributed systems.
            </p>
            <p>
              SIDE PROJECTS.
              <br />
              TECHNICAL STORYTELLING.
              <br />
              AND THE NEXT GOOD CHALLENGE.
            </p>
            <Star />
          </div>
        </section>
        <footer
          className="contact section-pad"
          id="contact"
          aria-labelledby="contact-title"
        >
          <SectionLabel number="11">HAVE SOMETHING IN MIND?</SectionLabel>
          <a className="contact-title-link" href={`mailto:${profile.email}`}>
            <AnimatedText
              id="contact-title"
              text={"LET’S\nBUILD."}
              effect="flip"
            />
            <Arrow />
          </a>
          <div className="contact-panel">
            <div>
              <span className="micro">
                THE NEXT GREAT THING STARTS WITH A HELLO.
              </span>
              <div className="email-row">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? "Copied to clipboard" : "Copy address"}
                >
                  {copied ? "COPIED ✓" : "COPY ↗"}
                </button>
              </div>
              <p className="copy-status" role="status">
                {copied
                  ? "Email copied to clipboard."
                  : copyError
                    ? "Select the email address and press Ctrl/Cmd + C to copy."
                    : "Open to thoughtful collaborations & cloud-native projects."}
              </p>
            </div>
            <div className="contact-location">
              <span className="availability">
                <i /> OPEN TO COLLABORATION
              </span>
              <span>
                DA NANG, VIET NAM
                <br />
                UTC+7 · REMOTE FRIENDLY
              </span>
            </div>
          </div>
          <div className="footer-bottom">
            <a
              className="footer-wordmark"
              href="#home"
              aria-label="Back to top"
            >
              nvt®
            </a>
            <div className="footer-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub: @nvtank"
              >
                GITHUB ↗
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn: nvtankk"
              >
                LINKEDIN ↗
              </a>
              <a
                href={profile.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook: Tuan Anh"
              >
                FACEBOOK ↗
              </a>
            </div>
            <span>© {new Date().getFullYear()} NVTANK</span>
            <a href="#home" className="back-top">
              BACK TO TOP ↑
            </a>
          </div>
        </footer>
      </main>
      <UniverseExplorer />
    </>
  );
}
