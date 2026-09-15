import gsap from "gsap";

/** Only the frames and service tiles rotate. Stable slots own the text layout. */
export function animateAwsAtlas(root: HTMLElement) {
  const atlas = root.querySelector<HTMLElement>(".aws-atlas"),
    viewport = atlas?.querySelector<HTMLElement>(".aws-atlas-viewport"),
    track = atlas?.querySelector<HTMLElement>(".aws-atlas-track");
  if (!atlas || !viewport || !track) return;
  atlas.dataset.horizontal = "true";
  const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
  const horizontal = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: viewport,
      start: "top 88px",
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 0.9,
      invalidateOnRefresh: true,
      refreshPriority: 2,
      onUpdate: (self) => {
        atlas.style.setProperty("--atlas-progress", String(self.progress));
      },
    },
  });
  gsap.utils.toArray<HTMLElement>(".aws-atlas-slot", atlas).forEach((slot) => {
    const frame = slot.querySelector<HTMLElement>(".aws-card-motion"),
      logo = slot.querySelector<HTMLElement>(".aws-logo-float");
    if (!frame) return;
    const angle = Number(frame.dataset.angle),
      offset = Number(frame.dataset.offset);
    gsap.fromTo(
      frame,
      {
        rotation: angle * 0.6,
        rotationX: angle > 0 ? 7 : -7,
        rotationY: angle > 0 ? -14 : 14,
        y: offset,
        z: -40,
      },
      {
        rotation: angle * 1.15,
        rotationX: angle > 0 ? -8 : 8,
        rotationY: angle > 0 ? 10 : -10,
        y: -offset,
        z: 35,
        ease: "none",
        scrollTrigger: {
          trigger: slot,
          containerAnimation: horizontal,
          start: "left 95%",
          end: "right 5%",
          scrub: 0.65,
        },
      },
    );
    if (logo)
      gsap.fromTo(
        logo,
        { rotation: -angle * 1.7, y: -12, z: 40 },
        {
          rotation: angle * 2,
          y: 15,
          z: 65,
          ease: "none",
          scrollTrigger: {
            trigger: slot,
            containerAnimation: horizontal,
            start: "left right",
            end: "right left",
            scrub: 0.8,
          },
        },
      );
  });
  gsap.to(".aws-atlas-floor", {
    xPercent: -10,
    rotationX: 63,
    ease: "none",
    scrollTrigger: {
      trigger: viewport,
      start: "top 88px",
      end: () => `+=${distance()}`,
      scrub: 1,
    },
  });
  return () => {
    delete atlas.dataset.horizontal;
    atlas.style.removeProperty("--atlas-progress");
  };
}

export function animateCompactAwsAtlas(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>(".aws-card-motion").forEach((frame) => {
    const angle = Number(frame.dataset.angle);
    gsap.fromTo(
      frame,
      { rotation: angle * 0.55, rotationY: 0, y: 25 },
      {
        rotation: -angle * 0.35,
        y: -15,
        ease: "none",
        scrollTrigger: {
          trigger: frame.parentElement,
          start: "top 95%",
          end: "bottom 15%",
          scrub: 0.7,
        },
      },
    );
  });
}
