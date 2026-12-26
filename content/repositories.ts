import data from "./repositories.json";

export type RepositoryStudy = {
  id: string;
  repo: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  mark: string;
  colors: string[];
  diagram: string;
  href: string;
  cover: string;
  language: string;
  updatedAt: string;
  source: string;
};
export const corridorRepositories: RepositoryStudy[] = data.corridor;
export type Repository = {
  repo: string;
  title: string;
  href: string;
  language: string;
  updatedAt: string;
  category: string;
  stack?: string[];
};
export const showcaseRepositories: Repository[] = data.showcase;
export const reelRepositories: RepositoryStudy[] = data.reel;
export const repositoryArchive: Repository[] = data.archive;
export const repositoryVerifiedAt = data.verifiedAt;
