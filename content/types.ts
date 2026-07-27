export type SkillStation = {
  id: string;
  title: string;
  metaphor: string;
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
  description: string;
  period: string;
  tags: string[];
  links: ProjectLink[];
  leafVariant: 1 | 2 | 3 | 4;
};

export type RepoLink = {
  label: string;
  href: string;
  language: string;
  updatedAt: string;
};

export type Award = {
  id: string;
  title: string;
  year: string;
  level: string;
  highlight: boolean;
  pathPosition: number;
};

export type FocusTrack = {
  id: string;
  /** Short label shown on the wheel. */
  label: string;
  title: string;
  summary: string;
  points: string[];
  stack: string[];
};

export type PrincipleNote = {
  id: string;
  index: string;
  title: string;
  body: string;
};

export type AboutChapter = {
  id: string;
  label: string;
  title: string;
  body: string;
  rootLabel: string;
  period?: string;
  details?: string[];
};
