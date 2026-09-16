"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reelRepositories } from "@/content/repositories";
import { AnimatedText } from "@/components/motion/AnimatedText";

/** A separate set of repository studies keeps the archive photographs in one place. */
export function RepositoryReel() {
  const root = useRef<HTMLElement>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    caption = useRef<HTMLSpanElement>(null),
    source = useRef<HTMLAnchorElement>(null),
    video = useRef<HTMLVideoElement>(null),
    progress = useRef(0);
  const [mode, setMode] = useState<"photos" | "film">("photos");
  const [filmReady, setFilmReady] = useState(false);
  const seekFilm = useCallback(() => {
    const element = video.current;
    if (!element || !Number.isFinite(element.duration) || element.seeking)
      return;
    const target = Math.min(
      element.duration - 0.04,
      progress.current * element.duration,
    );
    if (Math.abs(element.currentTime - target) > 1 / 24)
      element.currentTime = Math.max(0, target);
  }, []);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    let disposed = false;
    media.add(
      "(min-width: 1000px) and (prefers-reduced-motion: no-preference)",
      () => {
        const surface = canvas.current;
        const context = surface?.getContext("2d");
        if (!surface || !context) return;
        const frames = reelRepositories.map((photo) => {
          const image = new window.Image();
          image.src = photo.cover;
          return image;
        });
        const state = { frame: 0 };
        const draw = () => {
          progress.current = state.frame / (frames.length - 1);
          seekFilm();
          const width = surface.clientWidth,
            height = surface.clientHeight,
            dpr = Math.min(devicePixelRatio, 2);
          if (
            surface.width !== Math.round(width * dpr) ||
            surface.height !== Math.round(height * dpr)
          ) {
            surface.width = Math.round(width * dpr);
            surface.height = Math.round(height * dpr);
          }
          context.setTransform(dpr, 0, 0, dpr, 0, 0);
          context.clearRect(0, 0, width, height);
          context.fillStyle = "#25241f";
          context.fillRect(0, 0, width, height);
          const index = Math.min(Math.floor(state.frame), frames.length - 1),
            mix = state.frame - index;
          const paint = (
            image: HTMLImageElement,
            alpha: number,
            scale: number,
          ) => {
            if (!image.complete || !image.naturalWidth) return;
            const fit =
              Math.min(
                width / image.naturalWidth,
                height / image.naturalHeight,
              ) * scale;
            const w = image.naturalWidth * fit,
              h = image.naturalHeight * fit;
            context.globalAlpha = alpha;
            context.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
          };
          paint(frames[index], 1, 1 + mix * 0.06);
          if (index < frames.length - 1)
            paint(frames[index + 1], mix, 1.06 - mix * 0.06);
          context.globalAlpha = 1;
          if (source.current)
            source.current.href = reelRepositories[index].href;
          if (caption.current)
            caption.current.textContent = `${String(index + 1).padStart(2, "0")} / ${String(reelRepositories.length).padStart(2, "0")} — ${reelRepositories[index].title}`;
        };
        frames.forEach((image) => {
          image.onload = () => {
            if (!disposed) draw();
          };
        });
        const tween = gsap.to(state, {
          frame: frames.length - 1,
          ease: "none",
          onUpdate: draw,
          scrollTrigger: {
            trigger: root.current,
            start: "top 88px",
            end: "+=2200",
            scrub: 0.7,
            pin: true,
            refreshPriority: 1,
            onRefresh: draw,
          },
        });
        draw();
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          frames.forEach((image) => {
            image.onload = null;
          });
        };
      },
    );
    return () => {
      disposed = true;
      media.revert();
    };
  }, [seekFilm]);
  return (
    <section
      id="repository-studies"
      className="memory-reel repository-reel"
      ref={root}
      aria-label="A scroll-controlled sequence of six additional GitHub repositories"
    >
      <div className="reel-title">
        <div className="reel-switch">
          <span className="micro">SIX REPOSITORIES / SCROLL TO EXPLORE</span>
          <div role="group" aria-label="Repository study view">
            <button
              aria-pressed={mode === "photos"}
              onClick={() => setMode("photos")}
            >
              STUDIES
            </button>
            <button
              aria-pressed={mode === "film"}
              onClick={() => setMode("film")}
            >
              PROJECT FILM
            </button>
          </div>
        </div>
        <AnimatedText text={"SIX MORE.\nDIRECTIONS."} effect="stretch" />
      </div>
      <figure className="reel-screen">
        <Image
          className="reel-fallback"
          src={reelRepositories[0].cover}
          alt={`Editorial cover for ${reelRepositories[0].title}`}
          fill
          sizes="80vw"
        />
        <canvas ref={canvas} aria-hidden="true" />
        <video
          ref={video}
          className={mode === "film" && filmReady ? "film-is-visible" : ""}
          src={mode === "film" ? "/films/repository-studies.mp4" : undefined}
          preload="metadata"
          muted
          playsInline
          aria-label="A graphical film about six GitHub repositories, controlled by scrolling"
          onLoadedData={() => {
            setFilmReady(true);
            seekFilm();
          }}
          onSeeked={seekFilm}
          onError={() => {
            setMode("photos");
            setFilmReady(false);
          }}
        />
        <figcaption ref={caption} className="micro">
          01 / 06 — {reelRepositories[0].title}
        </figcaption>
        <a
          ref={source}
          className="reel-source micro"
          href={reelRepositories[0].href}
          target="_blank"
          rel="noreferrer"
        >
          VIEW REPOSITORY ↗
        </a>
      </figure>
      <div className="reel-ruler" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </section>
  );
}
