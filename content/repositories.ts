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
export const reelRepositories: RepositoryStudy[] = data.reel;
export const repositoryArchive = data.archive;
export const repositoryVerifiedAt = data.verifiedAt;
