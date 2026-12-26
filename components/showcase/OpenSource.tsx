import { archive, featured } from "./works";
import { useState } from "react";
import { mergedTotal, mergedWork, starsAsOf, starLabel } from "./contributions";

const areas = ["All", "AWS", "Linux", "Kubernetes"] as const;
const highlights = [
  ["end4-pC", "Linux · Hyprland", 250, "end4-pC"],
  ["SentinelOps", "AWS · AIOps", 81, "SentinelOps"],
  ["capstone-phase2", "EKS · Terraform", 44, "TF3 · Karpenter"],
] as const;

export function RepoSpotlight({
  open,
}: {
  open: (index: number, element: HTMLElement) => void;
}) {
  return (
    <nav
      className="spotlight"
      aria-label="Featured AWS and Linux contributions"
    >
      {highlights.map(([name, topic, pr, title]) => {
        const item = mergedWork.find((entry) => entry.title === name)!;
        const change = item.changes.find(([n]) => n === pr)![1];
        return (
          <div key={name}>
            <button
              aria-haspopup="dialog"
              onClick={(e) =>
                open(
                  featured.length +
                    archive.findIndex((x) => x.repo === item.repo),
                  e.currentTarget,
                )
              }
            >
              <small className="label">{topic}</small>
              <strong>
                {title} <span aria-hidden="true">↗</span>
              </strong>
            </button>
            <a
              className="credit"
              href={"https://github.com/" + item.repo + "/pull/" + pr}
              target="_blank"
              rel="noreferrer"
              title={
                item.repo +
                " · " +
                change +
                " #" +
                pr +
                " · " +
                starLabel(item.stars) +
                " stars"
              }
            >
              <span>★ {starLabel(item.stars)}</span> PR #{pr}
            </a>
          </div>
        );
      })}
    </nav>
  );
}

export function Contributions() {
  const [area, setArea] = useState<(typeof areas)[number]>("All");
  const visible = mergedWork.filter(
    (item) => area === "All" || item.areas.includes(area),
  );
  return (
    <div className="oss">
      <p className="oss-total">
        <strong>{mergedTotal.pulls}</strong> merged pull requests in{" "}
        {mergedTotal.repositories} repositories owned by other people. The ones
        below are public projects I returned to most.
      </p>
      <div className="oss-tools">
        <div role="group" aria-label="Filter contributions">
          {areas.map((filter) => (
            <button
              key={filter}
              onClick={() => setArea(filter)}
              aria-pressed={area === filter}
            >
              {filter}
            </button>
          ))}
        </div>
        <small aria-live="polite">
          {visible.length} repositories · Stars on{" "}
          <time dateTime={starsAsOf}>26 Dec 2026</time>
        </small>
      </div>
      {visible.map((item, i) => (
        <article key={item.repo} style={{ animationDelay: i * 0.045 + "s" }}>
          <div className="oss-rail" aria-hidden="true">
            <svg
              width="30"
              height="68"
              viewBox="0 0 30 68"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M5 0v68" />
              <path d="M5 12C5 26 24 18 24 34S5 42 5 56" className="oss-path" />
              <circle cx="5" cy="12" r="3" />
              <circle cx="24" cy="34" r="3" />
              <circle cx="5" cy="56" r="3" />
            </svg>
          </div>
          <div>
            <div className="oss-meta label">
              <span>{item.stack.join(" · ")}</span>
              <span aria-label={starLabel(item.stars) + " repository stars"}>
                ★ {starLabel(item.stars)}
              </span>
            </div>
            <h3>
              <a
                target="_blank"
                rel="noreferrer"
                href={"https://github.com/" + item.repo}
              >
                <span>{item.repo.split("/")[0]}/</span>
                {item.title} ↗
              </a>
            </h3>
            <p>{item.summary}</p>
            <div className="oss-links">
              {item.changes.map(([id, label]) => (
                <a
                  target="_blank"
                  rel="noreferrer"
                  key={id}
                  href={"https://github.com/" + item.repo + "/pull/" + id}
                >
                  <b>#{id}</b> {label} ↗
                </a>
              ))}
              <a target="_blank" rel="noreferrer" href={item.href}>
                All {item.merged} merged PRs ↗
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
