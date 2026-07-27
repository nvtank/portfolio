"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";

type GooeyNavItem = { label: string; href: string };

type GooeyNavProps = {
  items: GooeyNavItem[];
  animationTime?: number;
  particleCount?: number;
  particleDistances?: [number, number];
  particleR?: number;
  timeVariance?: number;
  colors?: number[];
  initialActiveIndex?: number;
  /** Index driven from outside (scroll spy). Falls back to click state when omitted. */
  activeIndex?: number;
  className?: string;
};

/**
 * React Bits GooeyNav — the active pill morphs between links and sprays particles.
 * The particle burst runs on click only; the pill itself follows `activeIndex`, so the
 * bar stays in sync with whichever section is on screen.
 */
export function GooeyNav({
  items,
  animationTime = 600,
  particleCount = 15,
  particleDistances = [90, 10],
  particleR = 100,
  timeVariance = 300,
  colors = [1, 2, 3, 1, 2, 3, 1, 4],
  initialActiveIndex = 0,
  activeIndex: controlledIndex,
  className = "",
}: GooeyNavProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const filterRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [internalIndex, setInternalIndex] = useState(initialActiveIndex);
  const activeIndex = controlledIndex ?? internalIndex;

  const noise = (n = 1) => n / 2 - Math.random() * n;

  const getXY = (
    distance: number,
    pointIndex: number,
    totalPoints: number,
  ): [number, number] => {
    const angle =
      ((360 + noise(8)) / totalPoints) * pointIndex * (Math.PI / 180);
    return [distance * Math.cos(angle), distance * Math.sin(angle)];
  };

  const createParticle = (
    i: number,
    t: number,
    d: [number, number],
    r: number,
  ) => {
    const rotate = noise(r / 10);
    return {
      start: getXY(d[0], particleCount - i, particleCount),
      end: getXY(d[1] + noise(7), particleCount - i, particleCount),
      time: t,
      scale: 1 + noise(0.2),
      color: colors[Math.floor(Math.random() * colors.length)],
      rotate: rotate > 0 ? (rotate + r / 20) * 10 : (rotate - r / 20) * 10,
    };
  };

  const makeParticles = useCallback(
    (element: HTMLElement) => {
      const d = particleDistances;
      const r = particleR;
      const bubbleTime = animationTime * 2 + timeVariance;
      element.style.setProperty("--time", `${bubbleTime}ms`);

      for (let i = 0; i < particleCount; i++) {
        const t = animationTime * 2 + noise(timeVariance * 2);
        const p = createParticle(i, t, d, r);
        element.classList.remove("active");

        setTimeout(() => {
          const particle = document.createElement("span");
          const point = document.createElement("span");
          particle.classList.add("particle");
          particle.style.setProperty("--start-x", `${p.start[0]}px`);
          particle.style.setProperty("--start-y", `${p.start[1]}px`);
          particle.style.setProperty("--end-x", `${p.end[0]}px`);
          particle.style.setProperty("--end-y", `${p.end[1]}px`);
          particle.style.setProperty("--time", `${p.time}ms`);
          particle.style.setProperty("--scale", `${p.scale}`);
          particle.style.setProperty(
            "--color",
            `var(--gooey-${p.color}, white)`,
          );
          particle.style.setProperty("--rotate", `${p.rotate}deg`);

          point.classList.add("point");
          particle.appendChild(point);
          element.appendChild(particle);
          requestAnimationFrame(() => element.classList.add("active"));
          setTimeout(() => {
            try {
              element.removeChild(particle);
            } catch {
              /* already cleaned up */
            }
          }, t);
        }, 30);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [animationTime, particleCount, particleDistances, particleR, timeVariance],
  );

  const updateEffectPosition = useCallback((element: HTMLElement) => {
    if (!containerRef.current || !filterRef.current || !textRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const pos = element.getBoundingClientRect();

    const styles = {
      left: `${pos.x - containerRect.x}px`,
      top: `${pos.y - containerRect.y}px`,
      width: `${pos.width}px`,
      height: `${pos.height}px`,
    };
    Object.assign(filterRef.current.style, styles);
    Object.assign(textRef.current.style, styles);
    textRef.current.innerText = element.innerText;
  }, []);

  const burst = useCallback(
    (liEl: HTMLElement) => {
      updateEffectPosition(liEl);

      if (filterRef.current) {
        filterRef.current
          .querySelectorAll(".particle")
          .forEach((p) => p.remove());
      }
      if (textRef.current) {
        textRef.current.classList.remove("active");
        void textRef.current.offsetWidth;
        textRef.current.classList.add("active");
      }
      if (filterRef.current) makeParticles(filterRef.current);
    },
    [makeParticles, updateEffectPosition],
  );

  const handleClick = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    index: number,
  ) => {
    const liEl = e.currentTarget.parentElement;
    if (!liEl || activeIndex === index) return;
    setInternalIndex(index);
    burst(liEl);
  };

  const handleKeyDown = (
    e: ReactKeyboardEvent<HTMLAnchorElement>,
    index: number,
  ) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const liEl = e.currentTarget.parentElement;
    if (!liEl || activeIndex === index) return;
    setInternalIndex(index);
    burst(liEl);
  };

  // Keep the pill glued to the active link through resizes and scroll-spy changes.
  useEffect(() => {
    if (!navRef.current || !containerRef.current) return;
    const activeLi = navRef.current.querySelectorAll("li")[activeIndex];
    if (activeLi) {
      updateEffectPosition(activeLi);
      textRef.current?.classList.add("active");
    }

    const resizeObserver = new ResizeObserver(() => {
      const currentActiveLi =
        navRef.current?.querySelectorAll("li")[activeIndex];
      if (currentActiveLi) updateEffectPosition(currentActiveLi);
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [activeIndex, updateEffectPosition]);

  return (
    <div
      className={`gooey-nav-container ${className}`.trim()}
      ref={containerRef}
    >
      <ul ref={navRef}>
        {items.map((item, index) => (
          <li key={item.href} className={activeIndex === index ? "active" : ""}>
            <a
              href={item.href}
              onClick={(e) => handleClick(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              aria-current={activeIndex === index ? "page" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <span className="effect filter" ref={filterRef} aria-hidden="true" />
      <span className="effect text" ref={textRef} aria-hidden="true" />

      {/* The upstream component gets its gooey merge from `blur + contrast(100)` over an
          opaque black backdrop blended away with `mix-blend-mode: lighten`. That needs the
          page behind it to be black, and the header's backdrop-filter isolates the blend
          group anyway — so the same merge is done on the alpha channel instead, which
          composites correctly over any background. */}
      <svg className="gooey-nav-defs" aria-hidden="true" focusable="false">
        <defs>
          <filter id="gooey-nav-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

export default GooeyNav;
