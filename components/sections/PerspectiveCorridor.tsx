import Image from "next/image";
import { corridorRepositories } from "@/content/repositories";
import { AnimatedText } from "@/components/motion/AnimatedText";

const actions = ["RESPOND.", "DRIVE.", "BOOK.", "SHOP."];

export function PerspectiveCorridor() {
  return (
    <section
      className="corridor"
      id="approach"
      aria-labelledby="corridor-title"
    >
      <div className="corridor-stage">
        <div className="corridor-top micro">
          <span>(02) / FOUR DIFFERENT PROBLEMS</span>
          <span>FOUR REPOSITORIES. FOUR DIRECTIONS.</span>
        </div>
        <h2 className="sr-only" id="corridor-title">
          Rescue coordination, driver intelligence, ticketing, and commerce
        </h2>
        <div className="corridor-grid" aria-hidden="true" />
        <div className="corridor-camera">
          {corridorRepositories.map((repo, i) => (
            <article
              className="corridor-panel"
              key={repo.id}
              style={
                { "--chapter-accent": repo.colors[2] } as React.CSSProperties
              }
              data-repository={repo.repo}
            >
              <div className="corridor-copy">
                <span className="micro">
                  0{i + 1} / {repo.category}
                </span>
                <h3>{actions[i]}</h3>
                <h4>{repo.title}</h4>
                <p>{repo.summary}</p>
                <a
                  className="text-link"
                  href={repo.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  EXPLORE REPOSITORY ↗
                </a>
                <span className="corridor-step micro">
                  {repo.stack.slice(0, 3).join(" / ")}
                </span>
              </div>
              <figure
                className={`corridor-photo corridor-repository-cover corridor-photo-${i}`}
              >
                <Image
                  src={repo.cover}
                  alt={`Graphical repository study for ${repo.title}`}
                  fill
                  sizes="(max-width: 999px) 85vw, 36vw"
                />
                <figcaption>
                  {repo.repo} / {repo.language}
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
        <div className="corridor-bottom">
          <span className="micro">CURIOSITY TAKES DIFFERENT FORMS. ↓</span>
          <div className="corridor-progress">
            <i className="corridor-depth-line" />
          </div>
          <AnimatedText as="span" text="KEEP EXPLORING" effect="spacing" />
        </div>
      </div>
    </section>
  );
}
