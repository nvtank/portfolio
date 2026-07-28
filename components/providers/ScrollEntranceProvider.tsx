"use client";

import { useEffect, type ReactNode } from "react";

const REVEAL_SELECTOR = "[data-reveal]";

/**
 * One entrance language for the whole site. Components opt in with `data-reveal`;
 * this observer also picks up sections that are mounted lazily after hydration.
 */
export function ScrollEntranceProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | null = null;
    let mutations: MutationObserver | null = null;
    let observed = new WeakSet<Element>();

    const reset = () => {
      observer?.disconnect();
      mutations?.disconnect();
      observer = null;
      mutations = null;
      observed = new WeakSet<Element>();
      root.classList.remove("reveal-ready");
      document.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
        element.classList.remove("is-revealed");
        element.removeAttribute("data-revealed");
      });
    };

    const start = () => {
      reset();
      if (motionQuery.matches) return;

      root.classList.add("reveal-ready");
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-revealed");
            entry.target.setAttribute("data-revealed", "true");
            observer?.unobserve(entry.target);
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -8% 0px",
        },
      );

      const observeWithin = (node: ParentNode) => {
        const candidates: Element[] = [];
        if (node instanceof Element && node.matches(REVEAL_SELECTOR)) {
          candidates.push(node);
        }
        candidates.push(...node.querySelectorAll(REVEAL_SELECTOR));

        candidates.forEach((element) => {
          if (observed.has(element)) return;
          observed.add(element);
          observer?.observe(element);
        });
      };

      observeWithin(document);
      mutations = new MutationObserver((records) => {
        records.forEach((record) => {
          record.addedNodes.forEach((node) => {
            if (node instanceof Element) observeWithin(node);
          });
        });
      });
      mutations.observe(document.body, { childList: true, subtree: true });
    };

    start();
    motionQuery.addEventListener("change", start);

    return () => {
      motionQuery.removeEventListener("change", start);
      reset();
    };
  }, []);

  return children;
}
