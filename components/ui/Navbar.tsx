"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { copy } from "@/content/i18n";
import { navigation } from "@/content/site";
import { LeafIcon } from "./Icons";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const content = copy.nav;

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setScrolled(window.scrollY > 12);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <span
        className="nav-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <nav className="nav-shell" aria-label={content.aria}>
        <Link className="brand" href="/#hero" aria-label={content.home}>
          <span className="brand-mark" aria-hidden="true">
            <LeafIcon />
          </span>
          <span className="brand-meta">
            <strong>Tuan Anh</strong>
            <small>Portfolio · 26</small>
          </span>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? content.close : content.open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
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
          <Link
            className="nav-cta"
            href="/#contact"
            onClick={() => setOpen(false)}
          >
            {content.connect}
          </Link>
        </div>
      </nav>
    </header>
  );
}
