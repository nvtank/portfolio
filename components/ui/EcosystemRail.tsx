"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { copy } from "@/content/i18n";
import { navigation } from "@/content/site";

export function EcosystemRail() {
  const [activeId, setActiveId] = useState("hero");
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const frameRef = useRef(0);
  const content = copy.journey;
  const items = useMemo(
    () => [
      { id: "hero", href: "/#hero", label: content.start },
      ...navigation.map((item) => ({
        id: item.href.slice(item.href.indexOf("#") + 1),
        href: item.href,
        label: item.label,
      })),
    ],
    [content.start],
  );

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (sections.length < 2) return;

    setVisible(true);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          )[0];
        if (current?.target.id) setActiveId(current.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    const updateProgress = () => {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = window.requestAnimationFrame(() => {
        const distance =
          document.documentElement.scrollHeight - window.innerHeight;
        setProgress(
          distance > 0
            ? Math.min(1, Math.max(0, window.scrollY / distance))
            : 0,
        );
        // Stay out of the way of the hero (min-height: 100svh) — only appear once it's passed.
        setRevealed(window.scrollY > window.innerHeight * 0.9);
      });
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameRef.current);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [items]);

  if (!visible) return null;

  return (
    <nav
      className={`ecosystem-rail${revealed ? " is-revealed" : ""}`}
      aria-label={content.aria}
    >
      <span className="ecosystem-rail__track" aria-hidden="true">
        <i style={{ transform: `scaleY(${progress})` }} />
      </span>
      <ol>
        {items.map((item, index) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className={activeId === item.id ? "is-active" : ""}
              aria-current={activeId === item.id ? "location" : undefined}
            >
              <span className="ecosystem-rail__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="ecosystem-rail__node" aria-hidden="true" />
              <span className="ecosystem-rail__label">{item.label}</span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
