"use client";

import { useCallback, useMemo, useState } from "react";
import { copy } from "@/content/i18n";
import { focusTracks } from "@/content/site";
import { GradualBlur } from "@/components/reactbits/GradualBlur";
import { OptionWheel } from "@/components/reactbits/OptionWheel";
import { SplitText } from "@/components/reactbits/SplitText";
import { LeafIcon } from "@/components/ui/Icons";

/**
 * The four working tracks, picked from a wheel. The wheel owns the selection; the panel
 * beside it is plain markup, so the whole section still reads without JavaScript motion.
 */
export function FocusSection() {
  const content = copy.focus;
  const [activeIndex, setActiveIndex] = useState(0);
  const labels = useMemo(() => focusTracks.map((track) => track.label), []);
  const active = focusTracks[activeIndex];

  const handleChange = useCallback(
    (index: number) => setActiveIndex(index),
    [],
  );

  return (
    <section id="focus" className="focus-section" aria-labelledby="focus-title">
      <div className="focus-glow" aria-hidden="true" />

      <div className="section-shell">
        <header className="section-heading section-heading--light">
          <p className="eyebrow" data-reveal>
            <span aria-hidden="true">✦</span> {content.eyebrow}
          </p>
          <SplitText
            id="focus-title"
            tag="h2"
            text={content.title}
            className="focus-title"
            splitType="chars"
            delay={26}
            duration={0.86}
            from={{ opacity: 0, y: 42, rotate: 3 }}
            to={{ opacity: 1, y: 0, rotate: 0 }}
            threshold={0.12}
            textAlign="left"
          />
          <SplitText
            tag="p"
            text={content.intro}
            className="section-intro section-intro-split"
            splitType="words"
            delay={11}
            duration={0.62}
            from={{ opacity: 0, y: 16 }}
            to={{ opacity: 1, y: 0 }}
            textAlign="left"
          />
        </header>

        <div className="focus-layout">
          <div className="focus-wheel-shell" data-reveal="left">
            <OptionWheel
              items={labels}
              defaultSelected={0}
              onChange={handleChange}
              textColor="rgba(216, 243, 220, 0.42)"
              activeColor="#ffd980"
              side="left"
              fontSize={2.6}
              spacing={1.5}
              curve={1.1}
              tilt={8}
              blur={1.6}
              fade={0.3}
              minOpacity={0.12}
              smoothing={190}
              inset={24}
            />
            <GradualBlur
              position="top"
              height="6rem"
              strength={2}
              divCount={5}
              curve="bezier"
            />
            <GradualBlur
              position="bottom"
              height="6rem"
              strength={2}
              divCount={5}
              curve="bezier"
            />
            <p className="focus-hint" aria-hidden="true">
              {content.wheelHint}
            </p>
          </div>

          <article
            className="focus-detail"
            aria-live="polite"
            data-reveal="right"
            data-reveal-order="1"
          >
            <p className="focus-detail-label">
              {content.trackLabel} {String(activeIndex + 1).padStart(2, "0")} ·{" "}
              {active.label}
            </p>
            <h3>{active.title}</h3>
            <p className="focus-detail-summary">{active.summary}</p>
            <ul className="focus-points">
              {active.points.map((point) => (
                <li key={point}>
                  <span aria-hidden="true">
                    <LeafIcon />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="focus-stack-label">{content.stackLabel}</p>
            <span className="focus-stack">
              {active.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}
