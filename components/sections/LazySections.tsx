"use client";

import dynamic from "next/dynamic";

function SectionFallback() {
  return <div className="section-fallback" aria-hidden="true" />;
}

const AboutSection = dynamic(
  () => import("./AboutSection").then((module) => module.AboutSection),
  { loading: SectionFallback },
);
const SkillsSection = dynamic(
  () => import("./SkillsSection").then((module) => module.SkillsSection),
  { loading: SectionFallback },
);
const ProjectsSection = dynamic(
  () => import("./ProjectsSection").then((module) => module.ProjectsSection),
  { loading: SectionFallback },
);
const AwardsSection = dynamic(
  () => import("./AwardsSection").then((module) => module.AwardsSection),
  { loading: SectionFallback },
);
const ContactSection = dynamic(
  () => import("./ContactSection").then((module) => module.ContactSection),
  { loading: SectionFallback },
);

export function LazySections() {
  return (
    <>
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <AwardsSection />
      <ContactSection />
    </>
  );
}
