"use client";

import {
  createElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
} from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type TweenVars = Record<string, unknown>;

type SplitTextProps = {
  id?: string;
  text: string;
  className?: string;
  /** Stagger between characters, in milliseconds. */
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: "chars" | "words" | "lines" | "words,chars";
  from?: TweenVars;
  to?: TweenVars;
  threshold?: number;
  rootMargin?: string;
  textAlign?: CSSProperties["textAlign"];
  tag?: ElementType;
  onLetterAnimationComplete?: () => void;
};

type SplitHost = HTMLElement & {
  _rbsplitInstance?: { revert: () => void } | null;
};

/**
 * React Bits SplitText, adapted to this codebase: GSAP is imported lazily through
 * `registerGsap()` (same as every other animated section) and the animation is skipped
 * entirely under `prefers-reduced-motion`, where the text simply renders as-is.
 */
export function SplitText({
  id,
  text,
  className = "",
  delay = 50,
  duration = 1.25,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "center",
  tag: Tag = "p",
  onLetterAnimationComplete,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const animationCompletedRef = useRef(false);
  const onCompleteRef = useRef(onLetterAnimationComplete);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    if (document.fonts.status === "loaded") {
      setFontsLoaded(true);
      return;
    }
    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (!cancelled) setFontsLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // The call sites pass object literals; compare them by value so the effect doesn't
  // re-split the text on every render.
  const fromKey = JSON.stringify(from);
  const toKey = JSON.stringify(to);

  useLayoutEffect(() => {
    if (reducedMotion || !fontsLoaded || !text) return;
    if (animationCompletedRef.current) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;

    void import("@/lib/animation").then(({ registerGsap }) => {
      const el = ref.current as SplitHost | null;
      if (cancelled || !el) return;
      const { gsap, ScrollTrigger, SplitText: GSAPSplitText } = registerGsap();

      if (el._rbsplitInstance) {
        try {
          el._rbsplitInstance.revert();
        } catch {
          /* the split was already torn down */
        }
        el._rbsplitInstance = null;
      }

      const startPct = (1 - threshold) * 100;
      const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
      const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
      const marginUnit = marginMatch ? (marginMatch[2] ?? "px") : "px";
      const sign =
        marginValue === 0
          ? ""
          : marginValue < 0
            ? `-=${Math.abs(marginValue)}${marginUnit}`
            : `+=${marginValue}${marginUnit}`;
      const start = `top ${startPct}%${sign}`;

      let targets: Element[] | undefined;
      const assignTargets = (self: {
        chars: Element[];
        words: Element[];
        lines: Element[];
      }) => {
        if (splitType.includes("chars") && self.chars.length)
          targets = self.chars;
        if (!targets && splitType.includes("words") && self.words.length)
          targets = self.words;
        if (!targets && splitType.includes("lines") && self.lines.length)
          targets = self.lines;
        if (!targets) targets = self.chars || self.words || self.lines;
      };

      const splitInstance = GSAPSplitText.create(el, {
        type: splitType,
        smartWrap: true,
        autoSplit: splitType === "lines",
        aria: "none",
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
        reduceWhiteSpace: false,
        onSplit: (self) => {
          assignTargets(self);
          return gsap.fromTo(
            targets ?? [],
            { ...from },
            {
              ...to,
              duration,
              ease,
              stagger: delay / 1000,
              scrollTrigger: {
                trigger: el,
                start,
                once: true,
                fastScrollEnd: true,
                anticipatePin: 0.4,
              },
              onComplete: () => {
                animationCompletedRef.current = true;
                onCompleteRef.current?.();
              },
              willChange: "transform, opacity",
              force3D: true,
            },
          );
        },
      });

      el._rbsplitInstance = splitInstance;

      dispose = () => {
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger === el) trigger.kill();
        });
        try {
          splitInstance.revert();
        } catch {
          /* already reverted */
        }
        el._rbsplitInstance = null;
      };
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    text,
    delay,
    duration,
    ease,
    splitType,
    fromKey,
    toKey,
    threshold,
    rootMargin,
    fontsLoaded,
    reducedMotion,
  ]);

  // createElement rather than <Tag>: a generic ElementType in JSX position collapses the
  // prop types to `never`, and the tag is genuinely dynamic here.
  return createElement(
    Tag,
    {
      id,
      ref,
      style: {
        textAlign,
        overflow: "hidden",
        display: "inline-block",
        whiteSpace: "normal",
        wordWrap: "break-word",
        willChange: "transform, opacity",
      } satisfies CSSProperties,
      className: `split-parent ${className}`.trim(),
    },
    text,
  );
}

export default SplitText;
