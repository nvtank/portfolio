// Public upstream projects, reviewed against nvtank's merged GitHub PRs.
// Stars belong to the repository and are a dated snapshot, not a live counter.
export const starsAsOf = "2026-12-26";
// Merged pull requests by nvtank in repositories owned by other people.
export const mergedTotal = { pulls: 394, repositories: 9 };
type Contribution = {
  repo: string;
  stars: number;
  merged: number;
  areas: ("Linux" | "AWS" | "Kubernetes")[];
  stack: string[];
  summary: string;
  changes: [number, string][];
};
export const contributions: Contribution[] = [
  {
    repo: "pctrade/end4-pC",
    stars: 4093,
    merged: 7,
    areas: ["Linux"],
    stack: ["Arch Linux", "Hyprland", "Quickshell"],
    summary:
      "I fixed screenshot pasting on Wayland and made the desktop shell tolerate malformed responses when Hyprland restarts.",
    changes: [
      [250, "Clipboard and desktop fixes"],
      [124, "Weather key in the keyring"],
      [123, "Hyprland IPC handling"],
    ],
  },
  {
    repo: "anvnh/auto_showroom",
    stars: 8,
    merged: 154,
    areas: ["AWS"],
    stack: ["React", "Express", "MongoDB", "AWS Lambda"],
    summary:
      "I built vehicle and shop pages for a student team’s car showroom, then moved the product demo to AWS Lambda and prepared the production configuration.",
    changes: [
      [431, "AWS Lambda demo"],
      [430, "AWS configuration"],
    ],
  },
  {
    repo: "tuu-ngo/Infra-Sentinel",
    stars: 5,
    merged: 46,
    areas: ["Kubernetes"],
    stack: ["Kubernetes", "gRPC", "GitOps"],
    summary:
      "I traced uneven CPU usage to long-lived gRPC connections pinned to a single pod. I added seven headless services and round-robin routing for the gateways.",
    changes: [
      [660, "Service discovery"],
      [591, "Schema migration"],
    ],
  },
  {
    repo: "truongcongtu318/capstone-phase2",
    stars: 4,
    merged: 14,
    areas: ["AWS", "Kubernetes"],
    stack: ["AWS EKS", "Terraform", "Karpenter"],
    summary:
      "I worked on Terraform modules for EKS and Karpenter, then added GitOps configuration so the Argo CD repository server could assume an AWS role.",
    changes: [
      [44, "EKS and Karpenter"],
      [140, "Argo CD and IAM"],
    ],
  },
  {
    repo: "VietSory/SentinelOps",
    stars: 3,
    merged: 73,
    areas: ["AWS", "Linux", "Kubernetes"],
    stack: ["AWS EKS", "Grafana", "Linux", "systemd"],
    summary:
      "I built SLO and incident dashboards with 16 business recording rules for EKS and fixed recovery when systemd unloaded an inactive service. I later added detector benchmarks and incident emails.",
    changes: [
      [118, "Incident notifications"],
      [93, "Detector benchmark"],
      [81, "SLO dashboard"],
      [50, "Service recovery"],
    ],
  },
  {
    repo: "tuu-ngo/BudgetBot-AWS",
    stars: 0,
    merged: 2,
    areas: ["AWS"],
    stack: ["AWS", "S3"],
    summary:
      "I changed the upload flow to send files directly to Amazon S3 and fixed the local development setup.",
    changes: [[2, "Direct S3 uploads"]],
  },
];
export const starLabel = (value: number) => value.toLocaleString("en-US");
export const mergedWork = contributions.map((item) => ({
  ...item,
  title: item.repo.split("/")[1],
  href:
    "https://github.com/" +
    item.repo +
    "/pulls?q=is%3Apr+author%3Anvtank+is%3Amerged",
  category: "Contributor",
  language: item.stack.join(" · "),
  updatedAt: starsAsOf,
}));
