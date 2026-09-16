"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gallery } from "@/content/gallery";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { MotionCard } from "@/components/motion/MotionCard";
import { useModal } from "@/components/motion/useModal";

function PhotoViewer({
  initial,
  close,
}: {
  initial: number;
  close: () => void;
}) {
  const [index, setIndex] = useState(initial),
    [zoom, setZoom] = useState(1);
  const root = useRef<HTMLDivElement>(null);
  const photo = gallery[index];
  useModal(root, close);
  const step = useCallback((delta: number) => {
    setIndex((i) => (i + delta + gallery.length) % gallery.length);
    setZoom(1);
  }, []);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [step]);
  return createPortal(
    <div
      ref={root}
      className="photo-viewer"
      role="dialog"
      aria-modal="true"
      aria-label="Photo archive"
      data-lenis-prevent
    >
      <header>
        <span className="micro">
          THE ARCHIVE / {String(index + 1).padStart(2, "0")} OF 09
        </span>
        <button onClick={close} aria-label="Close photo">
          CLOSE ×
        </button>
      </header>
      <div
        className="photo-viewer-image"
        tabIndex={0}
        aria-label="Scrollable full-size photograph"
      >
        <div
          style={{
            width: `${zoom * 100}%`,
            height: `${zoom * 100}%`,
            position: "relative",
            minWidth: "100%",
            minHeight: "100%",
          }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="100vw"
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
      <div className="photo-viewer-controls">
        <button onClick={() => step(-1)} aria-label="Previous photo">
          ←
        </button>
        <div>
          <h3>{photo.title}</h3>
          <p>
            {photo.label} / {photo.year}
          </p>
        </div>
        <label>
          ZOOM{" "}
          <input
            aria-label="Photo zoom"
            type="range"
            min="1"
            max="3"
            step=".1"
            value={zoom}
            onChange={(event) => setZoom(Number(event.target.value))}
          />
        </label>
        <button onClick={() => step(1)} aria-label="Next photo">
          →
        </button>
      </div>
    </div>,
    document.body,
  );
}

export function FieldNotes() {
  const [selected, setSelected] = useState<number | null>(null);
  const close = useCallback(() => setSelected(null), []);
  return (
    <>
      <section
        id="field-notes"
        className="field-notes section-pad"
        aria-labelledby="field-notes-title"
      >
        <div className="section-label">
          <span>(08)</span>
          <span>OFF THE SCREEN. INTO THE WORLD.</span>
          <span className="label-end">2024 — 2026</span>
        </div>
        <div className="field-heading">
          <AnimatedText
            id="field-notes-title"
            text={"Not just\non paper."}
            effect="perspective"
          />
          <div className="field-heading-aside">
            <span
              className="micro"
              data-decode="THE MOMENTS BEHIND THE MILESTONES."
            >
              THE MOMENTS BEHIND THE MILESTONES.
            </span>
            <p>
              Good people.
              <br />
              Real challenges.
              <br />A few things to remember.
            </p>
          </div>
        </div>
        <div className="editorial-gallery">
          {gallery.map((photo, i) => (
            <figure
              className={`editorial-photo editorial-photo-${i}`}
              key={photo.src}
            >
              <div className="photo-drift" data-parallax={i % 2 ? "6" : "-6"}>
                <MotionCard strength={18}>
                  <button
                    className={`gallery-photo-button image-mask image-zoom ${photo.kind}`}
                    onClick={() => setSelected(i)}
                    aria-label={`View photo: ${photo.title}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 699px) 90vw, (max-width: 999px) 45vw, 55vw"
                    />
                    <span className="photo-open" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                </MotionCard>
              </div>
              <figcaption>
                <span className="micro">
                  0{i + 1} / {photo.year}
                </span>
                <h3>{photo.title}</h3>
                <span className="micro">{photo.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="gallery-end">
          <span className="micro">A RECORD OF SHOWING UP.</span>
          <AnimatedText as="p" text="More than a résumé." effect="weight" />
        </div>
      </section>
      {selected !== null && <PhotoViewer initial={selected} close={close} />}
    </>
  );
}
