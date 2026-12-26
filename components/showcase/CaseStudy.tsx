import Image from "next/image";
import { type CSSProperties, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { archive, entries, nextIndex, featured } from "./works";
import { Architecture, studyFor } from "./Architecture";
import { Opening, formatOf } from "./Opening";
import { ProjectInteraction } from "./ProjectInteraction";
import { Screens } from "./Screens";
import { useCaseMotion } from "./useCaseMotion";
import { projectionOf } from "./galleryEngine";
import { Film, PlaybackButton, filmPath, usePlayback } from "./Film";

type Props = {
  index: number;
  origin: HTMLElement | null;
  direction: number;
  close: () => void;
  step: (delta: number) => void;
};
function Sheet({
  index,
  live,
  next,
}: {
  index: number;
  live: boolean;
  next: () => void;
}) {
  const sheet = useRef<HTMLDivElement>(null);
  const { playing, reduced } = usePlayback();
  const entry = entries[index],
    work = featured[index],
    record = archive[index - featured.length];
  const spec = studyFor(entry.id);
  const following = nextIndex(index, 1);
  const nextImage = featured[following]
    ? filmPath(featured[following]) + ".webp"
    : archive[following - featured.length].preview;
  const contribution = record && "changes" in record ? record : null;
  const animate = live && playing && !reduced;
  const go = useCaseMotion(sheet, animate);
  const format = formatOf(entry.id);
  const architecture = <Architecture id={entry.id} animate={animate} />;
  const notes = (
    <section className={"case-notes chapter" + (work ? " with-film" : "")}>
      {work && (
        <figure className="study-frame">
          <Film work={work} study active={live} alt={work.focus} />
          <figcaption>{work.focus}</figcaption>
        </figure>
      )}
      <div data-rise>
        <span className="eyebrow">
          {contribution ? "My contribution" : "Engineering notes"}
        </span>
        <h3>{spec.headline}</h3>
        <p>{spec.decision}</p>
        {work && work.description !== spec.pitch && (
          <p className="case-summary">{work.description}</p>
        )}
        {contribution && (
          <div className="pr-links">
            {contribution.changes.map(([n, title]) => (
              <a
                key={n}
                href={"https://github.com/" + contribution.repo + "/pull/" + n}
                target="_blank"
                rel="noreferrer"
              >
                <b>#{n}</b> {title} ↗
              </a>
            ))}
          </div>
        )}
        <ul>
          {(work || contribution
            ? entry.tags
            : Array.from(new Set(spec.nodes.map((node) => node.tech)))
          ).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </section>
  );
  const feature = <ProjectInteraction id={entry.id} />;
  const layout = ["travel", "desktop", "ledger", "shell"].includes(format) ? (
    <>
      {notes}
      {feature}
      {architecture}
    </>
  ) : ["cloud", "ticket", "signal", "stack"].includes(format) ? (
    <>
      {architecture}
      {feature}
      {notes}
    </>
  ) : ["data", "studio", "track"].includes(format) ? (
    <>
      {feature}
      {notes}
      {architecture}
    </>
  ) : (
    <>
      {feature}
      {architecture}
      {notes}
    </>
  );
  return (
    <div
      ref={sheet}
      style={{ "--hue": spec.hue } as CSSProperties}
      className={"sheet " + (live ? "current-sheet" : "leaving-sheet")}
      tabIndex={live ? 0 : -1}
      inert={!live}
      data-animate={animate}
      data-format={format}
      data-id={entry.id}
      onScroll={(e) => {
        const el = e.currentTarget;
        if (!live) return;
        const ratio =
          el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
        el.parentElement
          ?.querySelector<HTMLElement>(".case-tools")
          ?.style.setProperty("--read", String(1 - ratio));
      }}
    >
      <article>
        <Opening
          index={index}
          live={live}
          explore={() => go(".architecture")}
        />
        <div className="case-extra">
          <Screens id={entry.id} name={entry.name} opening={!work} />
          {layout}
          <button className="next-case" onClick={next}>
            <Image
              src={nextImage}
              width={1152}
              height={648}
              alt=""
              unoptimized
            />
            <span>
              <small className="eyebrow">Next project</small>
              {entries[following].name} ↗
            </span>
          </button>
        </div>
      </article>
    </div>
  );
}

export function CaseStudy({ index, origin, direction, close, step }: Props) {
  const modal = useRef<HTMLDialogElement>(null);
  const dismiss = useRef(close);
  const previous = useRef(index);
  const [outgoing, setOutgoing] = useState<number | null>(null);
  const { reduced } = usePlayback();
  const last = previous.current;
  if (last !== index) {
    previous.current = index;
    setOutgoing(last);
  }
  useLayoutEffect(() => {
    const dialog = modal.current!;
    const focused = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => {
      dialog.close();
      const target = origin?.isConnected ? origin : focused;
      if (target && target !== document.body)
        target.focus({ preventScroll: true });
    };
  }, [origin]);

  useLayoutEffect(() => {
    const dialog = modal.current!;
    const page = dialog.querySelector<HTMLElement>(".current-sheet")!;
    const old = dialog.querySelector<HTMLElement>(".leaving-sheet");
    const cover = page.querySelector<HTMLElement>(
      ".case-media > .motion-cover",
    )!;
    const content = page.querySelectorAll(
      ".case-meta,.case-intro,.case-data,.case-extra,.print",
    );
    const words = page.querySelectorAll(".case-word");
    const tools = dialog.querySelectorAll(".case-close,.case-tools,.case-side");
    const source = origin?.hasAttribute("data-card")
      ? origin
      : document.querySelector<HTMLElement>(".index-preview[data-visible]");
    dialog
      .querySelector<HTMLElement>(".case-tools")
      ?.style.setProperty("--read", "1");
    if (old)
      dialog
        .querySelector<HTMLButtonElement>(".case-close")
        ?.focus({ preventScroll: true });
    const bounds = () => {
      const b = page.getBoundingClientRect();
      const shape = projectionOf(source);
      const a = shape ?? source?.getBoundingClientRect();
      if (
        !a ||
        !source?.isConnected ||
        a.top > innerHeight ||
        a.top + a.height < 0 ||
        a.width < 20
      )
        return {
          scaleX: 0.87,
          scaleY: 0.87,
          x: b.width * 0.065,
          y: b.height * 0.065,
          opacity: 0,
        };
      return {
        scaleX: a.width / b.width,
        scaleY: a.height / b.height,
        x: a.left - b.left,
        y: a.top - b.top,
        opacity: 1,
      };
    };
    const fill = () => {
      const dest = cover.getBoundingClientRect(),
        sheet = page.getBoundingClientRect();
      return {
        x: sheet.left - dest.left,
        y: sheet.top - dest.top,
        scaleX: sheet.width / dest.width,
        scaleY: sheet.height / dest.height,
      };
    };
    const settled = () => {
      page.dataset.settled = "true";
      page.dispatchEvent(new Event("case-ready"));
    };
    const enter = gsap.timeline({ onComplete: settled });
    const curve = (timeline: gsap.core.Timeline, closing: boolean) => {
      const shape = projectionOf(source);
      if (!shape) return;
      const edge = { bend: closing ? 0 : 1 };
      page.style.clipPath = shape.contour(edge.bend);
      timeline.to(
        edge,
        {
          bend: closing ? 1 : 0,
          duration: closing ? 0.52 : 0.67,
          ease: "power2.inOut",
          onUpdate: () => {
            page.style.clipPath = shape.contour(edge.bend);
          },
        },
        closing ? 0 : 0.04,
      );
    };
    if (reduced) {
      if (old) setOutgoing(null);
      settled();
    } else if (old) {
      const sign = direction || 1;
      enter
        .to(
          old,
          {
            xPercent: -22 * sign,
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          0,
        )
        .from(
          page,
          { xPercent: 101 * sign, duration: 0.52, ease: "power3.out" },
          0,
        )
        .call(() => setOutgoing(null));
    } else {
      curve(enter, false);
      const from = bounds(),
        initialCover = fill();
      enter
        .fromTo(
          page,
          from,
          {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
            duration: 0.78,
            ease: "power3.inOut",
          },
          0,
        )
        .from(
          cover,
          { ...initialCover, duration: 0.57, ease: "power3.inOut" },
          0.24,
        )
        .fromTo(
          cover,
          { opacity: 1 },
          { opacity: 0.24, duration: 0.46, ease: "power2.inOut" },
          0,
        )
        .to(cover, { opacity: 1, duration: 0.48, ease: "sine.inOut" }, 0.48)
        .from(
          content,
          {
            y: 42,
            opacity: 0,
            duration: 0.53,
            stagger: 0.064,
            ease: "power3.out",
          },
          0.43,
        )
        .from(tools, { opacity: 0, duration: 0.36 }, 0.48)
        .set(page, { clearProps: "clipPath" });
    }
    if (!reduced) {
      enter.from(
        words,
        {
          yPercent: 110,
          rotate: 3,
          duration: 0.68,
          ease: "power4.out",
          stagger: 0.045,
        },
        old ? 0.16 : 0.44,
      );
      if (old)
        enter.from(
          content,
          {
            opacity: 0,
            y: 34,
            stagger: 0.05,
            duration: 0.48,
            ease: "power3.out",
          },
          0.15,
        );
    }
    let exit: gsap.core.Timeline | undefined;
    dismiss.current = () => {
      if (exit) return;
      if (reduced) {
        close();
        return;
      }
      enter.progress(1);
      dialog.dataset.closing = "true";
      exit = gsap.timeline({ onComplete: close });
      if (page.scrollTop > 28 || direction !== 0) {
        exit
          .to(page, {
            y: 28,
            scale: 0.96,
            opacity: 0,
            duration: 0.34,
            ease: "power2.in",
          })
          .to(tools, { opacity: 0, duration: 0.18 }, 0);
      } else {
        curve(exit, true);
        exit
          .to([...content, ...tools], { opacity: 0, duration: 0.18 }, 0)
          .to(page, { ...bounds(), duration: 0.67, ease: "power3.inOut" }, 0)
          .to(cover, { ...fill(), duration: 0.54, ease: "power2.inOut" }, 0.02);
      }
    };
    return () => {
      delete dialog.dataset.closing;
      delete page.dataset.settled;
      exit?.revert();
      enter.revert();
      page.style.removeProperty("clip-path");
    };
  }, [index, direction, reduced, close, origin]);

  return (
    <dialog
      className="case-modal"
      ref={modal}
      aria-labelledby="case-heading"
      onCancel={(e) => {
        e.preventDefault();
        dismiss.current();
      }}
      onKeyDown={(e) => {
        if (
          e.repeat ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          e.target instanceof HTMLInputElement ||
          modal.current?.dataset.closing
        )
          return;
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss.current();
      }}
    >
      <button
        className="case-close disk"
        onClick={() => dismiss.current()}
        aria-label="Close project"
      >
        ×
      </button>
      {[...(outgoing === null ? [] : [outgoing]), index].map((i) => (
        <Sheet key={i} index={i} live={i === index} next={() => step(1)} />
      ))}
      <div className="case-tools">
        <svg viewBox="0 0 30 30" width="26" height="26" aria-hidden="true">
          <circle
            cx="15"
            cy="15"
            r="13"
            fill="none"
            stroke="#ccc"
            strokeWidth="2"
          />
          <circle
            cx="15"
            cy="15"
            r="13"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeDasharray="1"
            pathLength="1"
          />
        </svg>
        <PlaybackButton />
      </div>
      {([-1, 1] as const).map((dir) => (
        <button
          key={dir}
          className={"case-side" + (dir < 0 ? " prev-case" : "")}
          aria-label={dir < 0 ? "Previous project" : "Next project"}
          onClick={() => step(dir)}
        >
          <span>{dir < 0 ? "←" : "→"}</span>
        </button>
      ))}
    </dialog>
  );
}
