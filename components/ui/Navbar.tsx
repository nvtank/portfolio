"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/content/site";

const links = [
  ["About", "about"],
  ["Expertise", "skills"],
  ["Selected work", "projects"],
  ["Repositories", "repositories"],
  ["Field notes", "field-notes"],
  ["Recognition", "awards"],
  ["Let's talk", "contact"],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const currentChapter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(header.current, {
          "--nav-morph": 1,
          ease: "none",
          scrollTrigger: { start: 70, end: 420, scrub: 0.45 },
        });
        gsap.to(".nav-reading-line", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: true,
            onUpdate: (self) => {
              if (header.current)
                header.current.dataset.direction =
                  self.direction > 0 ? "down" : "up";
            },
          },
        });
      });
    }, header);
    const sections = [
      ...document.querySelectorAll<HTMLElement>(
        "main section[id], main footer[id]",
      ),
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible && currentChapter.current)
          currentChapter.current.textContent = visible.target.id.replaceAll(
            "-",
            " ",
          );
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      media.revert();
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (!open || !panel.current) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const root = panel.current;
    const toggleButton = toggle.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const context = gsap.context(() => {
      gsap.fromTo(
        root,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: reduce ? 0 : 0.65,
          ease: "power4.inOut",
        },
      );
      gsap.fromTo(
        ".menu-link",
        { yPercent: 110, rotate: 4 },
        {
          yPercent: 0,
          rotate: 0,
          stagger: 0.055,
          duration: reduce ? 0 : 0.7,
          ease: "power4.out",
          delay: reduce ? 0 : 0.2,
        },
      );
    }, root);
    root.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const items = [
        toggle.current,
        ...root.querySelectorAll<HTMLAnchorElement>("a"),
      ].filter(Boolean) as HTMLElement[];
      const first = items[0],
        last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      context.revert();
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      toggleButton?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header
        ref={header}
        className={`site-header ${open ? "menu-is-open" : ""}`}
      >
        <span className="nav-reading-line" aria-hidden="true" />
        <Link
          href="/#home"
          className="wordmark"
          aria-label="NVT — back to top"
          onClick={() => setOpen(false)}
        >
          nvt<span>®</span>
        </Link>
        <span className="header-role">
          CLOUD/DEVOPS ENGINEER
          <br />
          XBRAIN · DA NANG
        </span>
        <span className="header-chapter">
          <span aria-hidden="true">↘</span>
          <span ref={currentChapter}>home</span>
        </span>
        <a className="header-contact" href={`mailto:${profile.email}`}>
          LET’S TALK <span>↗</span>
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={open ? "site-menu" : undefined}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span>{open ? "CLOSE" : "MENU"}</span>
          <span className="menu-symbol" aria-hidden="true">
            {open ? "−" : "+"}
          </span>
        </button>
      </header>
      {open && (
        <div
          className="menu-panel"
          id="site-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          data-lenis-prevent
        >
          <nav aria-label="Primary navigation">
            {links.map(([label, id], i) => (
              <div className="menu-line" key={id}>
                <Link
                  className="menu-link"
                  href={`/#${id}`}
                  onClick={() => setOpen(false)}
                >
                  <span className="menu-index">0{i + 1}</span>
                  {label}
                  <span className="menu-arrow">↗</span>
                </Link>
              </div>
            ))}
          </nav>
          <div className="menu-bottom">
            <span>DA NANG, VIET NAM · UTC+7</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GITHUB ↗
            </a>
            <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>
          </div>
        </div>
      )}
    </>
  );
}
