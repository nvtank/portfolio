"use client";

import Image from "next/image";
import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Work } from "./works";

const Playback = createContext({
  playing: false,
  reduced: false,
  toggle: () => {},
});
export const usePlayback = () => useContext(Playback);
export function Screening({ children }: { children: ReactNode }) {
  const [playing, play] = useState(false);
  const [reduced, reduce] = useState(false);
  useLayoutEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    const apply = () => {
      reduce(media.matches);
      play(
        !media.matches &&
          !device.connection?.saveData &&
          (device.deviceMemory ?? 8) > 2,
      );
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);
  return (
    <Playback.Provider
      value={{ playing, reduced, toggle: () => play((p) => !p) }}
    >
      {children}
    </Playback.Provider>
  );
}

export function PlaybackButton() {
  const { playing, toggle } = usePlayback();
  const label = playing ? "Pause motion" : "Play motion";
  return (
    <button
      type="button"
      onClick={toggle}
      className="playback"
      aria-label={label}
      title={label}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        aria-hidden="true"
        fill="currentColor"
      >
        <path d={playing ? "M3 2h3v12H3zM10 2h3v12h-3z" : "M4 1l10 7-10 7z"} />
      </svg>
    </button>
  );
}

export const filmPath = (work: Work, study = false) =>
  "/films/works/" + work.cover.split(".")[0] + (study ? "-study" : "");
// Share the playhead across the gallery, floating preview and modal. A given
// clip has at most one playing owner, including during history navigation.
const times = new Map<string, number>();

export function Film({
  work,
  study = false,
  reframed = false,
  active = true,
  priority = false,
  alt = "",
}: {
  work: Work;
  study?: boolean;
  reframed?: boolean;
  active?: boolean;
  priority?: boolean;
  alt?: string;
}) {
  const { playing } = usePlayback();
  const node = useRef<HTMLVideoElement>(null);
  const clock = filmPath(work, study);
  const path = reframed ? clock + "-detail" : clock;
  useLayoutEffect(() => {
    const v = node.current!;
    if (!active || !playing) return;
    let nearby = false,
      stale = false,
      started = false;
    let release: number | undefined;
    const suspend = () => {
      if (started && v.readyState >= 2 && v.currentTime > 0)
        times.set(clock, v.currentTime);
      v.pause();
      started = false;
    };
    const discard = () => {
      if (!v.hasAttribute("src")) return;
      delete v.dataset.frame;
      v.removeAttribute("src");
      v.load();
    };
    const sync = () => {
      window.clearTimeout(release);
      if (!nearby || document.hidden) {
        suspend();
        if (!nearby) release = window.setTimeout(discard, 4500);
        return;
      }
      if (stale || started || v.error) return;
      started = true;
      v.muted = true;
      if (!v.hasAttribute("src")) v.src = path + ".mp4";
      const saved = times.get(clock);
      if (saved !== undefined && Math.abs(saved - v.currentTime) > 0.08)
        v.currentTime = saved;
      v.play().catch(() => {
        if (stale || !started) return;
        delete v.dataset.frame;
        started = false;
      });
    };
    const displayed = () => {
      if (!stale && started) v.dataset.frame = "ready";
    };
    const failed = () => {
      delete v.dataset.frame;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        const stack = v.closest('.ribbon[data-layout="stack"]');
        nearby =
          entry.isIntersecting &&
          entry.intersectionRatio >= (stack ? 0.45 : 0.018);
        sync();
      },
      { threshold: [0, 0.018, 0.45] },
    );
    observer.observe(v);
    document.addEventListener("visibilitychange", sync);
    v.addEventListener("playing", displayed);
    v.addEventListener("error", failed);
    return () => {
      stale = true;
      observer.disconnect();
      window.clearTimeout(release);
      document.removeEventListener("visibilitychange", sync);
      v.removeEventListener("playing", displayed);
      v.removeEventListener("error", failed);
      suspend();
    };
  }, [active, playing, path, clock]);
  useLayoutEffect(() => {
    const v = node.current!;
    return () => {
      v.pause();
      delete v.dataset.frame;
      v.removeAttribute("src");
      v.load();
    };
  }, [path]);
  return (
    <span className="motion-cover">
      <Image
        src={path + ".webp"}
        width={1152}
        height={648}
        unoptimized
        priority={priority}
        alt={alt}
        draggable={false}
      />
      <video
        aria-hidden="true"
        ref={node}
        tabIndex={-1}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
      />
    </span>
  );
}
