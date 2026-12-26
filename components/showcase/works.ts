import { projects } from "@/content/site";
import { mergedWork } from "./contributions";
import {
  corridorRepositories,
  reelRepositories,
  repositoryArchive,
  showcaseRepositories,
} from "@/content/repositories";
import cases from "@/content/cases.json";
import liveSites from "@/content/live.json";
import captures from "@/content/screens.json";

export type Screen = {
  src: string;
  caption: string;
  width: number;
  height: number;
};
const slug = (repo: string) =>
  repo.split("/").pop()!.toLowerCase().replaceAll("_", "-");
const liveSite = (id: string): string | undefined =>
  liveSites[id as keyof typeof liveSites];
/** Real captures of a project: its interface, diagrams, or source. */
export const screensOf = (id: string): Screen[] =>
  captures[id as keyof typeof captures] ?? [];

function project(id: string, name: string, category: string, focus: string) {
  const entry = projects.find((item) => item.slug === id)!;
  return {
    id,
    name,
    category,
    focus,
    fullName: entry.title,
    period: entry.period,
    description: entry.description,
    tags: entry.tags,
    href: entry.links[0].href,
    live: liveSite(id),
  };
}
function repository(id: string, name: string, focus: string) {
  const entry = corridorRepositories.find((item) => item.id === id)!;
  return {
    id,
    name,
    focus,
    fullName: entry.title,
    category: entry.category,
    period: entry.updatedAt.slice(0, 4),
    description: entry.summary,
    tags: entry.stack,
    href: entry.href,
    live: liveSite(id),
  };
}
function showcase(repo: string, name: string, focus: string) {
  const entry = showcaseRepositories.find((item) => item.repo === repo)!;
  const id = slug(repo);
  return {
    id,
    name,
    focus,
    fullName: entry.title,
    category: entry.category,
    period: entry.updatedAt.slice(0, 4),
    description: cases[id as keyof typeof cases].pitch,
    tags: entry.stack ?? [entry.language],
    href: entry.href,
    live: liveSite(id),
  };
}

export const featured = [
  project(
    "cloud-native-self-healing",
    "TF3 Self-Heal Platform",
    "Kubernetes on AWS",
    "An alert starts the workflow. A second check confirms whether the service has recovered or needs an engineer.",
  ),
  repository(
    "tixflow",
    "TixFlow Event Ticketing",
    "A temporary hold keeps a seat reserved while its buyer completes payment. The issued ticket is ready for a QR scan at the door.",
  ),
  showcase(
    "XbrainOfficial",
    "XBrain Virtual Office",
    "The floor plan follows the real office in Đà Nẵng, with 50 desks. An occupied chair is locked until its owner stands up.",
  ),
  project(
    "ai-image-detection-platform",
    "AI Image Detector",
    "Computer vision",
    "An image classifier is easier to trust when you can see where it fails. These scores compare four models after the same images were degraded.",
  ),
  showcase(
    "Soroban_SmartContract",
    "RentFlow Deposit Escrow",
    "Each row on the public ledger names the contract function that ran and links to its transaction on Stellar Testnet.",
  ),
  repository(
    "driveiq",
    "DriveIQ Loop · Driver Analytics",
    "Trip replay puts each risk event back on the timeline where it happened, so a driver can review decisions in context.",
  ),
  showcase(
    "cotyphu",
    "Cờ Tỷ Phú 3D",
    "The board is a map as well as a game. Players travel through 18 Vietnamese cities between the gift, chance and snowstorm tiles.",
  ),
  project(
    "ai-assistant-da-nang",
    "Đà Nẵng AI Travel Assistant",
    "Smart tourism",
    "The planner turns dates, travellers and preferences into an itinerary. A suggestion can then become a ride with a single tap.",
  ),
  project(
    "instacart-data-warehouse",
    "Instacart Decision Intelligence",
    "Data engineering",
    "When do people shop, and what do they buy again? A warehouse of more than 36 million rows makes those questions practical to explore.",
  ),
  showcase(
    "demoUIUX",
    "EcoLoop Recycling Pickup",
    "Station staff see the weight received today and which collection points are nearly full. Their confirmation releases the household’s points.",
  ),
  project(
    "keyhub",
    "KeyHub Keyboard Store",
    "E-commerce",
    "The storefront opens like a product film. Scrolling brings the keyboard forward before the catalogue and checkout take over.",
  ),
  project(
    "nixos-config",
    "NixOS Hyprland Workstation",
    "Linux desktop",
    "One versioned configuration describes the development environment. Every input is pinned, so a fresh machine can reproduce the same desktop.",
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
const titles: Record<string, string> = {
  "truongcongtu318/capstone-phase2": "TF3 · EKS & Karpenter",
  "anvnh/auto_showroom": "AAP Auto Showroom",
};
export const archive = records.map((item) => {
  const id = slug(item.repo);
  return {
    ...item,
    id,
    title: titles[item.repo] ?? item.title,
    preview: "/works/covers/" + id + ".webp",
    live: liveSite(id),
  };
});
export const isCompact = "(max-width: 760px), (max-height: 460px)";

export const entries = [
  ...featured,
  ...archive.map((item) => ({
    id: item.id,
    name: item.title,
    category: item.category,
    href: item.href,
    live: item.live,
    period: "changes" in item ? "Merged PRs" : item.updatedAt.slice(0, 4),
    tags: item.stack ?? [item.language],
  })),
];

export function nextIndex(index: number, delta: number) {
  const start = index < featured.length ? 0 : featured.length;
  const size = start ? archive.length : featured.length;
  return start + ((index - start + delta + size) % size);
}
