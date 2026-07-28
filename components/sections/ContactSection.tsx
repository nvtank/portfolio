"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { copy } from "@/content/i18n";
import { profile } from "@/content/site";
import {
  ArrowUpRightIcon,
  CloudIcon,
  LeafIcon,
  MailIcon,
  ShieldIcon,
} from "@/components/ui/Icons";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SplitText } from "@/components/reactbits/SplitText";

const content = copy.contact;

function FlyingBird({ flying }: { flying: boolean }) {
  return (
    <svg
      className={`contact-bird${flying ? " is-flying" : ""}`}
      viewBox="0 0 130 80"
      role="img"
      aria-label={content.birdAria}
    >
      <g className="bird-wings">
        <path d="M65 43C48 10 20 9 5 20c21 3 28 17 35 33Z" fill="#fff8e7" />
        <path d="M65 43c19-28 45-27 60-15-21 1-30 13-38 29Z" fill="#d8f3dc" />
      </g>
      <path d="M42 48c13-16 34-18 50 1-10 19-37 20-50-1Z" fill="#f2b84b" />
      <path d="m90 47 21 7-20 7Z" fill="#ec8f5e" />
      <circle cx="82" cy="44" r="3" fill="#12372a" />
    </svg>
  );
}

const FACTS = [
  {
    icon: <ShieldIcon />,
    label: content.statusLabel,
    value: content.statusValue,
    note: content.statusNote,
    live: true,
  },
  {
    icon: <CloudIcon />,
    label: content.locationLabel,
    value: content.locationValue,
    note: content.locationNote,
    live: false,
  },
  {
    icon: <LeafIcon />,
    label: content.focusLabel,
    value: content.focusValue,
    note: content.focusNote,
    live: false,
  },
];

/**
 * Replaces the old mailto form. A form that just hands off to `mailto:` adds friction
 * without adding a channel, so this surfaces the address itself: one click to copy,
 * one to open a mail client, plus the logistics people actually ask about.
 */
export function ContactSection() {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const [birdFlying, setBirdFlying] = useState(false);
  const resetRef = useRef(0);
  const birdRef = useRef(0);

  useEffect(
    () => () => {
      window.clearTimeout(resetRef.current);
      window.clearTimeout(birdRef.current);
    },
    [],
  );

  async function handleCopy() {
    window.clearTimeout(resetRef.current);
    window.clearTimeout(birdRef.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("done");
      setBirdFlying(true);
      birdRef.current = window.setTimeout(() => setBirdFlying(false), 2400);
    } catch {
      // Clipboard is blocked without a secure context or permission — tell them, don't fail silently.
      setCopied("failed");
    }
    resetRef.current = window.setTimeout(() => setCopied("idle"), 2600);
  }

  const copyLabel =
    copied === "done"
      ? content.copiedEmail
      : copied === "failed"
        ? content.copyFailed
        : content.copyEmail;

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="contact-sun" aria-hidden="true" />
      <svg
        className="contact-silhouette"
        viewBox="0 0 1600 470"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 470V322c142-87 274-80 398-8 122 70 229 67 347-9 165-107 292-81 425 21 125 96 265 79 430-28v172Z"
          fill="#0a271d"
        />
        <path
          d="M0 470V397c188-43 356 6 524-21 178-29 337 22 521-10 199-35 367 14 555-12v116Z"
          fill="#061b14"
        />
      </svg>
      <div className="contact-branch" aria-hidden="true">
        <span />
        <i />
        <i />
        <i />
      </div>
      <FlyingBird flying={birdFlying} />

      <div className="contact-layout section-shell">
        <div className="contact-copy">
          <p className="eyebrow" data-reveal>
            <span aria-hidden="true">✦</span> {content.eyebrow}
          </p>
          <SplitText
            id="contact-title"
            tag="h2"
            text={content.title}
            splitType="chars"
            delay={20}
            duration={0.82}
            from={{ opacity: 0, y: 38, rotate: 2 }}
            to={{ opacity: 1, y: 0, rotate: 0 }}
            threshold={0.12}
            textAlign="left"
          />
          <SplitText
            tag="p"
            text={content.intro}
            className="contact-intro-split"
            splitType="words"
            delay={11}
            duration={0.62}
            from={{ opacity: 0, y: 16 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            textAlign="left"
          />
          <SocialLinks
            className="social-seeds"
            ariaLabel={content.channelsAria}
            labeled
          />
        </div>

        <div className="contact-panel">
          <div className="contact-card" data-reveal="left">
            <span className="contact-card-icon" aria-hidden="true">
              <MailIcon />
            </span>
            <p className="contact-card-label">{content.emailLabel}</p>
            <a className="contact-card-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact-card-actions">
              <button
                type="button"
                className="button button--sunrise"
                onClick={handleCopy}
                data-state={copied}
              >
                {copyLabel}
              </button>
              <a
                className="button button--ghost-light"
                href={`mailto:${profile.email}`}
              >
                {content.writeEmail} <ArrowUpRightIcon />
              </a>
            </div>
            <p className="contact-card-status" role="status" aria-live="polite">
              {copied === "idle" ? "" : copyLabel}
            </p>
          </div>

          <ul className="contact-facts">
            {FACTS.map((fact, index) => (
              <li
                key={fact.label}
                data-reveal="right"
                data-reveal-order={index + 1}
              >
                <span className="contact-fact-icon" aria-hidden="true">
                  {fact.icon}
                </span>
                <span className="contact-fact-body">
                  <small>{fact.label}</small>
                  <strong>
                    {fact.live ? (
                      <span className="contact-fact-dot" aria-hidden="true" />
                    ) : null}
                    {fact.value}
                  </strong>
                  <em>{fact.note}</em>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="site-footer section-shell" data-reveal>
        <p>
          © {new Date().getFullYear()} Nguyen Van Tuan Anh · {content.footer}
        </p>
        <Link
          href="#hero"
          className="back-to-top"
          aria-label={content.backToTop}
        >
          <LeafIcon />
        </Link>
      </footer>
    </section>
  );
}
