"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { entries, nextIndex, featured } from "./works";
import { Gallery } from "./Gallery";
import { Full } from "./Full";
import dynamic from "next/dynamic";
import { Notebook, Personal, type InfoView } from "./Profile";
import { PlaybackButton, usePlayback } from "./Film";
import { RepoSpotlight } from "./OpenSource";

// Keep the case catalogue, diagram metadata and Lenis off the gallery's
// critical path. Warm the chunk behind the already visible intro.
const loadCase = () => import("./CaseStudy").then((m) => m.CaseStudy);
const CaseStudy = dynamic(loadCase, { ssr: false });

type Panel = "profile" | "contact" | InfoView | null;
type Scene = { full: boolean; panel: Panel; project: number };
const initial: Scene = { full: false, panel: null, project: -1 };
const legacy: Record<string, Panel> = {
  about: "profile",
  identity: "profile",
  focus: "skills",
  approach: "skills",
  pathways: "skills",
  manifesto: "skills",
  "repository-studies": "film",
};
function readLocation(): Scene {
  const hash = location.hash.slice(1);
  const name = hash.split("/")[0];
  const project =
    name === "work" || name === "full"
      ? entries.findIndex((work) => hash === name + "/" + work.id)
      : -1;
  const full = ["full", "repositories", "index"].includes(name);
  const panel = (
    [
      "profile",
      "contact",
      "experience",
      "contributions",
      "skills",
      "awards",
      "field-notes",
      "film",
    ].includes(name)
      ? name
      : Object.hasOwn(legacy, name)
        ? legacy[name]
        : null
  ) as Panel;
  return {
    full: full || Boolean(panel && history.state?.fromFull),
    panel,
    project,
  };
}

export function Exhibition() {
  const { playing, reduced } = usePlayback();
  const [entered, setEntered] = useState(false);
  const intro = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(initial);
  const previous = useRef(initial);
  const origin = useRef<HTMLElement | null>(null);
  const direction = useRef(0);
  const flip = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const page = useRef<HTMLElement>(null);
  const swap = useRef<gsap.core.Timeline | null>(null);
  const { full, panel, project } = scene;
  const refresh = useCallback(() => {
    const next = readLocation();
    const old = previous.current;
    if (
      next.full === old.full &&
      next.panel === old.panel &&
      next.project === old.project
    )
      return;
    if (
      next.full !== old.full &&
      !old.panel &&
      !next.panel &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      swap.current?.progress(1);
      const from = page.current?.querySelectorAll(
        old.full ? ".work-list [data-flip-id]" : ".ribbon button",
      );
      const titles = Array.from(from ?? [])
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return (
            r.right > 0 &&
            r.left < innerWidth &&
            r.bottom > 0 &&
            r.top < innerHeight &&
            getComputedStyle(el).visibility !== "hidden"
          );
        })
        .map((el) => (old.full ? el : el.querySelector(".ribbon-name")!));
      if (titles.length) flip.current = Flip.getState(titles);
    }
    previous.current = next;
    setScene(next);
  }, []);
  const go = useCallback(
    (hash: string, replace = false) => {
      const state = {
        fromFull: previous.current.full,
        caseEntry:
          hash.includes("/") && (!replace || Boolean(history.state?.caseEntry)),
      };
      if (replace) history.replaceState(state, "", "#" + hash);
      else history.pushState(state, "", "#" + hash);
      refresh();
    },
    [refresh],
  );
  const close = useCallback(() => {
    if (history.state?.caseEntry) history.back();
    else go(previous.current.full ? "full" : "featured", true);
  }, [go]);
  const open = (index: number, source: HTMLElement) => {
    origin.current = source;
    direction.current = 0;
    go((full ? "full/" : "work/") + entries[index].id);
  };
  const step = (delta: number) => {
    const index = nextIndex(project, delta);
    direction.current = delta;
    go((full ? "full/" : "work/") + entries[index].id, true);
  };

  // Measure from the server-rendered intro, so hydration doesn't add a
  // second wait. The CSS clock runs even with a static reduced-motion mark.
  useLayoutEffect(() => {
    const clock = intro.current?.getAnimations()[0];
    let disposed = false;
    const finish = () => {
      if (!disposed) setEntered(true);
    };
    const timer = window.setTimeout(finish, 3000);
    const warmup = window.setTimeout(() => {
      void loadCase().catch(() => {});
    }, 1100);
    clock?.finished.then(finish, () => {});
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      window.clearTimeout(warmup);
    };
  }, []);

  useLayoutEffect(() => {
    if (!entered) return;
    gsap.registerPlugin(Flip);
    page.current!.dataset.ready = "true";
    refresh();
    window.addEventListener("hashchange", refresh);
    window.addEventListener("popstate", refresh);
    const keys = (e: KeyboardEvent) => {
      const current = previous.current;
      if (
        e.key === "Escape" &&
        current.project < 0 &&
        !document.querySelector("dialog[open]")
      ) {
        if (current.panel) {
          const contact = current.panel === "contact";
          go(current.full ? "full" : "featured");
          page.current
            ?.querySelector<HTMLButtonElement>(
              contact
                ? ".bottom > button"
                : current.panel === "contributions"
                  ? ".contribution-link"
                  : ".top > button:last-child",
            )
            ?.focus();
        } else if (current.full) go("featured");
      }
    };
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("hashchange", refresh);
      window.removeEventListener("popstate", refresh);
      window.removeEventListener("keydown", keys);
      swap.current?.kill();
    };
  }, [entered, go, refresh]);
  useLayoutEffect(() => {
    if (!flip.current) return;
    const targets = page.current!.querySelectorAll(
      full ? ".work-list [data-flip-id]" : ".ribbon-name",
    );
    swap.current = Flip.from(flip.current, {
      targets,
      duration: 0.65,
      ease: "power3.inOut",
      scale: true,
      fade: true,
    });
    flip.current = null;
  }, [full]);
  const back = full ? "full" : "featured";
  const profileOpen = panel && panel !== "contact";
  const portal = panel === "profile" || panel === "contact";
  return (
    <>
      {!entered && (
        <div className="intro" aria-hidden="true" ref={intro}>
          <div className="intro-mark">
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
      <main
        id="main-content"
        inert={!entered}
        ref={page}
        className="exhibition"
        data-view={panel ?? back}
        data-case={project >= 0 ? "open" : undefined}
        data-playing={playing ? "true" : "false"}
        data-reduced={reduced ? "true" : "false"}
      >
        <h1 className="sr-only">Nguyen Van Tuan Anh — Cloud/DevOps Engineer</h1>
        <header className="edge top label">
          <button
            onClick={() => go("featured")}
            aria-label="Nguyen Van Tuan Anh — home"
          >
            Nguyen Van Tuan Anh
          </button>
          <button onClick={() => go(profileOpen ? back : "profile")}>
            {profileOpen ? "Close" : "Profile"}
          </button>
        </header>
        <Gallery
          view={
            portal ? "portal" : panel ? "notes" : full ? "full" : "featured"
          }
          detail={project >= 0}
          open={open}
        />
        {!panel && !full && <RepoSpotlight open={open} />}
        {full && !panel && (
          <Full open={open} detail={project >= 0} film={() => go("film")} />
        )}
        {(panel === "profile" || panel === "contact") && (
          <Personal key={panel} contact={panel === "contact"} />
        )}
        {panel && panel !== "profile" && panel !== "contact" && (
          <Notebook view={panel} key={panel} />
        )}
        <footer className="edge bottom label">
          <nav aria-label="Project views">
            <button
              aria-current={!full && !panel ? "page" : undefined}
              onClick={() => go("featured")}
            >
              Featured
            </button>
            <span aria-hidden="true">/</span>
            <button
              aria-current={full && !panel ? "page" : undefined}
              onClick={() => go("full")}
            >
              Full
            </button>
            <span aria-hidden="true">/</span>
            <button
              className="contribution-link"
              aria-label="Contributions"
              aria-current={panel === "contributions" ? "page" : undefined}
              onClick={() =>
                go(panel === "contributions" ? back : "contributions")
              }
            >
              <b>Contributions</b>
              <i>OSS</i>
            </button>
            <PlaybackButton />
          </nav>
          <button onClick={() => go(panel === "contact" ? back : "contact")}>
            {panel === "contact" ? "Close" : "Contact"}
          </button>
        </footer>
        {project >= 0 &&
          createPortal(
            <CaseStudy
              index={project}
              direction={direction.current}
              origin={origin.current}
              close={close}
              step={step}
            />,
            document.body,
          )}
      </main>
      <noscript>
        <nav className="no-js">
          {featured.map((work) => (
            <a key={work.id} href={work.href}>
              {work.name}
            </a>
          ))}
        </nav>
      </noscript>
    </>
  );
}
