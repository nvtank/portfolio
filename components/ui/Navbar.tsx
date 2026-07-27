"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { copy } from "@/content/i18n";
import { navigation, profile } from "@/content/site";
import { GooeyNav } from "@/components/reactbits/GooeyNav";
import { StaggeredMenu } from "@/components/reactbits/StaggeredMenu";
import { SoundToggle } from "./SoundToggle";
import { LeafIcon } from "./Icons";

/** Below this the bar always shows — hiding it over the hero would just look broken. */
const REVEAL_ZONE = 140;
/** Travel needed before a direction change counts, so trackpad jitter can't flicker the bar. */
const DIRECTION_THRESHOLD = 6;

const SOCIALS = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const progressRef = useRef<HTMLSpanElement>(null);
  const lastYRef = useRef(0);
  const frameRef = useRef(0);
  const openRef = useRef(false);
  const content = copy.nav;

  openRef.current = open;

  const items = useMemo(
    () =>
      navigation.map((item) => ({
        label: item.label,
        href: item.href,
        id: item.href.slice(item.href.indexOf("#") + 1),
      })),
    [],
  );

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  useEffect(() => {
    lastYRef.current = window.scrollY;

    const measure = () => {
      const doc = document.documentElement;
      const y = Math.max(0, window.scrollY);
      const max = doc.scrollHeight - doc.clientHeight;

      // Progress changes on every tick — write it straight to the node, never through state.
      if (progressRef.current) {
        const ratio = max > 0 ? Math.min(1, y / max) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      setScrolled(y > 12);

      const delta = y - lastYRef.current;
      if (Math.abs(delta) >= DIRECTION_THRESHOLD) {
        lastYRef.current = y;
        // Scrolling down hides; up reveals. The open mobile sheet pins it down either way.
        setHidden(!openRef.current && y > REVEAL_ZONE && delta > 0);
      } else if (y <= REVEAL_ZONE) {
        setHidden(false);
      }
    };

    const schedule = () => {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameRef.current);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Scroll spy: the gooey pill follows whichever section is centred.
  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          )[0];
        if (!current) return;
        const index = items.findIndex((item) => item.id === current.target.id);
        if (index >= 0) setActiveIndex(index);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  // Opening the menu must bring the bar back into view.
  useEffect(() => {
    if (open) setHidden(false);
  }, [open]);

  return (
    <>
      {/* Kept outside <header>: the header is transformed when hidden, and a transformed
          ancestor would break this element's position: fixed. */}
      <span
        ref={progressRef}
        className="nav-progress"
        role="progressbar"
        aria-label={content.progress}
        aria-hidden="true"
      />
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${
          hidden ? " is-hidden" : ""
        }`}
      >
        <nav className="nav-shell" aria-label={content.aria}>
          <Link className="brand" href="/#hero" aria-label={content.home}>
            <span className="brand-mark" aria-hidden="true">
              <LeafIcon />
            </span>
            <span className="brand-meta">
              <strong>nvtank</strong>
            </span>
          </Link>

          <div id="primary-navigation" className="nav-links">
            <GooeyNav
              items={items}
              activeIndex={activeIndex}
              particleCount={13}
              particleDistances={[78, 10]}
              particleR={90}
              animationTime={560}
              colors={[1, 2, 3, 1, 2, 4, 1, 3]}
            />
          </div>

          <div className="nav-tools">
            <SoundToggle />
            <button
              type="button"
              className={`nav-toggle${open ? " is-open" : ""}`}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
              aria-label={open ? content.close : content.open}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="nav-toggle-label" aria-hidden="true">
                {open ? "Close" : "Menu"}
              </span>
              <span className="nav-toggle-icon" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <StaggeredMenu
        open={open}
        onClose={() => setOpen(false)}
        items={items.map((item) => ({
          label: item.label,
          href: item.href,
          ariaLabel: item.label,
        }))}
        socialItems={SOCIALS}
        position="right"
        colors={["#12372a", "#2d6a4f"]}
        accentColor="#f2b84b"
      />
    </>
  );
}
