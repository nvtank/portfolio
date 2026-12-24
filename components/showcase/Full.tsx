"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { archive, featured } from "./works";
import { Film, usePlayback } from "./Film";
import { starLabel } from "./contributions";

const categories = ["All", ...new Set(archive.map((x) => x.category))];

function Preview({ index, active }: { index: number; active: boolean }) {
  if (index < featured.length)
    return <Film work={featured[index]} active={active} priority />;
  const work = archive[index - featured.length];
  return (
    <Image
      alt=""
      src={work.preview}
      width={540}
      height={304}
      unoptimized
      loading="eager"
    />
  );
}

function Thumbnail({ src }: { src: string }) {
  return (
    <i
      aria-hidden="true"
      className="index-thumb"
      style={{ backgroundImage: 'url("' + src + '")' }}
    />
  );
}

export function Full({
  open,
  film,
  detail,
}: {
  open: (i: number, source: HTMLElement) => void;
  film: () => void;
  detail: boolean;
}) {
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [hover, setHover] = useState(-1);
  const list = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const { reduced } = usePlayback();
  const matches = (text: string) =>
    text.toLowerCase().includes(query.trim().toLowerCase());
  const visible = featured
    .map((x, i) => ({ ...x, i }))
    .filter(
      (x) =>
        category === "All" &&
        matches([x.name, x.fullName, x.category, ...x.tags].join(" ")),
    );
  const rows = archive.filter(
    (x) =>
      (category === "All" || x.category === category) &&
      matches([x.title, x.language, x.repo, x.category].join(" ")),
  );
  const reset = () => {
    setQuery("");
    setCategory("All");
  };
  useLayoutEffect(() => {
    setHover(-1);
    const el = list.current!,
      box = preview.current!;
    const section = el.parentElement!;
    const media = matchMedia(
      "(hover:hover) and (pointer:fine) and (min-width:761px) and (min-height:461px)",
    );
    const items = Array.from(
      el.querySelectorAll<HTMLElement>("[data-preview]"),
    );
    const labels = items.map((x) => x.querySelector("span")!);
    let current: HTMLElement | null = null;
    let x = 0,
      y = 0,
      time = 0;
    const intro =
      !reduced && !query && category === "All"
        ? gsap.from(labels, {
            yPercent: 90,
            opacity: 0,
            duration: 0.58,
            delay: search ? 0 : 0.17,
            ease: "power3.out",
            stagger: { each: 0.012, from: "center" },
          })
        : null;
    const align = () => {
      items.forEach((item, i) =>
        item.toggleAttribute(
          "data-break",
          !items[i + 1] || items[i + 1].offsetTop !== item.offsetTop,
        ),
      );
    };
    const size = new ResizeObserver(align);
    size.observe(el);
    align();
    const chaseX = gsap.quickTo(box, "x", {
      duration: 0.36,
      ease: "power3.out",
    });
    const chaseY = gsap.quickTo(box, "y", {
      duration: 0.4,
      ease: "power3.out",
    });
    const tilt = gsap.quickTo(box, "rotation", {
      duration: 0.25,
      ease: "power2.out",
    });
    const settle = gsap.delayedCall(0.06, () => tilt(0)).pause();
    gsap.set(box, { xPercent: -50, yPercent: -50, scale: 0.74, opacity: 0 });
    function leave() {
      if (!current) return;
      current = null;
      delete box.dataset.visible;
      items.forEach((item) => item.removeAttribute("data-hot"));
      gsap.to(box, {
        scale: 0.72,
        opacity: 0,
        duration: 0.23,
        ease: "power2.out",
        overwrite: "auto",
        onComplete: () => {
          if (!current) setHover(-1);
        },
      });
    }
    function move(e: PointerEvent | FocusEvent) {
      if (!media.matches || document.querySelector("dialog[open]") || reduced)
        return;
      const item = (e.target as HTMLElement).closest<HTMLElement>(
        "[data-preview]",
      );
      if (!item) {
        leave();
        return;
      }
      const b = item.getBoundingClientRect();
      const p = e instanceof PointerEvent;
      const xx = p ? e.clientX : b.left + b.width / 2,
        yy = p ? e.clientY : b.top + b.height / 2;
      // Keep the selected line readable and the photograph inside the viewport.
      const halfW = box.offsetWidth / 2,
        halfH = box.offsetHeight / 2;
      const px = gsap.utils.clamp(halfW + 14, innerWidth - halfW - 14, xx);
      const above = b.top > halfH * 2 + innerHeight * 0.12 + 16;
      const py = above ? b.top - halfH - 14 : b.bottom + halfH + 14;
      if (item !== current) {
        if (!current) gsap.set(box, { x: px, y: py });
        current = item;
        box.dataset.visible = "true";
        const idx = Number(item.dataset.preview);
        setHover(idx);
        gsap.to(box, {
          scale: 1,
          opacity: 1,
          duration: 0.38,
          ease: "power3.out",
          overwrite: "auto",
        });
        for (const cell of items)
          cell.toggleAttribute("data-hot", cell === item);
      }
      const dt = e.timeStamp - time;
      if (dt > 0 && dt < 140) {
        tilt(
          Math.max(
            -11,
            Math.min(11, ((xx - x + (yy - y) * 0.14) * 4) / Math.max(8, dt)),
          ),
        );
        settle.restart(true);
      }
      chaseX(px);
      chaseY(py);
      x = xx;
      y = yy;
      time = e.timeStamp;
    }
    const signals = new AbortController(),
      opt = { signal: signals.signal };
    el.addEventListener("pointermove", move, opt);
    el.addEventListener("pointerleave", leave, opt);
    el.addEventListener("focusin", move, opt);
    el.addEventListener("focusout", leave, opt);
    section.addEventListener("scroll", leave, { ...opt, passive: true });
    return () => {
      signals.abort();
      size.disconnect();
      intro?.revert();
      settle.kill();
      chaseX.tween.kill();
      chaseY.tween.kill();
      tilt.tween.kill();
      gsap.killTweensOf(box);
      items.forEach((item) => item.removeAttribute("data-hot"));
      delete box.dataset.visible;
    };
  }, [query, category, reduced, search]);
  return (
    <section className="catalog" aria-label="All projects">
      <h2 className="sr-only">Project index</h2>
      {search && (
        <div className="search-tools">
          <input
            autoFocus
            type="search"
            placeholder="Find a project"
            aria-label="Search repositories"
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
          />
          <div className="filters label">
            {categories.map((cat) => (
              <button
                key={cat}
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="work-list" ref={list}>
        {visible.map((x) => (
          <button
            key={x.id}
            data-flip-id={x.id}
            data-preview={x.i}
            aria-haspopup="dialog"
            onClick={(e) => open(x.i, e.currentTarget)}
          >
            <Thumbnail
              src={"/films/works/" + x.cover.split(".")[0] + ".webp"}
            />
            <span>{x.name}</span>
          </button>
        ))}
        {rows.map((x) => (
          <a
            key={x.href}
            data-preview={featured.length + archive.indexOf(x)}
            href={"#full/" + x.id}
            data-repository={x.repo}
            aria-haspopup="dialog"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              open(featured.length + archive.indexOf(x), e.currentTarget);
            }}
          >
            <Thumbnail src={x.preview} />
            <span>
              {x.title}
              {"stars" in x && x.stars > 0 && <sup>★ {starLabel(x.stars)}</sup>}
            </span>
          </a>
        ))}
        {!visible.length && !rows.length && (
          <div role="status">
            No matching repositories.{" "}
            <button onClick={reset}>Reset filters</button>
          </div>
        )}
      </div>
      <div className="index-tools label">
        <button
          onClick={() => {
            reset();
            setSearch(!search);
          }}
          aria-pressed={search}
        >
          {search ? "Close search" : "Search"}
        </button>
        <button onClick={film}>Project film ↗</button>
      </div>
      <div className="index-preview" ref={preview} aria-hidden="true">
        {hover >= 0 && <Preview key={hover} index={hover} active={!detail} />}
      </div>
    </section>
  );
}
