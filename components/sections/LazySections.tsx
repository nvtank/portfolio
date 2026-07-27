"use client";

import dynamic from "next/dynamic";
import { SectionTransition } from "@/components/ui/SectionTransition";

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
      <SectionTransition
        from="#061b14"
        to="#fff8e7"
        accent="#f2b84b"
        variant="canopy"
      />
      <AboutSection />
      <SectionTransition
        from="#fff8e7"
        to="#0a271d"
        accent="#95d5b2"
        variant="canopy"
      />
      <ManifestoSection />
      <SectionTransition
        from="#061b14"
        to="#12372a"
        accent="#40916c"
        variant="ridge"
      />
      <SkillsSection />
      <SectionTransition
        from="#0a271d"
        to="#061b14"
        accent="#95d5b2"
        variant="river"
      />
      <FocusSection />
      <SectionTransition
        from="#12372a"
        to="#061b14"
        accent="#f2b84b"
        variant="dunes"
      />
      <FlowingMenuSection />
      <SectionTransition
        from="#061b14"
        to="#f7f0dc"
        accent="#ffd980"
        variant="river"
      />
      <ProjectsSection />
      <SectionTransition
        from="#f7f0dc"
        to="#061b14"
        accent="#95d5b2"
        variant="ridge"
      />
      <IdentitySection />
      <SectionTransition
        from="#12372a"
        to="#12372a"
        accent="#f2b84b"
        variant="canopy"
      />
      <AwardsSection />
      <SectionTransition
        from="#12372a"
        to="#f7b267"
        accent="#ffd980"
        variant="sunrise"
      />
      <ContactSection />
    </>
  );
}
