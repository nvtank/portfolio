"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
} from "react";

type MenuItem = { label: string; href: string; ariaLabel?: string };
type SocialItem = { label: string; href: string };

type StaggeredMenuProps = {
  open: boolean;
  onClose: () => void;
  items: MenuItem[];
  socialItems?: SocialItem[];
  position?: "left" | "right";
  colors?: string[];
  accentColor?: string;
  displayItemNumbering?: boolean;
  displaySocials?: boolean;
  id?: string;
};

type GsapApi = Awaited<
  ReturnType<typeof import("@/lib/animation").registerGsap>
>["gsap"];

type Timeline = ReturnType<GsapApi["timeline"]>;
type Tween = ReturnType<GsapApi["to"]>;

/**
 * React Bits StaggeredMenu, rewritten as a controlled panel: the site header already owns
 * the brand, the reading progress and the hide-on-scroll behaviour, so this contributes
 * only the sliding colour layers and the staggered item entrance.
 */
export function StaggeredMenu({
  open,
  onClose,
  items,
  socialItems = [],
  position = "right",
  colors = ["#12372a", "#2d6a4f"],
  accentColor = "#f2b84b",
  displayItemNumbering = true,
  displaySocials = true,
  id = "staggered-menu-panel",
}: StaggeredMenuProps) {
  const panelRef = useRef<HTMLElement>(null);
  const preLayersRef = useRef<HTMLDivElement>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);
  const gsapRef = useRef<GsapApi | null>(null);
  const openTlRef = useRef<Timeline | null>(null);
  const closeTweenRef = useRef<Tween | null>(null);
  const readyRef = useRef(false);

  const closedClip =
    position === "left" ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";

  // Park the panel and its colour layers off-screen before the first paint.
  useLayoutEffect(() => {
    let cancelled = false;
    void import("@/lib/animation").then(({ registerGsap }) => {
      if (cancelled) return;
      const { gsap } = registerGsap();
      gsapRef.current = gsap;
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      if (!panel) return;

      const preLayers = preContainer
        ? Array.from(preContainer.querySelectorAll<HTMLElement>(".sm-prelayer"))
        : [];
      preLayerElsRef.current = preLayers;

      gsap.set([panel, ...preLayers], {
        clipPath: closedClip,
        opacity: 1,
      });
      if (preContainer) gsap.set(preContainer, { opacity: 1 });
      readyRef.current = true;
    });
    return () => {
      cancelled = true;
    };
  }, [closedClip]);

  const playOpen = useCallback(() => {
    const gsap = gsapRef.current;
    const panel = panelRef.current;
    if (!gsap || !panel) return;

    openTlRef.current?.kill();
    closeTweenRef.current?.kill();
    closeTweenRef.current = null;

    const layers = preLayerElsRef.current;
    const itemEls = Array.from(
      panel.querySelectorAll<HTMLElement>(".sm-panel-itemLabel"),
    );
    const numberEls = Array.from(
      panel.querySelectorAll<HTMLElement>(
        ".sm-panel-list[data-numbering] .sm-panel-item",
      ),
    );
    const socialTitle = panel.querySelector<HTMLElement>(".sm-socials-title");
    const socialLinks = Array.from(
      panel.querySelectorAll<HTMLElement>(".sm-socials-link"),
    );

    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    if (numberEls.length) gsap.set(numberEls, { "--sm-num-opacity": 0 });
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

    const tl = gsap.timeline();

    layers.forEach((layer, i) => {
      tl.fromTo(
        layer,
        { clipPath: closedClip },
        {
          clipPath: "inset(0 0% 0 0%)",
          duration: 0.5,
          ease: "power4.out",
        },
        i * 0.07,
      );
    });

    const lastTime = layers.length ? (layers.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layers.length ? 0.08 : 0);
    const panelDuration = 0.65;
    tl.fromTo(
      panel,
      { clipPath: closedClip },
      {
        clipPath: "inset(0 0% 0 0%)",
        duration: panelDuration,
        ease: "power4.out",
      },
      panelInsertTime,
    );

    if (itemEls.length) {
      const itemsStart = panelInsertTime + panelDuration * 0.15;
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 1,
          ease: "power4.out",
          stagger: { each: 0.1, from: "start" },
        },
        itemsStart,
      );
      if (numberEls.length) {
        tl.to(
          numberEls,
          {
            duration: 0.6,
            ease: "power2.out",
            "--sm-num-opacity": 1,
            stagger: { each: 0.08, from: "start" },
          },
          itemsStart + 0.1,
        );
      }
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.4;
      if (socialTitle) {
        tl.to(
          socialTitle,
          { opacity: 1, duration: 0.5, ease: "power2.out" },
          socialsStart,
        );
      }
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            stagger: { each: 0.08, from: "start" },
          },
          socialsStart + 0.04,
        );
      }
    }

    openTlRef.current = tl;
  }, [closedClip]);

  const playClose = useCallback(() => {
    const gsap = gsapRef.current;
    const panel = panelRef.current;
    if (!gsap || !panel) return;

    openTlRef.current?.kill();
    openTlRef.current = null;
    closeTweenRef.current?.kill();

    closeTweenRef.current = gsap.to([...preLayerElsRef.current, panel], {
      clipPath: closedClip,
      duration: 0.32,
      ease: "power3.in",
      overwrite: "auto",
    });
  }, [closedClip]);

  useEffect(() => {
    if (!readyRef.current && gsapRef.current === null) {
      // GSAP hasn't landed yet; the effect re-runs once `open` changes again, and the
      // panel is still parked off-screen either way.
      const timer = window.setTimeout(() => {
        if (open) playOpen();
      }, 60);
      return () => window.clearTimeout(timer);
    }
    if (open) playOpen();
    else playClose();
  }, [open, playOpen, playClose]);

  // Escape closes; body scroll is locked while the panel is up.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  const layerColors = (() => {
    const raw = colors.length ? colors.slice(0, 4) : ["#12372a", "#2d6a4f"];
    const arr = [...raw];
    if (arr.length >= 3) arr.splice(Math.floor(arr.length / 2), 1);
    return arr;
  })();

  return (
    <div
      className="staggered-menu-wrapper"
      style={{ "--sm-accent": accentColor } as CSSProperties}
      data-position={position}
      data-open={open || undefined}
    >
      <button
        type="button"
        className="sm-scrim"
        tabIndex={open ? 0 : -1}
        aria-hidden={!open}
        aria-label="Close menu"
        onClick={onClose}
      />
      <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
        {layerColors.map((color, i) => (
          <div key={i} className="sm-prelayer" style={{ background: color }} />
        ))}
      </div>

      <aside
        id={id}
        ref={panelRef}
        className="staggered-menu-panel"
        aria-hidden={!open}
      >
        <div className="sm-panel-inner">
          <div className="sm-panel-top">
            <p>Explore the ecosystem</p>
            <span>
              <i aria-hidden="true" />
              Available for new work
            </span>
          </div>
          <ul
            className="sm-panel-list"
            role="list"
            data-numbering={displayItemNumbering || undefined}
          >
            {items.map((item, idx) => (
              <li className="sm-panel-itemWrap" key={item.href}>
                <a
                  className="sm-panel-item"
                  href={item.href}
                  aria-label={item.ariaLabel}
                  data-index={idx + 1}
                  tabIndex={open ? 0 : -1}
                  onClick={onClose}
                >
                  <span className="sm-panel-itemLabel">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          {displaySocials && socialItems.length > 0 ? (
            <div className="sm-socials" aria-label="Social links">
              <h3 className="sm-socials-title">Elsewhere</h3>
              <ul className="sm-socials-list" role="list">
                {socialItems.map((social) => (
                  <li key={social.href} className="sm-socials-item">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="sm-socials-link"
                      tabIndex={open ? 0 : -1}
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </aside>
    </div>
  );
}

export default StaggeredMenu;
