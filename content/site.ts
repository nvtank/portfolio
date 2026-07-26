import type {
  AboutChapter,
  Award,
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

export const navigation = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#awards", label: "Awards" },
  { href: "/#contact", label: "Contact" },
] as const;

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
      "Prometheus",
      "GitOps",
      "CI/CD",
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
    ],
    illustration: "stream",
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
    title: "NixOS Configuration",
    description:
      "A modular NixOS configuration managed with Flakes, providing a reproducible development environment for web, mobile, and systems programming.",
    period: "System Engineering",
    tags: ["NixOS", "Nix Flakes", "Zsh", "Docker", "GNOME"],
    links: [
      { kind: "repository", href: "https://github.com/nvtank/NixOSConfig" },
    ],
    leafVariant: 1,
  },
  {
    slug: "keyhub",
    title: "KeyHub",
    description:
      "A full-stack platform built with Next.js 15 and MongoDB, integrating authentication, PayOS payments, Cloudinary media management, analytics dashboards, and 3D experiences.",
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
