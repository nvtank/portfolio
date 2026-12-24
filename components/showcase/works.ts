import { projects } from "@/content/site";
import { mergedWork } from "./contributions";
import {
  corridorRepositories,
  reelRepositories,
  repositoryArchive,
} from "@/content/repositories";

function project(
  index: number,
  name: string,
  category: string,
  cover: string,
  secondary: string,
  focus: string,
) {
  const entry = projects[index];
  return {
    id: entry.slug,
    name,
    category,
    cover,
    secondary,
    focus,
    fullName: entry.title,
    period: entry.period,
    description: entry.description,
    tags: entry.tags,
    href: entry.links[0].href,
  };
}
function repository(
  index: number,
  name: string,
  cover: string,
  secondary: string,
  focus: string,
) {
  const entry = corridorRepositories[index];
  return {
    id: entry.id,
    name,
    fullName: entry.title,
    category: entry.category,
    period: entry.updatedAt.slice(0, 4),
    description: entry.summary,
    tags: entry.stack,
    href: entry.href,
    cover,
    secondary,
    focus,
  };
}

export const featured = [
  project(
    1,
    "TF3 Self-Heal Platform",
    "Kubernetes on AWS",
    "cloud.webp",
    "stratus.webp",
    "An alert starts the workflow. A second check confirms whether the service has recovered or needs an engineer.",
  ),
  project(
    0,
    "AI Image Detector",
    "Computer vision",
    "vision.png",
    "",
    "An image classifier is easier to trust when you can see which regions influenced the prediction. Grad-CAM brings that evidence into the review.",
  ),
  repository(
    1,
    "DriveIQ Loop · Driver Analytics",
    "drive.webp",
    "track.webp",
    "Trip replay puts each risk event back on the road where it happened, so a driver can review decisions in context.",
  ),
  project(
    3,
    "Đà Nẵng AI Travel Assistant",
    "Smart tourism",
    "danang.webp",
    "river.webp",
    "A local recommendation can turn into a ride with a single tap. A shared map keeps the city’s incident reports in view.",
  ),
  project(
    5,
    "KeyHub Keyboard Store",
    "E-commerce",
    "keys.png",
    "",
    "The storefront connects product discovery, checkout and payment tracking in one place.",
  ),
  repository(
    2,
    "TixFlow Event Ticketing",
    "stage.webp",
    "gig.webp",
    "A temporary hold keeps a seat reserved while its buyer completes payment. The issued ticket is ready for a QR scan at the door.",
  ),
  project(
    2,
    "Instacart Decision Intelligence",
    "Data engineering",
    "citrus.webp",
    "lemons.webp",
    "Which items end up in a basket together? A warehouse of more than 36 million rows makes that question practical to explore.",
  ),
  project(
    4,
    "NixOS Hyprland Workstation",
    "Linux desktop",
    "peak.webp",
    "ice.webp",
    "One versioned configuration describes the development environment. A fresh machine can reproduce the same tools and shell setup.",
  ),
];
export type Work = (typeof featured)[number];
const featuredLinks = new Set(featured.map((item) => item.href));
export const otherStudies = [
  ...corridorRepositories,
  ...reelRepositories,
].filter((x) => !featuredLinks.has(x.href));
type ArchiveItem =
  | (typeof mergedWork)[number]
  | (typeof otherStudies)[number]
  | (typeof repositoryArchive)[number];
const records: ArchiveItem[] = [
  ...mergedWork,
  ...otherStudies,
  ...repositoryArchive.filter((item) => !featuredLinks.has(item.href)),
];
export const archive = records.map((item) => ({
  ...item,
  id: item.repo.split("/").pop()!.toLowerCase().replaceAll("_", "-"),
  title:
    item.repo === "truongcongtu318/capstone-phase2"
      ? "TF3 · EKS & Karpenter"
      : item.title,
  preview: "/works/archive/" + item.repo.split("/").pop() + ".webp",
}));
export const asset = (file: string) => "/works/" + file;
export const isCompact = "(max-width: 760px), (max-height: 460px)";

export const entries = [
  ...featured,
  ...archive.map((item) => ({
    id: item.id,
    name: item.title,
    category: item.category,
    href: item.href,
    period: "changes" in item ? "Merged PRs" : item.updatedAt.slice(0, 4),
    tags: "stack" in item ? item.stack : [item.language],
  })),
];

export function nextIndex(index: number, delta: number) {
  const start = index < featured.length ? 0 : featured.length;
  const size = start ? archive.length : featured.length;
  return start + ((index - start + delta + size) % size);
}
