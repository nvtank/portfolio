import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { asset, featured } from "./works";
import { projectionOf } from "./galleryEngine";
import { Film, PlaybackButton, filmPath, usePlayback } from "./Film";

type Props = {
  index: number;
  origin: HTMLElement | null;
  direction: number;
  close: () => void;
  step: (delta: number) => void;
};
const at = (i: number) => (i + featured.length) % featured.length;

function Sheet({
  index,
  live,
  next,
}: {
  index: number;
  live: boolean;
  next: () => void;
}) {
  const entry = featured[index];
  const following = featured[at(index + 1)];
  return (
    <div
      className={"sheet" + (live ? " current-sheet" : " leaving-sheet")}
      tabIndex={live ? 0 : -1}
      inert={!live}
      data-lenis-prevent
      onScroll={(e) => {
        const sheet = e.currentTarget;
        if (!live) return;
        const ratio =
          sheet.scrollTop /
          Math.max(1, sheet.scrollHeight - sheet.clientHeight);
        sheet.parentElement?.style.setProperty("--read", String(1 - ratio));
      }}
    >
      <header>
        <h2 id={live ? "case-heading" : undefined}>{entry.name}</h2>
        <p>{entry.description}</p>
        <div className="case-meta label">
          <a
            className="case-source"
            href={entry.href}
            target="_blank"
            rel="noreferrer"
            aria-label="View source on GitHub"
          >
            <span className="disk" aria-hidden="true">
              ↗
            </span>{" "}
            GitHub
          </a>
          <span>{entry.period}</span>
          <span>{entry.category}</span>
        </div>
      </header>
      <div className="case-media">
        <Film
          key={entry.id}
          work={entry}
          active={live}
          priority
          alt={entry.fullName}
        />
        <div className="case-extra">
          <figure>
            <Film work={entry} study active={live} alt={entry.focus} />
            <figcaption className="label">
              Interface study · {entry.name}
            </figcaption>
          </figure>
          {entry.secondary && (
            <Image
              src={asset(entry.secondary)}
              width={1800}
              height={1140}
              alt=""
              unoptimized
            />
          )}
          <div className="case-notes">
            <span className="label">{entry.fullName}</span>
            <p>{entry.focus}</p>
            <ul>
              {entry.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <button className="next-case" onClick={next}>
            <Image
              src={filmPath(following) + ".webp"}
              width={1152}
              height={648}
              unoptimized
              alt=""
            />
            <span>
              <small className="label">Next project</small>
              {following.name} ↗
            </span>
          </button>
        </div>
      </div>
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
    const content = page.querySelectorAll("header,.case-extra");
    const tools = dialog.querySelectorAll(".case-close,.case-tools,.case-side");
    const source = origin?.hasAttribute("data-card")
      ? origin
      : document.querySelector<HTMLElement>(".index-preview[data-visible]");
    dialog.style.setProperty("--read", "1");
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
    const enter = gsap.timeline();
    const curve = (timeline: gsap.core.Timeline, closing: boolean) => {
      const shape = projectionOf(source);
      if (!shape) return;
      const edge = { bend: closing ? 0 : 1 };
      page.style.clipPath = shape.contour(edge.bend);
      timeline.to(
        edge,
        {
          bend: closing ? 1 : 0,
          duration: closing ? 0.62 : 0.83,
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
    } else if (old) {
      const sign = direction || 1;
      enter
        .to(
          old,
          {
            xPercent: -106 * sign,
            opacity: 0.3,
            duration: 0.79,
            ease: "power3.inOut",
          },
          0,
        )
        .from(
          page,
          { xPercent: 106 * sign, duration: 0.79, ease: "power3.inOut" },
          0,
        )
        .from(
          content,
          {
            opacity: 0,
            x: sign * 60,
            stagger: 0.06,
            duration: 0.43,
            ease: "power3.out",
          },
          0.27,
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
            duration: 0.98,
            ease: "power3.inOut",
          },
          0,
        )
        .from(
          cover,
          { ...initialCover, duration: 0.72, ease: "power3.inOut" },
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
        if (e.altKey || e.ctrlKey || e.metaKey) return;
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
