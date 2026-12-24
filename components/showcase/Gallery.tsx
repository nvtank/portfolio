"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { featured } from "./works";
import { Film, usePlayback } from "./Film";
import { relativeSlot } from "@/lib/ribbon";
import { mountGallery, type GalleryView } from "./galleryEngine";

type Open = (index: number, source: HTMLElement) => void;
export function Gallery({
  open,
  view,
  detail,
}: {
  open: Open;
  view: GalleryView;
  detail: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const controller = useRef<ReturnType<typeof mountGallery> | null>(null);
  const { playing, reduced } = usePlayback();
  const covered = view === "full" || view === "notes";
  useLayoutEffect(() => {
    const gallery = mountGallery(root.current!);
    controller.current = gallery;
    return () => {
      gallery.destroy();
      controller.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    controller.current?.update(view, detail, playing, reduced);
  }, [view, detail, playing, reduced]);
  return (
    <div
      className="ribbon"
      ref={root}
      inert={view !== "featured"}
      role="region"
      aria-label="Featured work"
      aria-describedby="browse-tip"
    >
      <p className="sr-only" id="browse-tip">
        Scroll, drag or use the arrow keys to browse. Choose a project to see
        its details.
      </p>
      <div className="floor" aria-hidden="true">
        <div />
      </div>
      <canvas aria-hidden="true" />
      <div className="ribbon-scroll">
        <div className="ribbon-track">
          {featured.map((item, i) => (
            <button
              key={item.id}
              type="button"
              data-card={item.id}
              aria-haspopup="dialog"
              aria-label={item.name}
              style={
                {
                  "--slot": relativeSlot(i, 0, featured.length),
                } as CSSProperties
              }
              onClick={(e) => {
                if (e.detail && controller.current?.cancelClick()) return;
                open(i, e.currentTarget);
              }}
            >
              <Film
                work={item}
                priority={i === 0 || i === 1 || i === featured.length - 1}
                active={!covered && !detail}
              />
              <span className="ribbon-name" data-flip-id={item.id}>
                {item.name}
              </span>
              <span className="disk" aria-hidden="true">
                →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
