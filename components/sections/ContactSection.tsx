"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { copy } from "@/content/i18n";
import { profile } from "@/content/site";
import { LeafIcon } from "@/components/ui/Icons";
import { SocialLinks } from "@/components/ui/SocialLinks";

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

function FlyingBird({ flying, ariaLabel }: { flying: boolean; ariaLabel: string }) {
  return (
    <svg className={`contact-bird${flying ? " is-flying" : ""}`} viewBox="0 0 130 80" role="img" aria-label={ariaLabel}>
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

export function ContactSection() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState("");
  const [birdFlying, setBirdFlying] = useState(false);
  const { language } = useLanguage();
  const content = copy[language].contact;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    if (company) return;

    const nextErrors: FormErrors = {};
    if (name.length < 2) nextErrors.name = content.nameError;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = content.emailError;
    if (message.length < 12) nextErrors.message = content.messageError;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus(content.invalid);
      return;
    }

    const subject = encodeURIComponent(`${content.subject} ${name}`);
    const body = encodeURIComponent(`${content.greeting}\n\n${message}\n\n— ${name}\n${email}`);
    setStatus(content.ready);
    setBirdFlying(true);
    window.setTimeout(() => setBirdFlying(false), 2400);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-sun" aria-hidden="true" />
      <svg className="contact-silhouette" viewBox="0 0 1600 470" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 470V322c142-87 274-80 398-8 122 70 229 67 347-9 165-107 292-81 425 21 125 96 265 79 430-28v172Z" fill="#0a271d" />
        <path d="M0 470V397c188-43 356 6 524-21 178-29 337 22 521-10 199-35 367 14 555-12v116Z" fill="#061b14" />
      </svg>
      <div className="contact-branch" aria-hidden="true">
        <span />
        <i />
        <i />
        <i />
      </div>
      <FlyingBird flying={birdFlying} ariaLabel={content.birdAria} />
      <div className="contact-layout section-shell">
        <div className="contact-copy">
          <p className="eyebrow">
            <span aria-hidden="true">✦</span> {content.eyebrow}
          </p>
          <h2 id="contact-title">{content.title}</h2>
          <p>{content.intro}</p>
          <SocialLinks className="social-seeds" ariaLabel={content.channelsAria} labeled />
        </div>
        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="name">{content.name}</label>
            <input id="name" name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
            {errors.name ? <span id="name-error" className="field-error">{errors.name}</span> : null}
          </div>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
            {errors.email ? <span id="email-error" className="field-error">{errors.email}</span> : null}
          </div>
          <div className="form-field form-field--full">
            <label htmlFor="message">{content.message}</label>
            <textarea id="message" name="message" rows={5} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />
            {errors.message ? <span id="message-error" className="field-error">{errors.message}</span> : null}
          </div>
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <button className="button button--sunrise" type="submit">
            {content.submit} <span aria-hidden="true">↗</span>
          </button>
          <p className="form-status" role="status" aria-live="polite">{status}</p>
        </form>
      </div>
      <footer className="site-footer section-shell">
        <p>© {new Date().getFullYear()} Nguyen Van Tuan Anh · {content.footer}</p>
        <Link href="#hero" className="back-to-top" aria-label={content.backToTop}>
          <LeafIcon />
        </Link>
      </footer>
    </section>
  );
}
