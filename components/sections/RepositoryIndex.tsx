"use client";
import { useMemo, useState } from "react";
import { repositoryArchive, reelRepositories } from "@/content/repositories";
import { AnimatedText } from "@/components/motion/AnimatedText";

const categories = [
  "All",
  ...new Set(repositoryArchive.map((repo) => repo.category)),
];

export function RepositoryIndex() {
  const [category, setCategory] = useState("All"),
    [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      repositoryArchive.filter(
        (repo) =>
          (category === "All" || repo.category === category) &&
          `${repo.title} ${repo.repo} ${repo.language}`
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
      ),
    [category, query],
  );
  return (
    <section
      className="repository-index section-pad"
      id="repositories"
      aria-labelledby="repository-index-title"
    >
      <div className="section-label">
        <span>(07 / B)</span>
        <span>MORE CURIOSITY, IN SOURCE CODE</span>
        <span className="label-end">GITHUB / NVTANK</span>
      </div>
      <div className="repository-index-heading">
        <AnimatedText
          id="repository-index-title"
          text={"The rest of\nthe rabbit hole."}
          effect="lines"
        />
        <p>
          A different project.
          <br />A different question.
        </p>
      </div>
      <div
        className="reel-accessible-index"
        aria-label="Six additional repository studies"
      >
        {reelRepositories.map((repo, i) => (
          <a
            key={repo.id}
            href={repo.href}
            target="_blank"
            rel="noreferrer"
            data-repository={repo.repo}
          >
            <span className="micro">
              STUDY 0{i + 1} / {repo.category}
            </span>
            <h3>{repo.title}</h3>
            <p>{repo.summary}</p>
            <span className="micro">{repo.stack.join(" · ")} ↗</span>
          </a>
        ))}
      </div>
      <div className="repository-controls">
        <div
          className="repository-filters"
          role="group"
          aria-label="Filter repositories by discipline"
        >
          {categories.map((value) => (
            <button
              key={value}
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <label className="repository-search">
          <span className="sr-only">Search repositories</span>
          <input
            type="search"
            placeholder="FIND A REPOSITORY ↗"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <p className="repository-results micro" role="status">
        {filtered.length} / {repositoryArchive.length} REPOSITORIES
      </p>
      <div className="repo-list repository-directory">
        {filtered.map((repo) => (
          <a
            key={repo.repo}
            href={repo.href}
            target="_blank"
            rel="noreferrer"
            data-repository={repo.repo}
          >
            <span className="repository-row-title">
              {repo.title}
              <span className="micro">{repo.category}</span>
            </span>
            <span className="micro repository-language">{repo.language}</span>
            <time className="micro" dateTime={repo.updatedAt}>
              {repo.updatedAt}
            </time>
            <span className="repository-row-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="repository-empty">
          <p>No matching repositories.</p>
          <button
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            RESET FILTERS ↗
          </button>
        </div>
      )}
    </section>
  );
}
