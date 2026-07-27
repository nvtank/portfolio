"use client";

import { FlowingMenu, type FlowingMenuItem } from "@/components/reactbits/FlowingMenu";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { copy } from "@/content/i18n";

const ITEMS: FlowingMenuItem[] = [
  {
    link: "#focus",
    text: "Platform Engineering",
    eyebrow: "01 · Build the foundation",
    image: "/flowing/platform.svg",
  },
  {
    link: "#focus",
    text: "Reliability & SRE",
    eyebrow: "02 · Keep it dependable",
    image: "/flowing/reliability.svg",
  },
  {
    link: "#projects",
    text: "Product Engineering",
    eyebrow: "03 · Ship the experience",
    image: "/flowing/product.svg",
  },
  {
    link: "#contact",
    text: "Build Together",
    eyebrow: "04 · Start a conversation",
    image: "/flowing/together.svg",
  },
];

export function FlowingMenuSection() {
  const content = copy.pathways;

  return (
    <section
      id="pathways"
      className="flowing-paths-section"
      aria-labelledby="pathways-title"
    >
      <div className="section-shell">
        <SectionHeading
          id="pathways-title"
          eyebrow={content.eyebrow}
          title={content.title}
          intro={content.intro}
          light
        />
        <div className="flowing-paths-stage">
          <FlowingMenu
            items={ITEMS}
            speed={13}
            bgColor="#061b14"
            textColor="#fff8e7"
            marqueeBgColor="#ffd980"
            marqueeTextColor="#061b14"
            borderColor="rgba(216, 243, 220, 0.2)"
          />
        </div>
      </div>
    </section>
  );
}
