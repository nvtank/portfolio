"use client";

import dynamic from "next/dynamic";

function SectionFallback() {
  return <div className="section-fallback" aria-hidden="true" />;
}

const AboutSection = dynamic(
  () => import("./AboutSection").then((module) => module.AboutSection),
  { loading: SectionFallback },
);
const ManifestoSection = dynamic(
  () => import("./ManifestoSection").then((module) => module.ManifestoSection),
  { loading: SectionFallback },
);
const SkillsSection = dynamic(
  () => import("./SkillsSection").then((module) => module.SkillsSection),
  { loading: SectionFallback },
);
const FocusSection = dynamic(
  () => import("./FocusSection").then((module) => module.FocusSection),
  { loading: SectionFallback },
);
const FlowingMenuSection = dynamic(
  () =>
    import("./FlowingMenuSection").then((module) => module.FlowingMenuSection),
  { loading: SectionFallback },
);
const ProjectsSection = dynamic(
  () => import("./ProjectsSection").then((module) => module.ProjectsSection),
  { loading: SectionFallback },
);
const IdentitySection = dynamic(
  () => import("./IdentitySection").then((module) => module.IdentitySection),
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
      <ManifestoSection />
      <SkillsSection />
      <FocusSection />
      <FlowingMenuSection />
      <ProjectsSection />
      <IdentitySection />
      <AwardsSection />
      <ContactSection />
    </>
  );
}
