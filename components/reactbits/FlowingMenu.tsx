"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type FlowingMenuItem = {
  link: string;
  text: string;
  image: string;
  eyebrow?: string;
};

type FlowingMenuProps = {
  items?: FlowingMenuItem[];
  speed?: number;
  textColor?: string;
  bgColor?: string;
  marqueeBgColor?: string;
  marqueeTextColor?: string;
  borderColor?: string;
};

type MenuItemProps = FlowingMenuItem & { revealOrder: number } & Required<
    Pick<
      FlowingMenuProps,
      | "speed"
      | "textColor"
      | "marqueeBgColor"
      | "marqueeTextColor"
      | "borderColor"
    >
  >;

function MenuItem({
  link,
  text,
  image,
  eyebrow,
  speed,
  textColor,
  marqueeBgColor,
  marqueeTextColor,
  borderColor,
  revealOrder,
}: MenuItemProps) {
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const [repetitions, setRepetitions] = useState(4);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const calculateRepetitions = () => {
      const content = marqueeInnerRef.current?.querySelector<HTMLElement>(
        ".flowing-marquee__part",
      );
      if (!content?.offsetWidth) return;
      setRepetitions(
        Math.max(4, Math.ceil(window.innerWidth / content.offsetWidth) + 2),
      );
    };

    calculateRepetitions();
    window.addEventListener("resize", calculateRepetitions, { passive: true });
    return () => window.removeEventListener("resize", calculateRepetitions);
  }, [text, image]);

  useEffect(() => {
    const inner = marqueeInnerRef.current;
    const content = inner?.querySelector<HTMLElement>(".flowing-marquee__part");
    if (!inner || !content?.offsetWidth || reducedMotion) return;

    animationRef.current?.kill();
    animationRef.current = gsap.to(inner, {
      x: -content.offsetWidth,
      duration: speed,
      ease: "none",
      repeat: -1,
    });

    return () => {
      animationRef.current?.kill();
      animationRef.current = null;
    };
  }, [image, reducedMotion, repetitions, speed, text]);

  return (
    <div
      className="flowing-menu__item"
      style={{ borderColor }}
      data-reveal
      data-reveal-order={revealOrder}
    >
      <a
        className="flowing-menu__item-link"
        href={link}
        style={{ color: textColor }}
      >
        {eyebrow ? <small>{eyebrow}</small> : null}
        <span>{text}</span>
        <i aria-hidden="true">↗</i>
      </a>
      <div
        className="flowing-marquee"
        style={{ backgroundColor: marqueeBgColor }}
        aria-hidden="true"
      >
        <div className="flowing-marquee__inner-wrap">
          <div className="flowing-marquee__inner" ref={marqueeInnerRef}>
            {Array.from({ length: repetitions }, (_, index) => (
              <div
                className="flowing-marquee__part"
                key={index}
                style={{ color: marqueeTextColor }}
              >
                <span>{text}</span>
                <div
                  className="flowing-marquee__img"
                  style={{ backgroundImage: `url(${image})` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FlowingMenu({
  items = [],
  speed = 15,
  textColor = "#fff8e7",
  bgColor = "#061b14",
  marqueeBgColor = "#ffd980",
  marqueeTextColor = "#061b14",
  borderColor = "rgba(255, 248, 231, 0.25)",
}: FlowingMenuProps) {
  return (
    <div className="flowing-menu-wrap" style={{ backgroundColor: bgColor }}>
      <nav className="flowing-menu" aria-label="Explore portfolio pathways">
        {items.map((item, index) => (
          <MenuItem
            key={`${item.link}-${item.text}`}
            {...item}
            revealOrder={index}
            speed={speed}
            textColor={textColor}
            marqueeBgColor={marqueeBgColor}
            marqueeTextColor={marqueeTextColor}
            borderColor={borderColor}
          />
        ))}
      </nav>
    </div>
  );
}

export default FlowingMenu;
