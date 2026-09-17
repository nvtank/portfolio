"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { INTRO_SESSION_KEY } from "@/lib/intro-state";

const assets = [
  "/aws/eks.svg",
  "/aws/iam.svg",
  "/aws/ec2.svg",
  "/aws/dynamodb.svg",
];

export function IntroScreen({
  onReveal,
  onComplete,
}: {
  onReveal: () => void;
  onComplete: () => void;
}) {
  const root = useRef<HTMLDivElement>(null),
    counter = useRef<HTMLSpanElement>(null),
    meter = useRef<HTMLDivElement>(null),
    status = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_SESSION_KEY) === "seen";
    } catch {
      /* Continue with the intro. */
    }
    if (
      seen ||
      location.hash ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      onComplete();
      return;
    }
    let cancelled = false,
      exiting = false,
      settled = 0;
    let exitTimeline: gsap.core.Timeline | undefined;
    const beganAt = performance.now(),
      originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const background = [
      ...document.querySelectorAll<HTMLElement>(
        "#main-content, .site-header, .universe-launch",
      ),
    ];
    const previousInert = background.map((node) => node.inert);
    background.forEach((node) => {
      node.inert = true;
    });
    const skip = element.querySelector<HTMLButtonElement>("button");
    skip?.focus({ preventScroll: true });
    const context = gsap.context(() => {
      gsap.from(".intro-name-inner", {
        yPercent: 125,
        rotation: 4,
        stagger: 0.12,
        duration: 1.15,
        ease: "power4.out",
        delay: 0.12,
      });
      gsap.from(".intro-role-inner", {
        yPercent: 120,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        delay: 0.65,
      });
      gsap.from(".intro-topline, .intro-bottomline, .intro-counter", {
        opacity: 0,
        y: 15,
        duration: 0.7,
        stagger: 0.08,
        delay: 0.2,
      });
      gsap.from(".intro-service-tile", {
        y: 90,
        rotation: (i) => (i % 2 ? 35 : -30),
        scale: 0.3,
        opacity: 0,
        stagger: 0.08,
        duration: 1.15,
        ease: "back.out(1.5)",
        delay: 0.45,
      });
      gsap.to(".intro-orbit-ring", { rotation: 80, duration: 5, ease: "none" });
    }, element);
    const progress = { value: 0 };
    const update = () => {
      if (cancelled) return;
      const percentage = Math.round((++settled / (assets.length + 1)) * 100);
      gsap.to(progress, {
        value: percentage,
        duration: 0.4,
        overwrite: true,
        ease: "power2.out",
        onUpdate: () => {
          if (counter.current)
            counter.current.textContent = String(
              Math.round(progress.value),
            ).padStart(3, "0");
          meter.current?.setAttribute("aria-valuenow", String(percentage));
          meter.current?.style.setProperty(
            "--intro-progress",
            `${progress.value}%`,
          );
        },
      });
    };
    const finish = () => {
      if (!cancelled) onComplete();
    };
    const exit = () => {
      if (cancelled || exiting) return;
      exiting = true;
      if (status.current) status.current.textContent = "READY TO EXPLORE";
      exitTimeline = gsap
        .timeline({ onComplete: finish })
        .to(".intro-name-inner, .intro-role-inner", {
          yPercent: -120,
          stagger: 0.06,
          duration: 0.55,
          ease: "power3.in",
        })
        .to(
          ".intro-service-cluster, .intro-counter, .intro-topline, .intro-bottomline",
          { opacity: 0, y: -30, duration: 0.35 },
          0,
        )
        .call(
          () => {
            if (!cancelled) onReveal();
          },
          [],
          0.28,
        )
        .to(
          ".intro-curtain",
          {
            yPercent: -105,
            stagger: 0.055,
            duration: 1.05,
            ease: "power4.inOut",
          },
          0.28,
        );
    };
    let exitDelay: gsap.core.Tween | undefined;
    const imagePromises = assets.map(
      (src) =>
        new Promise<void>((resolve) => {
          const image = new window.Image();
          image.onload = image.onerror = () => {
            update();
            resolve();
          };
          image.src = src;
        }),
    );
    Promise.allSettled([
      document.fonts.ready.then(update),
      ...imagePromises,
    ]).then(() => {
      if (!cancelled)
        exitDelay = gsap.delayedCall(
          Math.max(0, 2 - (performance.now() - beganAt) / 1000),
          exit,
        );
    });
    const fallback = gsap.delayedCall(5.5, exit);
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
      if (event.key === "Tab") {
        event.preventDefault();
        skip?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      cancelled = true;
      exitDelay?.kill();
      exitTimeline?.kill();
      fallback.kill();
      gsap.killTweensOf(progress);
      gsap.killTweensOf(element.querySelectorAll("*"));
      context.revert();
      document.body.style.overflow = originalOverflow;
      background.forEach((node, index) => {
        node.inert = previousInert[index];
      });
      document.removeEventListener("keydown", key);
    };
  }, [onReveal, onComplete]);

  return (
    <div
      className="intro-screen"
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      data-lenis-prevent
    >
      <div className="intro-curtains" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <i className="intro-curtain" key={i} />
        ))}
      </div>
      <div className="intro-content">
        <div className="intro-topline">
          <span>NVT® / ENGINEERING PORTFOLIO</span>
          <button onClick={onComplete}>SKIP INTRO ↗</button>
        </div>
        <div className="intro-name" aria-label="Nguyen Van Tuan Anh">
          <span className="intro-name-mask" aria-hidden="true">
            <span className="intro-name-inner">NGUYEN VAN</span>
          </span>
          <span className="intro-name-mask" aria-hidden="true">
            <span className="intro-name-inner">
              TUAN ANH<span>.</span>
            </span>
          </span>
        </div>
        <div className="intro-role-mask">
          <p className="intro-role-inner">CLOUD / DEVOPS ENGINEER</p>
        </div>
        <div className="intro-service-cluster" aria-hidden="true">
          <svg className="intro-orbit-ring" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="90" />
            <path d="M10 100h180M100 10v180" />
          </svg>
          {assets.map((src, i) => (
            <div className={`intro-service-tile intro-service-${i}`} key={src}>
              <Image src={src} alt="" width={64} height={64} />
            </div>
          ))}
        </div>
        <div className="intro-counter" aria-hidden="true">
          <span ref={counter}>000</span>
          <small>/ 100</small>
        </div>
        <div className="intro-bottomline">
          <span ref={status}>PREPARING THE EXPERIENCE</span>
          <div
            ref={meter}
            className="intro-progress"
            role="progressbar"
            aria-label="Introduction assets"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
          >
            <i />
          </div>
          <span>DA NANG, VIET NAM / UTC+7</span>
        </div>
      </div>
    </div>
  );
}
