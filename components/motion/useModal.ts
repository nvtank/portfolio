"use client";
import { useEffect, type RefObject } from "react";

/** Preserve page position and isolate focus while an explorer is open. */
export function useModal(
  ref: RefObject<HTMLElement | null>,
  onClose: () => void,
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const main = document.querySelector<HTMLElement>("#main-content");
    const header = document.querySelector<HTMLElement>(".site-header");
    document.body.style.overflow = "hidden";
    if (main) main.inert = true;
    if (header) header.inert = true;
    element
      .querySelector<HTMLElement>("button, a, input")
      ?.focus({ preventScroll: true });
    const keys = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const items = [
        ...element.querySelectorAll<HTMLElement>(
          'button, a[href], input, [tabindex="0"]',
        ),
      ].filter((el) => !el.hasAttribute("disabled"));
      const first = items[0],
        last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", keys);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (main) main.inert = false;
      if (header) header.inert = false;
      document.removeEventListener("keydown", keys);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [ref, onClose]);
}
