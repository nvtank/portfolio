import Image from "next/image";
import { type ReactNode } from "react";
import { archive, entries, featured } from "./works";
import { Film } from "./Film";
import { studyFor } from "./Architecture";
import { Measures } from "./ProjectInteraction";
import facts from "@/content/measurements.json";

export function formatOf(id: string) {
  return facts[id as keyof typeof facts].format;
}

function Composition({
  format,
  copy,
  media,
  figures,
  id,
}: {
  format: string;
  copy: ReactNode;
  media: ReactNode;
  figures: ReactNode;
  id: string;
}) {
  switch (format) {
    case "cloud":
      return (
        <>
          {media}
          <div className="cloud-edition">
            {copy}
            {figures}
          </div>
        </>
      );
    case "lab":
      return (
        <>
          <div className="specimen">
            {media}
            <div className="sweep" aria-hidden="true" />
          </div>
          <div className="lab-intro">
            {copy}
            {figures}
          </div>
        </>
      );
    case "track":
      return (
        <>
          {copy}
          <div className="race-strip">
            {media}
            <div className="pit-wall">{figures}</div>
          </div>
        </>
      );
    case "travel":
      return (
        <>
          {copy}
          <div className="postcards">
            {media}
            {id === "ai-assistant-da-nang" && (
              <figure className="print" data-float>
                <Image
                  src="/works/shots/ai-assistant-da-nang-1.webp"
                  loading="eager"
                  alt="The trip planner form"
                  width={720}
                  height={405}
                  unoptimized
                />
                <figcaption>Trip planner</figcaption>
              </figure>
            )}
          </div>
          {figures}
        </>
      );
    case "studio":
      return (
        <>
          {copy}
          <div className="product-shot">
            {media}
            {id === "keyhub" && (
              <div className="finish-strip" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
          {figures}
        </>
      );
    case "ticket":
      return (
        <>
          <div className="tear-off">
            {media}
            <div>
              {copy}
              <i className="barcode" aria-hidden="true" />
            </div>
          </div>
          {figures}
        </>
      );
    case "data":
      return (
        <>
          <div className="report-title">
            {copy}
            {figures}
          </div>
          <div className="crop">{media}</div>
        </>
      );
    case "desktop":
      return (
        <>
          <div className="workspace-art">{media}</div>
          <div className="workspace-console">
            <div aria-hidden="true" className="window-dots">
              <i />
              <i />
              <i />
            </div>
            {copy}
            {figures}
          </div>
        </>
      );
    case "shell":
      return (
        <>
          <div className="shell-window">
            <div className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            {media}
          </div>
          {copy}
          {figures}
        </>
      );
    case "stack":
      return (
        <>
          <div className="stack-front">
            {copy}
            {figures}
          </div>
          <div className="stack-plates">{media}</div>
        </>
      );
    case "signal":
      return (
        <>
          {copy}
          {figures}
          {media}
        </>
      );
    case "trace":
      return (
        <>
          {figures}
          {media}
          {copy}
        </>
      );
    default:
      return (
        <>
          {copy}
          <div className="ledger-fold">
            {figures}
            {media}
          </div>
        </>
      );
  }
}

export function Opening({
  index,
  live,
  explore,
}: {
  index: number;
  live: boolean;
  explore: () => void;
}) {
  const entry = entries[index],
    work = featured[index],
    row = archive[index - featured.length];
  const id = entry.id,
    study = studyFor(id),
    format = formatOf(id);
  const contribution = row && "changes" in row;
  const copy = (
    <header>
      <div className="case-meta eyebrow">
        {entry.category}
        <span> / </span>
        {entry.period}
      </div>
      <h2 id={live ? "case-heading" : undefined}>
        {entry.name.split(" ").map((word, i) => (
          <span key={i}>
            {i > 0 ? " " : ""}
            <span className="word-clip">
              <span className="case-word">{word}</span>
            </span>
          </span>
        ))}
      </h2>
      <div className="case-intro">
        <p>{study.pitch}</p>
        <div className="case-actions">
          <button onClick={explore}>
            Explore architecture <span aria-hidden="true">↓</span>
          </button>
          <a
            className="case-source"
            href={entry.href}
            target="_blank"
            rel="noreferrer"
          >
            {contribution ? "Merged PRs" : "GitHub"} ↗
          </a>
          {entry.live && (
            <a
              className="case-live"
              href={entry.live}
              target="_blank"
              rel="noreferrer"
            >
              Live site ↗
            </a>
          )}
        </div>
      </div>
    </header>
  );
  const media = (
    <div className="case-media">
      {work ? (
        <Film work={work} active={live} priority alt={work.fullName} />
      ) : (
        <span className="motion-cover">
          <Image
            src={row.preview}
            alt={row.title}
            width={1080}
            height={608}
            unoptimized
            loading="eager"
          />
        </span>
      )}
    </div>
  );
  return (
    <div className="opening">
      <Composition
        format={format}
        id={id}
        copy={copy}
        media={media}
        figures={<Measures id={id} />}
      />
    </div>
  );
}
