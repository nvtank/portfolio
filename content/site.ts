import type { AboutChapter, Award, LocalizedText, Project, SkillStation } from "./types";

const localized = (vi: string, en: string): LocalizedText => ({ vi, en });

export const profile = {
  name: "Nguyen Van Tuan Anh",
  email: "nvtankwork@gmail.com",
  location: localized("Đà Nẵng, Việt Nam", "Da Nang, Viet Nam"),
  github: "https://github.com/nvtank",
  linkedin: "https://www.linkedin.com/in/nvtankk/",
  facebook: "https://www.facebook.com/tuan.anh.871341/",
} as const;

export const navigation = [
  { href: "/#about", label: localized("Về tôi", "About") },
  { href: "/#skills", label: localized("Kỹ năng", "Skills") },
  { href: "/#projects", label: localized("Dự án", "Projects") },
  { href: "/#awards", label: localized("Dấu mốc", "Awards") },
  { href: "/#contact", label: localized("Liên hệ", "Contact") },
] as const;

export const aboutChapters: AboutChapter[] = [
  {
    id: "profile",
    label: localized("01 · Định hướng", "01 · Focus"),
    title: localized("Kỹ thuật phần mềm gắn với vận hành hệ thống", "Software engineering grounded in operations"),
    body: localized(
      "Tập trung phát triển ứng dụng full-stack, nền tảng cloud-native và quy trình delivery có thể quan sát, kiểm soát và mở rộng. Mỗi dự án được tiếp cận xuyên suốt từ kiến trúc ứng dụng đến triển khai và vận hành.",
      "Focused on full-stack applications, cloud-native platforms, and delivery workflows that are observable, controlled, and scalable. I approach each project end to end, from application architecture to deployment and operations.",
    ),
    rootLabel: localized("Tư duy hệ thống", "Systems thinking"),
    period: localized("Đà Nẵng, Việt Nam", "Da Nang, Viet Nam"),
  },
  {
    id: "education",
    label: localized("02 · Học vấn", "02 · Education"),
    title: localized("Vietnam–Korea University (VKU)", "Vietnam–Korea University (VKU)"),
    body: localized(
      "Theo học ngành Công nghệ Thông tin tại Trường Đại học Công nghệ Thông tin và Truyền thông Việt–Hàn, Đại học Đà Nẵng.",
      "Pursuing a degree in Information Technology at the Vietnam–Korea University of Information and Communication Technology, The University of Da Nang.",
    ),
    rootLabel: localized("Nền tảng", "Foundation"),
    period: localized("2023–2027 · Cử nhân Công nghệ Thông tin", "2023–2027 · Bachelor of Information Technology"),
  },
  {
    id: "allyai",
    label: localized("03 · Kinh nghiệm", "03 · Experience"),
    title: localized("Full-Stack Intern · AllyAI", "Full-Stack Intern · AllyAI"),
    body: localized(
      "Phát triển kiến trúc backend, tự động hóa quy trình CI/CD và triển khai ứng dụng trên AWS EC2.",
      "Developed backend architecture, automated the CI/CD workflow, and deployed the application on AWS EC2.",
    ),
    rootLabel: localized("Thực thi", "Execution"),
    period: localized("Tháng 6–9/2025", "June–September 2025"),
    details: [
      localized("Thiết kế các lớp dịch vụ và API cho ứng dụng full-stack.", "Designed service and API layers for a full-stack application."),
      localized("Chuẩn hóa pipeline CI/CD và quy trình phát hành.", "Standardized CI/CD pipelines and release workflows."),
      localized("Triển khai, giám sát và duy trì workload trên AWS EC2.", "Deployed, monitored, and maintained workloads on AWS EC2."),
    ],
  },
  {
    id: "xbrain",
    label: localized("04 · Cloud & lãnh đạo", "04 · Cloud & leadership"),
    title: localized("DevOps/CloudOps Intern · xbrain", "DevOps/CloudOps Intern · xbrain"),
    body: localized(
      "Thiết kế hạ tầng AWS và nền tảng Kubernetes với Terraform, GitHub Actions, Argo CD, observability và canary deployment. Giữ vai trò Phó chủ nhiệm VKU Skills Club giai đoạn 2024–2025.",
      "Designed AWS infrastructure and Kubernetes platforms with Terraform, GitHub Actions, Argo CD, observability, and canary deployments. Served as Vice Head of VKU Skills Club from 2024 to 2025.",
    ),
    rootLabel: localized("Trách nhiệm", "Ownership"),
    period: localized("Tháng 4–8/2026 · VKU Skills Club 2024–2025", "April–August 2026 · VKU Skills Club 2024–2025"),
    details: [
      localized("Xây dựng nền tảng AIOps với CI/CD, telemetry và chaos testing.", "Built an AIOps platform with CI/CD, telemetry, and chaos testing."),
      localized("Tăng cường bảo mật và độ tin cậy cho nền tảng microservices trên EKS.", "Improved the security and reliability of an EKS-based microservices platform."),
      localized("Điều phối phạm vi công việc, ưu tiên kỹ thuật và tiến độ của đội nhóm.", "Coordinated team scope, technical priorities, and delivery progress."),
    ],
  },
];

export const skillStations: SkillStation[] = [
  {
    id: "cloud",
    title: "Cloud / AWS",
    metaphor: localized("Kiến trúc có thể mở rộng", "Architecture that scales"),
    skills: ["AWS", "EKS", "EC2", "VPC", "IAM/IRSA", "SQS", "DynamoDB", "KMS"],
    illustration: "cloud",
  },
  {
    id: "devops",
    title: "DevOps / Infra",
    metaphor: localized("Luồng triển khai tin cậy", "Reliable delivery flow"),
    skills: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "Argo CD", "Prometheus", "GitOps", "CI/CD"],
    illustration: "pipeline",
  },
  {
    id: "backend",
    title: "Backend / Full-stack",
    metaphor: localized("Từ API đến trải nghiệm", "From APIs to experiences"),
    skills: ["Python", "C++", "TypeScript", "JavaScript", "Next.js", "React", "Express", "FastAPI", "Streamlit"],
    illustration: "canopy",
  },
  {
    id: "data",
    title: "Data / AI",
    metaphor: localized("Dữ liệu trở thành quyết định", "Data turned into decisions"),
    skills: ["SQL", "PostgreSQL", "MariaDB", "Firebase", "MongoDB", "Pandas", "NumPy", "scikit-learn", "PyTorch"],
    illustration: "stream",
  },
];

export const projects: Project[] = [
  {
    slug: "ai-image-detection-platform",
    title: "AI-Generated Image Detection Platform",
    description: localized(
      "Phát triển và đánh giá EfficientNetV2, ConvNeXt và ResNet50 để phân loại ảnh thật/AI với F1-score xấp xỉ 98,6%; kết hợp local inference, Gemini multimodal, Grad-CAM, dashboard Next.js và Chrome Extension.",
      "Developed and evaluated EfficientNetV2, ConvNeXt, and ResNet50 for authentic/AI image classification at approximately 98.6% F1; combined local inference, Gemini multimodal analysis, Grad-CAM, a Next.js dashboard, and a Chrome Extension.",
    ),
    period: localized("Tháng 4–5/2026", "April–May 2026"),
    tags: ["PyTorch", "EfficientNetV2", "FastAPI", "Next.js", "Gemini AI"],
    links: [{ kind: "repository", href: "https://github.com/nvtank/AI_Image_Detector" }],
    thumbnail: "/projects/ai-image-detector.webp",
    size: "large",
    leafVariant: 1,
  },
  {
    slug: "cloud-native-self-healing",
    title: "Cloud-Native Self-Healing Platform for Kubernetes",
    description: localized(
      "Nền tảng phát hiện và tự khắc phục OOMKilled, stuck-service và queue-backlog bằng AI-assisted remediation, GitOps, post-action verification, escalation và immutable audit logging; hạ tầng AWS/EKS được bảo vệ bằng IAM/IRSA, KMS, NetworkPolicy và Kyverno.",
      "A platform that detects and remediates OOMKilled, stuck-service, and queue-backlog incidents with AI-assisted remediation, GitOps, post-action verification, escalation, and immutable audit logging; secured on AWS/EKS with IAM/IRSA, KMS, NetworkPolicy, and Kyverno.",
    ),
    period: localized("Tháng 6/2026", "June 2026"),
    tags: ["AWS", "EKS", "Terraform", "Argo CD", "Prometheus", "FastAPI"],
    links: [{ kind: "repository", href: "https://github.com/nvtank/Cloud-Native-Self-Heal-System" }],
    thumbnail: "/projects/cloud-platform.webp",
    size: "standard",
    leafVariant: 2,
  },
  {
    slug: "instacart-data-warehouse",
    title: "Instacart Data Warehouse & Analytics",
    description: localized(
      "Xây data warehouse MariaDB theo constellation schema với fact table phân vùng, ETL Python theo chunk cho hơn 36 triệu dòng, dashboard Streamlit và mô hình K-Means/FP-Growth.",
      "Built a MariaDB data warehouse with a constellation schema and partitioned fact tables, chunked Python ETL for 36M+ rows, a Streamlit dashboard, and K-Means/FP-Growth analytics.",
    ),
    period: localized("Tháng 9/2025–1/2026", "September 2025–January 2026"),
    tags: ["MariaDB", "Python", "Streamlit", "scikit-learn", "mlxtend"],
    links: [{ kind: "repository", href: "https://github.com/nvtank/nvtank-InstacartDataWareHouse" }],
    thumbnail: "/projects/observability-stream.webp",
    size: "standard",
    leafVariant: 3,
  },
  {
    slug: "ai-assistant-da-nang",
    title: "AI Assistant for Da Nang",
    description: localized(
      "Tourism MVP với gợi ý theo ngữ cảnh, one-tap Grab deep linking, Places/Weather và Gemini; bổ sung bản đồ báo cáo sự cố thời gian thực bằng Socket.IO và Firebase.",
      "A tourism MVP with context-aware recommendations, one-tap Grab deep linking, Places/Weather data, and Gemini; plus a real-time incident reporting map using Socket.IO and Firebase.",
    ),
    period: localized("Tháng 10–12/2025", "October–December 2025"),
    tags: ["Next.js", "TypeScript", "Express", "Firebase", "Socket.IO"],
    links: [{ kind: "repository", href: "https://github.com/nvtank/AI_Assistant_DN" }],
    thumbnail: "/projects/response-map.webp",
    size: "standard",
    leafVariant: 4,
  },
  {
    slug: "nixos-config",
    title: "NixOS Configuration",
    description: localized(
      "Cấu hình NixOS dạng module quản lý bằng Flakes, tổ chức môi trường phát triển có khả năng tái tạo cho web, mobile và system programming.",
      "A modular NixOS configuration managed with Flakes, providing a reproducible development environment for web, mobile, and systems programming.",
    ),
    period: localized("System Engineering", "System Engineering"),
    tags: ["NixOS", "Nix Flakes", "Zsh", "Docker", "GNOME"],
    links: [{ kind: "repository", href: "https://github.com/nvtank/NixOSConfig" }],
    thumbnail: "/projects/delivery-garden.webp",
    size: "standard",
    leafVariant: 1,
  },
  {
    slug: "keyhub",
    title: "KeyHub",
    description: localized(
      "Nền tảng full-stack xây dựng với Next.js 15 và MongoDB, tích hợp xác thực, thanh toán PayOS, quản lý media Cloudinary, dashboard dữ liệu và trải nghiệm 3D.",
      "A full-stack platform built with Next.js 15 and MongoDB, integrating authentication, PayOS payments, Cloudinary media management, analytics dashboards, and 3D experiences.",
    ),
    period: localized("Full-Stack Product", "Full-Stack Product"),
    tags: ["Next.js", "MongoDB", "NextAuth", "PayOS", "Three.js"],
    links: [{ kind: "repository", href: "https://github.com/nvtank/KeyHub" }],
    thumbnail: "/projects/collab-canopy.webp",
    size: "standard",
    leafVariant: 2,
  },
];

export const awards: Award[] = [
  {
    id: "best-web-design-2024",
    title: localized("Giải Ba — Best Web Design", "Third Prize — Best Web Design"),
    year: "2024",
    level: localized("Vietnam–Korea University of Information and Communication Technology", "Vietnam–Korea University of Information and Communication Technology"),
    highlight: false,
    pathPosition: 8,
  },
  {
    id: "english-talent-2024",
    title: localized("Giải Tư — English Talent Competition", "Fourth Prize — English Talent Competition"),
    year: "2024",
    level: localized("Vietnam–Korea University of Information and Communication Technology", "Vietnam–Korea University of Information and Communication Technology"),
    highlight: false,
    pathPosition: 24,
  },
  {
    id: "super-best-web-design-2025",
    title: localized("Giải Ba — Super Best Web Design", "Third Prize — Super Best Web Design"),
    year: "2025",
    level: localized("Vietnam–Korea University of Information and Communication Technology", "Vietnam–Korea University of Information and Communication Technology"),
    highlight: false,
    pathPosition: 40,
  },
  {
    id: "grab-beyond-2025",
    title: localized("Promising Award — Grab the Beyond", "Promising Award — Grab the Beyond"),
    year: "2025",
    level: localized("Giải thưởng cấp quốc gia · Grab", "National-level award · Grab"),
    highlight: true,
    pathPosition: 57,
  },
  {
    id: "xbrain-hackathon-2026",
    title: localized("Giải Nhất — xbrain Hackathon", "First Prize — xbrain Hackathon"),
    year: "2026",
    level: localized("xbrain", "xbrain"),
    highlight: false,
    pathPosition: 75,
  },
  {
    id: "ict-hackathon-2026",
    title: localized("Giải Ba — ICT Community Innovation Hackathon", "Third Prize — ICT Community Innovation Hackathon"),
    year: "2026",
    level: localized("KOICA CIAT · WFK Korea · Vietnam", "KOICA CIAT · WFK Korea · Vietnam"),
    highlight: false,
    pathPosition: 92,
  },
];
