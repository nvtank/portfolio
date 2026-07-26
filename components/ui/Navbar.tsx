"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { copy, translate } from "@/content/i18n";
import { navigation } from "@/content/site";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LeafIcon } from "./Icons";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const content = copy[language].nav;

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
      <span className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <nav className="nav-shell" aria-label={content.aria}>
        <Link className="brand" href="/#hero" aria-label={content.home}>
          <span className="brand-badge">
            <LeafIcon />
          </span>
          <span>NVT</span>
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
        <div id="primary-navigation" className={`nav-links${open ? " is-open" : ""}`}>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {translate(item.label, language)}
            </Link>
          ))}
          <button className="language-switch" type="button" onClick={toggleLanguage} aria-label={content.language}>
            <span className={language === "vi" ? "is-active" : ""}>VI</span>
            <span aria-hidden="true">/</span>
            <span className={language === "en" ? "is-active" : ""}>EN</span>
          </button>
          <Link className="nav-cta" href="/#contact" onClick={() => setOpen(false)}>
            {content.connect}
          </Link>
        </div>
      </nav>
    </header>
  );
}
