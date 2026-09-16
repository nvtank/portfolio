"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useModal } from "@/components/motion/useModal";

const nodes = [
  {
    id: "home",
    title: "CODE\nTO CLOUD.",
    label: "00 / THE BEGINNING",
    x: 870,
    y: 580,
    w: 570,
    h: 360,
    color: "orange",
  },
  {
    id: "about",
    title: "THE\nPERSON.",
    label: "01 / BEHIND THE CODE",
    x: 160,
    y: 180,
    w: 400,
    h: 350,
    color: "paper",
  },
  {
    id: "approach",
    title: "FOUR\nDIRECTIONS.",
    label: "02 / REPOSITORY STORIES",
    x: 690,
    y: 1130,
    w: 430,
    h: 300,
    color: "ink",
  },
  {
    id: "skills",
    title: "THE WHOLE\nSTACK.",
    label: "03 / FOUR DISCIPLINES",
    x: 1390,
    y: 80,
    w: 500,
    h: 340,
    color: "yellow",
  },
  {
    id: "projects",
    title: "SELECTED\nWORK.",
    label: "04 / SIX ENGINEERED SYSTEMS",
    x: 90,
    y: 660,
    w: 470,
    h: 320,
    color: "red",
  },
  {
    id: "manifesto",
    title: "MAKE IT\nMATTER.",
    label: "05 / THE PRINCIPLES",
    x: 1280,
    y: 1250,
    w: 400,
    h: 280,
    color: "orange",
  },
  {
    id: "focus",
    title: "BIG\nPICTURE.",
    label: "06 / HOW I CAN HELP",
    x: 1720,
    y: 600,
    w: 400,
    h: 310,
    color: "paper",
  },
  {
    id: "experience",
    title: "ALWAYS\nGROWING.",
    label: "07 / THE JOURNEY",
    x: 1740,
    y: 1080,
    w: 400,
    h: 300,
    color: "yellow",
  },
  {
    id: "field-notes",
    title: "THE\nMOMENTS.",
    label: "08 / OFF THE SCREEN",
    x: 750,
    y: 50,
    w: 430,
    h: 330,
    color: "paper",
  },
  {
    id: "awards",
    title: "ON\nRECORD.",
    label: "09 / RECOGNITION",
    x: 100,
    y: 1190,
    w: 390,
    h: 300,
    color: "yellow",
  },
  {
    id: "identity",
    title: "STILL\nIN MOTION.",
    label: "10 / THE NEXT CHAPTER",
    x: 1890,
    y: 170,
    w: 330,
    h: 270,
    color: "red",
  },
  {
    id: "contact",
    title: "LET’S\nBUILD.",
    label: "11 / START SOMETHING",
    x: 760,
    y: 1590,
    w: 620,
    h: 320,
    color: "red",
  },
  {
    id: "repositories",
    title: "THE SOURCE.\nTHE INDEX.",
    label: "12 / REPOSITORY ATLAS",
    x: 1600,
    y: 1570,
    w: 520,
    h: 300,
    color: "paper",
  },
  {
    id: "repository-studies",
    title: "SIX MORE.\nDIRECTIONS.",
    label: "13 / CREATIVE STUDIES",
    x: 100,
    y: 1580,
    w: 430,
    h: 300,
    color: "orange",
  },
] as const;

function Universe({
  close,
  loop,
  setLoop,
}: {
  close: () => void;
  loop: boolean;
  setLoop: (value: boolean) => void;
}) {
  const root = useRef<HTMLDivElement>(null),
    viewport = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ x: 0, y: 0, scale: 0.45 });
  const drag = useRef<{
    x: number;
    y: number;
    initialX: number;
    initialY: number;
  } | null>(null);
  useModal(root, close);
  const fit = useCallback(() => {
    if (!viewport.current) return;
    const { width, height } = viewport.current.getBoundingClientRect();
    setView({
      x: 0,
      y: 0,
      scale: Math.max(0.15, Math.min(width / 2420, height / 2100)),
    });
  }, []);
  const changeZoom = useCallback(
    (factor: number, cx = 0, cy = 0) =>
      setView((previous) => {
        const scale = Math.max(0.15, Math.min(2, previous.scale * factor));
        const ratio = scale / previous.scale;
        return {
          scale,
          x: cx - (cx - previous.x) * ratio,
          y: cy - (cy - previous.y) * ratio,
        };
      }),
    [],
  );
  useEffect(() => {
    fit();
    const dialog = root.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!media.matches && root.current)
      gsap.fromTo(
        root.current,
        { opacity: 0, scale: 1.08 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    const element = viewport.current;
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      if (!element) return;
      const rect = element.getBoundingClientRect();
      changeZoom(
        Math.exp(-event.deltaY * 0.0015),
        event.clientX - rect.left - rect.width / 2,
        event.clientY - rect.top - rect.height / 2,
      );
    };
    element?.addEventListener("wheel", wheel, { passive: false });
    return () => {
      element?.removeEventListener("wheel", wheel);
      if (dialog) gsap.killTweensOf(dialog);
    };
  }, [fit, changeZoom]);
  return createPortal(
    <div
      ref={root}
      className="universe-dialog"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio universe"
      data-lenis-prevent
    >
      <header className="universe-header">
        <span className="universe-brand">
          nvt<span>®</span>
        </span>
        <div>
          <span className="micro">A DIFFERENT PERSPECTIVE</span>
          <h2>The whole universe.</h2>
        </div>
        <button onClick={close} aria-label="Close universe">
          BACK TO EARTH ×
        </button>
      </header>
      <div
        ref={viewport}
        className="universe-viewport"
        tabIndex={0}
        aria-label="Interactive portfolio map. Drag to pan, scroll to zoom, or use the controls."
        onPointerDown={(event) => {
          if ((event.target as HTMLElement).closest("a")) return;
          drag.current = {
            x: event.clientX,
            y: event.clientY,
            initialX: view.x,
            initialY: view.y,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (drag.current)
            setView((previous) => ({
              ...previous,
              x: drag.current!.initialX + event.clientX - drag.current!.x,
              y: drag.current!.initialY + event.clientY - drag.current!.y,
            }));
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onKeyDown={(event) => {
          if ((event.target as HTMLElement).closest("a")) return;
          const offsets: Record<string, [number, number]> = {
            ArrowLeft: [70, 0],
            ArrowRight: [-70, 0],
            ArrowUp: [0, 70],
            ArrowDown: [0, -70],
          };
          if (offsets[event.key]) {
            event.preventDefault();
            const [x, y] = offsets[event.key];
            setView((previous) => ({
              ...previous,
              x: previous.x + x,
              y: previous.y + y,
            }));
          }
          if (event.key === "+" || event.key === "=") changeZoom(1.2);
          if (event.key === "-") changeZoom(1 / 1.2);
        }}
      >
        <nav
          className="universe-world"
          aria-label="Explore all sections"
          style={{
            transform: `translate(-50%, -50%) translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          }}
        >
          <svg
            className="universe-connections"
            width="2400"
            height="2000"
            viewBox="0 0 2400 2000"
            aria-hidden="true"
          >
            <path d="M1150 760 360 355M1150 760 1640 250M1150 760 325 820M1150 760 1920 755M1150 760 955 215M1150 760 935 1280M1150 760 1480 1390M1150 760 1940 1230M1150 760 295 1340M1150 760 2055 305M1150 760 1070 1750" />
          </svg>
          {nodes.map((node) => (
            <a
              key={node.id}
              className={`universe-node universe-node-${node.color}`}
              href={`#${node.id}`}
              onClick={close}
              style={{
                left: node.x,
                top: node.y,
                width: node.w,
                height: node.h,
              }}
            >
              <span className="micro">{node.label}</span>
              <strong>
                {node.title.split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))}
              </strong>
              <span className="universe-node-mark" aria-hidden="true">
                {node.id === "about"
                  ? "{}"
                  : node.id === "field-notes"
                    ? "✳"
                    : "↗"}
              </span>
              <span className="universe-node-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </nav>
      </div>
      <div className="universe-toolbar">
        <span className="micro">
          DRAG TO EXPLORE / SCROLL TO ZOOM / SELECT A CHAPTER
        </span>
        <div>
          <button onClick={() => changeZoom(1 / 1.25)} aria-label="Zoom out">
            −
          </button>
          <output aria-live="polite">{Math.round(view.scale * 100)}%</output>
          <button onClick={() => changeZoom(1.25)} aria-label="Zoom in">
            +
          </button>
          <button onClick={fit}>FIT ALL</button>
          <button aria-pressed={loop} onClick={() => setLoop(!loop)}>
            LOOP {loop ? "ON" : "OFF"}
          </button>
        </div>
      </div>
      <nav className="universe-text-index" aria-label="Universe section index">
        {nodes.map((node) => (
          <a href={`#${node.id}`} key={node.id} onClick={close}>
            {node.id.replaceAll("-", " ")} ↗
          </a>
        ))}
      </nav>
    </div>,
    document.body,
  );
}

export function UniverseExplorer() {
  const [open, setOpen] = useState(false);
  const [loop, setLoop] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    if (!loop) return;
    const wrap = (event: WheelEvent) => {
      if (document.body.style.overflow === "hidden" || event.ctrlKey) return;
      const limit = document.documentElement.scrollHeight - innerHeight;
      let target: number | null = null;
      if (event.deltaY > 0 && scrollY >= limit - 3) target = 0;
      else if (event.deltaY < 0 && scrollY <= 1) target = limit;
      if (target === null) return;
      event.preventDefault();
      window.dispatchEvent(
        new CustomEvent("portfolio:wrap", { detail: { top: target } }),
      );
      window.scrollTo({ top: target, behavior: "instant" });
    };
    window.addEventListener("wheel", wrap, { passive: false });
    return () => window.removeEventListener("wheel", wrap);
  }, [loop]);
  return (
    <>
      <button
        className="universe-launch"
        onClick={() => setOpen(true)}
        aria-label="Explore portfolio universe"
      >
        <span className="universe-launch-icon" aria-hidden="true">
          ⊹
        </span>
        <span>
          EXPLORE
          <br />
          THE UNIVERSE
        </span>
        <span aria-hidden="true">↗</span>
      </button>
      {open && <Universe close={close} loop={loop} setLoop={setLoop} />}
    </>
  );
}
