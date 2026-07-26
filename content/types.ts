export type Language = "vi" | "en";

export type LocalizedText = {
  vi: string;
  en: string;
};

export type SkillStation = {
  id: string;
  title: string;
  metaphor: LocalizedText;
  skills: string[];
  illustration: "cloud" | "pipeline" | "canopy" | "stream";
};

export type ProjectLink = {
  kind: "repository" | "demo";
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  description: LocalizedText;
  period: LocalizedText;
  tags: string[];
  links: ProjectLink[];
  thumbnail: string;
  size: "large" | "standard";
  leafVariant: 1 | 2 | 3 | 4;
};

export type Award = {
  id: string;
  title: LocalizedText;
  year: string;
  level: LocalizedText;
  highlight: boolean;
  pathPosition: number;
};

export type AboutChapter = {
  id: string;
  label: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  rootLabel: LocalizedText;
  period?: LocalizedText;
  details?: LocalizedText[];
};
