"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

const swatches = [
  { name: "Forest 950", value: "#061B14", className: "swatch-forest-950" },
  { name: "Forest 800", value: "#12372A", className: "swatch-forest-800" },
  { name: "Forest 600", value: "#2D6A4F", className: "swatch-forest-600" },
  { name: "Forest 300", value: "#95D5B2", className: "swatch-forest-300" },
  { name: "Cream", value: "#FFF8E7", className: "swatch-cream" },
  { name: "Sun Gold", value: "#F2B84B", className: "swatch-gold" },
] as const;

const designCopy = {
  vi: {
    eyebrow: "Nền tảng sống",
    title: "Design system của một hệ sinh thái số.",
    intro: "Màu của rừng, nhịp của dòng dữ liệu và typography có chất biên tập — được gom thành một nền tảng có thể kiểm tra, tái sử dụng và mở rộng.",
    back: "Về portfolio",
    contrast: "Các cặp màu đã kiểm tra contrast",
    display: "Ý tưởng cần đủ đất để lớn.",
    sans: "Rõ ràng trong cấu trúc, ấm áp trong cách kể.",
    primary: "Hành động chính",
    forest: "Hành động forest",
    quiet: "Hành động nhẹ",
    gradient: "Lớn lên có chủ đích.",
  },
  en: {
    eyebrow: "Living foundations",
    title: "A design system for a digital ecosystem.",
    intro: "Forest color, the rhythm of data, and editorial typography come together as a foundation that can be tested, reused, and extended.",
    back: "Back to portfolio",
    contrast: "Color pairs checked for contrast",
    display: "Ideas need room to grow.",
    sans: "Clear in structure, warm in expression.",
    primary: "Primary action",
    forest: "Forest action",
    quiet: "Quiet action",
    gradient: "Grow with intention.",
  },
} as const;

export function DesignSystemContent() {
  const { language } = useLanguage();
  const content = designCopy[language];

  return (
    <main id="main-content" className="design-system-page">
      <header className="design-system-hero section-shell">
        <p className="eyebrow">
          <span aria-hidden="true">✦</span> {content.eyebrow}
        </p>
        <h1>{content.title}</h1>
        <p>{content.intro}</p>
        <Link className="button button--forest" href="/">
          {content.back} <ArrowUpRightIcon />
        </Link>
      </header>

      <section className="ds-section section-shell" aria-labelledby="palette-title">
        <div className="ds-title">
          <span>01</span>
          <h2 id="palette-title">Color ecology</h2>
        </div>
        <div className="swatch-grid">
          {swatches.map((swatch) => (
            <article key={swatch.name} className={`swatch ${swatch.className}`}>
              <span>{swatch.name}</span>
              <code>{swatch.value}</code>
            </article>
          ))}
        </div>
        <div className="contrast-grid" aria-label={content.contrast}>
          <p className="contrast-dark">Forest 950 / Cream <strong>AAA</strong></p>
          <p className="contrast-light">Cream / Forest 800 <strong>AAA</strong></p>
          <p className="contrast-gold">Sun Gold / Forest 950 <strong>AA</strong></p>
        </div>
      </section>

      <section className="ds-section section-shell" aria-labelledby="type-title">
        <div className="ds-title">
          <span>02</span>
          <h2 id="type-title">Type canopy</h2>
        </div>
        <div className="type-specimens">
          <article>
            <code>Fraunces / Display</code>
            <p className="type-display">{content.display}</p>
          </article>
          <article>
            <code>Inter / Sans</code>
            <p className="type-sans">{content.sans}</p>
          </article>
          <article>
            <code>JetBrains Mono / Data</code>
            <p className="type-mono">status: growing · latency: 24ms</p>
          </article>
        </div>
      </section>

      <section className="ds-section section-shell" aria-labelledby="component-title">
        <div className="ds-title">
          <span>03</span>
          <h2 id="component-title">Interactive seeds</h2>
        </div>
        <div className="component-stage">
          <button className="button button--sunrise" type="button">
            {content.primary} <ArrowUpRightIcon />
          </button>
          <button className="button button--forest" type="button">{content.forest}</button>
          <button className="button button--outline" type="button">{content.quiet}</button>
          <p className="gradient-type">{content.gradient}</p>
        </div>
      </section>
    </main>
  );
}
