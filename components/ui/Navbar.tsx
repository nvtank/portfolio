"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { copy } from "@/content/i18n";
import { navigation } from "@/content/site";
import { ArrowUpRightIcon, LeafIcon } from "./Icons";

/** Below this the bar always shows — hiding it over the hero would just look broken. */
const REVEAL_ZONE = 140;
/** Travel needed before a direction change counts, so trackpad jitter can't flicker the bar. */
const DIRECTION_THRESHOLD = 6;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const lastYRef = useRef(0);
  const frameRef = useRef(0);
  const openRef = useRef(false);
  const content = copy.nav;

  openRef.current = open;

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

          <div
            id="primary-navigation"
            className={`nav-links${open ? " is-open" : ""}`}
          >
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setOpen(false)}
              >
                <span className="nav-link-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="nav-link-label">{item.label}</span>
              </Link>
            ))}
          </div>

    
        </nav>
      </header>
    </>
  );
}
