import type {
  AboutChapter,
  Award,
  FocusTrack,
  PrincipleNote,
  Project,
  RepoLink,
  SkillStation,
} from "./types";

export const profile = {
  name: "Nguyen Van Tuan Anh",
  email: "nvtankwork@gmail.com",
  location: "Da Nang, Viet Nam",
  github: "https://github.com/nvtank",
  linkedin: "https://www.linkedin.com/in/nvtankk/",
  facebook: "https://www.facebook.com/tuan.anh.871341/",
} as const;

export const saa = {
  title: "AWS Certified Solutions Architect – Associate",
  earned: "December 2026",
  href: "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
} as const;

export const navigation = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#focus", label: "Focus" },
  { href: "/#pathways", label: "Paths" },
  { href: "/#projects", label: "Projects" },
  { href: "/#awards", label: "Awards" },
  { href: "/#contact", label: "Contact" },
] as const;

/** Working principles — read as one continuous paragraph in the manifesto section. */
export const principles: PrincipleNote[] = [
  {
    id: "observable",
    index: "01",
    title: "Observable before clever",
    body: "A system you cannot see is a system you cannot run. Metrics, traces, and logs come first — optimisation comes after the graph proves it is needed.",
  },
  {
    id: "reproducible",
    index: "02",
    title: "Reproducible by default",
    body: "Infrastructure as code, pinned versions, declarative environments. If it only works on one machine, it does not work yet.",
  },
  {
    id: "boring",
    index: "03",
    title: "Boring where it counts",
    body: "Novelty belongs in the product, not in the deployment path. The pipeline should be the least surprising part of the day.",
  },
  {
    id: "ownership",
    index: "04",
    title: "Ship it, then own it",
    body: "Writing the service is half the job. Alert routing, runbooks, rollbacks, and the on-call story are the other half.",
  },
];

/**
 * The four tracks behind the day-to-day work. Deliberately narrower than the skill
 * stations: these describe what a collaboration would actually look like.
 */
export const focusTracks: FocusTrack[] = [
  {
    id: "platform",
    label: "Cloud platform",
    title: "AWS platforms that survive a bad day",
    summary:
      "Designing and running Kubernetes platforms on AWS: network layout, identity boundaries, autoscaling, and the guardrails that keep a cluster boring.",
    points: [
      "EKS topology with IRSA-scoped identity per workload",
      "Terraform modules kept small enough to review",
      "Cost and capacity visible before the invoice arrives",
    ],
    stack: ["AWS", "EKS", "Terraform", "IAM/IRSA", "VPC", "KMS"],
  },
  {
    id: "delivery",
    label: "Delivery flow",
    title: "From commit to production without ceremony",
    summary:
      "CI/CD that people trust: fast feedback on pull requests, GitOps for anything that touches a cluster, and rollbacks that are one revert away.",
    points: [
      "GitHub Actions pipelines with reproducible build stages",
      "Argo CD as the single source of deployed truth",
      "Progressive delivery with canaries and automated verification",
    ],
    stack: ["GitHub Actions", "Argo CD", "Docker", "GitOps", "Canary"],
  },
  {
    id: "reliability",
    label: "Reliability",
    title: "Detect, remediate, and prove it worked",
    summary:
      "Closing the loop between an alert and a fix — self-healing workflows that act, verify the result, escalate when unsure, and leave an audit trail behind.",
    points: [
      "Prometheus alerting tied to real user-facing symptoms",
      "Automated remediation with post-action verification",
      "Immutable audit logging for every action taken",
    ],
    stack: ["Prometheus", "Grafana", "Kyverno", "NetworkPolicy", "Chaos tests"],
  },
  {
    id: "product",
    label: "Product build",
    title: "Full-stack work that reaches real users",
    summary:
      "Building the application itself: typed APIs, a Next.js front end, and the data and AI pieces that make the product worth deploying at all.",
    points: [
      "Next.js and TypeScript front ends with real accessibility budgets",
      "FastAPI and Express services with typed contracts",
      "Model inference and analytics wired into the product loop",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "PyTorch"],
  },
];

export const aboutChapters: AboutChapter[] = [
  {
    id: "profile",
    label: "01 · Focus",
    title: "Software engineering grounded in operations",
    body: "Focused on full-stack applications, cloud-native platforms, and delivery workflows that are observable, controlled, and scalable. I approach each project end to end, from application architecture to deployment and operations.",
    rootLabel: "Systems thinking",
    period: "Da Nang, Viet Nam",
  },
  {
    id: "education",
    label: "02 · Education",
    title: "Vietnam–Korea University (VKU)",
    body: "Pursuing a degree in Information Technology at the Vietnam–Korea University of Information and Communication Technology, The University of Da Nang.",
    rootLabel: "Foundation",
    period: "2023–2027 · Bachelor of Information Technology",
  },
  {
    id: "allyai",
    label: "03 · Experience",
    title: "Full-Stack Intern · AllyAI",
    body: "Developed backend architecture, automated the CI/CD workflow, and deployed the application on AWS EC2.",
    rootLabel: "Execution",
    period: "June–September 2025",
    details: [
      "Designed service and API layers for a full-stack application.",
      "Standardized CI/CD pipelines and release workflows.",
      "Deployed, monitored, and maintained workloads on AWS EC2.",
    ],
  },
  {
    id: "xbrain",
    label: "04 · Cloud & leadership",
    title: "DevOps/CloudOps Intern · xbrain",
    body: "Designed AWS infrastructure and Kubernetes platforms with Terraform, GitHub Actions, Argo CD, observability, and canary deployments. Served as Vice Head of VKU Skills Club from 2024 to 2025.",
    rootLabel: "Ownership",
    period: "April–August 2026 · VKU Skills Club 2024–2025",
    details: [
      "Built an AIOps platform with CI/CD, telemetry, and chaos testing.",
      "Improved the security and reliability of an EKS-based microservices platform.",
      "Coordinated team scope, technical priorities, and delivery progress.",
    ],
  },
];

export const skillStations: SkillStation[] = [
  {
    id: "cloud",
    title: "Cloud / AWS",
    metaphor: "Architecture that scales",
    skills: ["AWS", "EKS", "EC2", "VPC", "IAM/IRSA", "SQS", "DynamoDB", "KMS"],
    illustration: "cloud",
  },
  {
    id: "devops",
    title: "DevOps / Infra",
    metaphor: "Reliable delivery flow",
    skills: [
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Argo CD",
      "Argo Rollouts",
      "Karpenter",
      "Prometheus",
      "Grafana",
      "GitOps",
      "CI/CD",
      "Linux",
    ],
    illustration: "pipeline",
  },
  {
    id: "backend",
    title: "Backend / Full-stack",
    metaphor: "From APIs to experiences",
    skills: [
      "Python",
      "C++",
      "TypeScript",
      "JavaScript",
      "Next.js",
      "React",
      "Express",
      "NestJS",
      "Spring Boot",
      "FastAPI",
      "Streamlit",
    ],
    illustration: "canopy",
  },
  {
    id: "data",
    title: "Data / AI",
    metaphor: "Data turned into decisions",
    skills: [
      "SQL",
      "PostgreSQL",
      "MariaDB",
      "Firebase",
      "MongoDB",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "PyTorch",
      "dbt",
      "Amazon Bedrock",
    ],
    illustration: "stream",
  },
  {
    id: "clients",
    title: "Mobile / 3D",
    metaphor: "Beyond the browser window",
    skills: [
      "React Native",
      "Flutter",
      "Jetpack Compose",
      "Three.js",
      "Unity",
      "Pygame",
    ],
    illustration: "canopy",
  },
];

export const projects: Project[] = [
  {
    slug: "ai-image-detection-platform",
    title: "AI-Generated Image Detection Platform",
    description:
      "Developed and evaluated EfficientNetV2, ConvNeXt, and ResNet50 for authentic/AI image classification at approximately 98.6% F1; combined local inference, Gemini multimodal analysis, Grad-CAM, a Next.js dashboard, and a Chrome Extension.",
    period: "April–May 2026",
    tags: ["PyTorch", "EfficientNetV2", "FastAPI", "Next.js", "Gemini AI"],
    links: [
      {
        kind: "repository",
        href: "https://github.com/nvtank/AI_Image_Detector",
      },
    ],
    leafVariant: 1,
  },
  {
    slug: "cloud-native-self-healing",
    title: "Cloud-Native Self-Healing Platform for Kubernetes",
    description:
      "A platform that detects and remediates OOMKilled, stuck-service, and queue-backlog incidents with AI-assisted remediation, GitOps, post-action verification, escalation, and immutable audit logging; secured on AWS/EKS with IAM/IRSA, KMS, NetworkPolicy, and Kyverno.",
    period: "June 2026",
    tags: ["AWS", "EKS", "Terraform", "Argo CD", "Prometheus", "FastAPI"],
    links: [
      {
        kind: "repository",
        href: "https://github.com/nvtank/Cloud-Native-Self-Heal-System",
      },
    ],
    leafVariant: 2,
  },
  {
    slug: "instacart-data-warehouse",
    title: "Instacart Data Warehouse & Analytics",
    description:
      "Built a MariaDB data warehouse with a constellation schema and partitioned fact tables, chunked Python ETL for 36M+ rows, a Streamlit dashboard, and K-Means/FP-Growth analytics.",
    period: "September 2025–January 2026",
    tags: ["MariaDB", "Python", "Streamlit", "scikit-learn", "mlxtend"],
    links: [
      {
        kind: "repository",
        href: "https://github.com/nvtank/nvtank-InstacartDataWareHouse",
      },
    ],
    leafVariant: 3,
  },
  {
    slug: "ai-assistant-da-nang",
    title: "AI Assistant for Da Nang",
    description:
      "A tourism MVP with context-aware recommendations, one-tap Grab deep linking, Places/Weather data, and Gemini; plus a real-time incident reporting map using Socket.IO and Firebase.",
    period: "October–December 2025",
    tags: ["Next.js", "TypeScript", "Express", "Firebase", "Socket.IO"],
    links: [
      { kind: "repository", href: "https://github.com/nvtank/AI_Assistant_DN" },
    ],
    leafVariant: 4,
  },
  {
    slug: "nixos-config",
    title: "NixOS Hyprland Workstation",
    description:
      "A reproducible NixOS developer workstation with Hyprland and Quickshell, managed with Nix Flakes. GNOME remains available as a fallback.",
    period: "System Engineering",
    tags: ["NixOS", "Hyprland", "Quickshell", "Nix Flakes", "GNOME"],
    links: [
      {
        kind: "repository",
        href: "https://github.com/nvtank/nixos-hyprland-workstation",
      },
    ],
    leafVariant: 1,
  },
  {
    slug: "keyhub",
    title: "KeyHub Mechanical Keyboard Store",
    description:
      "A mechanical keyboard storefront with 3D product views, PayOS checkout and an analytics dashboard. I built it with a team, and 93 of my pull requests were merged upstream in anvnh/KeyHub.",
    period: "Full-Stack Product",
    tags: ["Next.js", "MongoDB", "NextAuth", "PayOS", "Three.js"],
    links: [{ kind: "repository", href: "https://github.com/nvtank/KeyHub" }],
    leafVariant: 2,
  },
];

/** Smaller repos beyond the six case studies above — kept lightweight, no fabricated descriptions. */
export const moreRepositories: RepoLink[] = [
  {
    label: "SOS Flow",
    href: "https://github.com/nvtank/SOS_flow",
    language: "Python",
    updatedAt: "2026-07-14",
  },
  {
    label: "Driver Intelligence Platform",
    href: "https://github.com/nvtank/Driver-Intelligence-Platform",
    language: "Python",
    updatedAt: "2026-07-10",
  },
  {
    label: "xbrain Phase 2",
    href: "https://github.com/nvtank/xbrain-phase2",
    language: "HTML",
    updatedAt: "2026-06-19",
  },
  {
    label: "AMx Store",
    href: "https://github.com/nvtank/AMxStore",
    language: "TypeScript",
    updatedAt: "2026-05-11",
  },
  {
    label: "Xbrain",
    href: "https://github.com/nvtank/Xbrain",
    language: "Python",
    updatedAt: "2026-05-08",
  },
  {
    label: "Facial Data Collector",
    href: "https://github.com/nvtank/Collect_Facial_Data",
    language: "Python",
    updatedAt: "2026-04-22",
  },
  {
    label: "Tourism Ha Noi",
    href: "https://github.com/nvtank/Tourism_HaNoi",
    language: "TypeScript",
    updatedAt: "2026-01-21",
  },
  {
    label: "AI Resume Analysis",
    href: "https://github.com/nvtank/AI_Resume_Analysis",
    language: "JavaScript",
    updatedAt: "2026-01-07",
  },
];

export const awards: Award[] = [
  {
    id: "best-web-design-2024",
    title: "Third Prize — Best Web Design",
    year: "2024",
    level:
      "Vietnam–Korea University of Information and Communication Technology",
    highlight: false,
    pathPosition: 8,
  },
  {
    id: "english-talent-2024",
    title: "Fourth Prize — English Talent Competition",
    year: "2024",
    level:
      "Vietnam–Korea University of Information and Communication Technology",
    highlight: false,
    pathPosition: 24,
  },
  {
    id: "super-best-web-design-2025",
    title: "Third Prize — Super Best Web Design",
    year: "2025",
    level:
      "Vietnam–Korea University of Information and Communication Technology",
    highlight: false,
    pathPosition: 40,
  },
  {
    id: "grab-beyond-2025",
    title: "Promising Award — Grab the Beyond",
    year: "2025",
    level: "National-level award · Grab",
    highlight: true,
    pathPosition: 57,
  },
  {
    id: "xbrain-hackathon-2026",
    title: "First Prize — xbrain Hackathon",
    year: "2026",
    level: "xbrain",
    highlight: false,
    pathPosition: 75,
  },
  {
    id: "ict-hackathon-2026",
    title: "Third Prize — ICT Community Innovation Hackathon",
    year: "2026",
    level: "KOICA CIAT · WFK Korea · Vietnam",
    highlight: false,
    pathPosition: 92,
  },
];
