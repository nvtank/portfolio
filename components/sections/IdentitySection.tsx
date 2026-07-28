"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { copy } from "@/content/i18n";
import { profile } from "@/content/site";
import { buildBandTexture, buildCardFaces } from "@/lib/card-texture";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { LightPillar } from "@/components/reactbits/LightPillar";
import { SplitText } from "@/components/reactbits/SplitText";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ArrowUpRightIcon, MailIcon } from "@/components/ui/Icons";

const Lanyard = dynamic(() => import("@/components/reactbits/Lanyard"), {
  ssr: false,
  loading: () => <div className="lanyard-placeholder" aria-hidden="true" />,
});

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

/**
 * A physical-feeling introduction: the badge hangs from a rope, obeys gravity, and can be
 * dragged around. Both faces are painted at runtime from the profile data, so nothing here
 * duplicates the name and role as baked artwork.
 */
export function IdentitySection() {
  const content = copy.identity;
  const reducedMotion = useReducedMotion();
  const [faces, setFaces] = useState<{ front: string; back: string } | null>(
    null,
  );
  const [band, setBand] = useState<string | null>(null);
  const [supportsBadge, setSupportsBadge] = useState(false);

  useEffect(() => {
    const memory = (navigator as NavigatorWithMemory).deviceMemory ?? 8;
    const threads = navigator.hardwareConcurrency ?? 8;
    const canvas = document.createElement("canvas");
    const hasWebgl = Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl"),
    );
    setSupportsBadge(
      !reducedMotion &&
        window.innerWidth >= 768 &&
        memory >= 4 &&
        threads >= 4 &&
        hasWebgl,
    );
  }, [reducedMotion]);

  useEffect(() => {
    if (!supportsBadge) return;
    let cancelled = false;
    setBand(buildBandTexture("NVTANK"));
    void buildCardFaces({
      name: content.cardName,
      role: content.cardRole,
      location: profile.location,
      handle: "github.com/nvtank",
      email: profile.email,
      tagline: content.cardTagline,
      portrait: "/portrait.jpg",
    }).then((result) => {
      if (!cancelled && result) setFaces(result);
    });
    return () => {
      cancelled = true;
    };
  }, [supportsBadge, content.cardName, content.cardRole, content.cardTagline]);

  return (
    <section
      id="identity"
      className="identity-section"
      aria-labelledby="identity-title"
    >
      <div className="identity-pillar" aria-hidden="true">
        <LightPillar
          topColor="#1b4d3a"
          bottomColor="#95d5b2"
          intensity={0.85}
          rotationSpeed={0.22}
          glowAmount={0.0022}
          pillarWidth={3.4}
          pillarHeight={0.38}
          noiseIntensity={0.45}
          pillarRotation={16}
          quality="medium"
          mixBlendMode="screen"
        />
      </div>

      <div className="section-shell identity-layout">
        <div className="identity-copy">
          <p className="eyebrow" data-reveal>
            <span aria-hidden="true">✦</span> {content.eyebrow}
          </p>
          <h2 id="identity-title">
            <span className="sr-only">{content.title}</span>
            <SplitText
              text={content.title}
              tag="span"
              className="identity-title-split"
              splitType="chars"
              delay={26}
              duration={0.9}
              from={{ opacity: 0, y: 44, rotate: 4 }}
              to={{ opacity: 1, y: 0, rotate: 0 }}
              threshold={0.2}
              rootMargin="-60px"
              textAlign="left"
            />
          </h2>
          <SplitText
            tag="p"
            text={content.intro}
            className="section-intro section-intro-split"
            splitType="words"
            delay={11}
            duration={0.62}
            from={{ opacity: 0, y: 16 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-40px"
            textAlign="left"
          />

          <ul className="identity-facts">
            <li data-reveal data-reveal-order="1">
              <small>{content.directionLabel}</small>
              <strong>{content.directionValue}</strong>
            </li>
            <li data-reveal data-reveal-order="2">
              <small>{content.exploringLabel}</small>
              <strong>{content.exploringValue}</strong>
            </li>
            <li data-reveal data-reveal-order="3">
              <small>{content.interestsLabel}</small>
              <strong>{content.interestsValue}</strong>
            </li>
          </ul>

          <div className="identity-actions" data-reveal data-reveal-order="4">
            <a
              className="button button--sunrise"
              href={`mailto:${profile.email}`}
            >
              <MailIcon /> {profile.email}
            </a>
            <a
              className="button button--ghost-light"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRightIcon />
            </a>
          </div>

          <SocialLinks className="identity-socials" ariaLabel="Social links" />
        </div>

        <div className="identity-stage" data-reveal="right">
          {supportsBadge && faces ? (
            <>
              <Lanyard
                position={[0, 0, 22]}
                gravity={[0, -40, 0]}
                frontImage={faces.front}
                backImage={faces.back}
                bandImage={band}
                imageFit="cover"
                lanyardWidth={1.1}
                cardScale={3.5}
              />
              <p className="identity-hint" aria-hidden="true">
                {content.hint}
              </p>
            </>
          ) : (
            /* No WebGL, a small screen, or reduced motion: a flat badge with the same
               information, so the section never renders as an empty stage. */
            <div className="identity-card-static">
              <span className="identity-card-portrait">
                {/* Decorative: the hero already carries the described portrait, and the
                    name and role are spelled out directly below this one. */}
                <Image
                  src="/portrait.jpg"
                  width={200}
                  height={200}
                  sizes="120px"
                  alt=""
                />
              </span>
              <strong>{content.cardName}</strong>
              <small>{content.cardRole}</small>
              <em>{profile.location}</em>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
