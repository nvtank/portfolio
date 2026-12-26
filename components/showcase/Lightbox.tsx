import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string; title: string };

export function Lightbox({
  photos,
  index,
  label,
  close,
}: {
  photos: readonly Photo[];
  index: number;
  label: string;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(index);
  const [zoom, setZoom] = useState(1);
  const photo = photos[at];
  function next(step: number) {
    setAt((i) => (i + step + photos.length) % photos.length);
    setZoom(1);
  }
  useLayoutEffect(() => {
    const el = dialog.current!;
    const previous = document.activeElement as HTMLElement;
    el.showModal();
    return () => {
      el.close();
      previous?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      className="lightbox"
      ref={dialog}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => {
        // A case study underneath also listens for the arrow keys.
        e.stopPropagation();
        if (e.target instanceof HTMLInputElement) return;
        if (e.key === "ArrowRight") next(1);
        if (e.key === "ArrowLeft") next(-1);
      }}
    >
      <button
        className="case-close disk"
        onClick={close}
        aria-label="Close photo"
      >
        ×
      </button>
      <div className="zoom-area">
        <div style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
          <Image
            src={photo.src}
            alt={photo.alt}
            unoptimized
            fill
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
      <div className="photo-bar">
        <button onClick={() => next(-1)} aria-label="Previous photo">
          ←
        </button>
        <span>{photo.title}</span>
        <input
          type="range"
          aria-label="Photo zoom"
          min="1"
          max="3"
          step=".1"
          value={zoom}
          onChange={(e) => setZoom(+e.target.value)}
        />
        <button onClick={() => next(1)} aria-label="Next photo">
          →
        </button>
      </div>
    </dialog>
  );
}
