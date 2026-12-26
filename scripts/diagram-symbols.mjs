// Original monochrome symbols for services with no embedded vendor asset.
import { readFileSync } from "node:fs";

const paths = {
  screen: "M3 4h18v12H3zM8 20h8M12 16v4M3 8h18M6 6h.1",
  code: "m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16",
  server: "M3 4h18v6H3zM3 14h18v6H3zM6 7h1m-1 10h1m8-10h3m-3 10h3",
  store:
    "M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  chart: "M3 3v18h18M7 16v-4m5 4V6m5 10V9",
  file: "M5 2h9l5 5v15H5zM14 2v6h5M9 13h6m-6 4h5",
  user: "M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21a8 7 0 0 1 16 0",
  chip: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  network: "M9 3h6v5H9zM3 16h6v5H3zm12 0h6v5h-6zM12 8v4m-6 4v-4h12v4",
  group: "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  cube: "m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5",
  map: "M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17",
  graph: "M2 12h5l3-8 4 16 3-8h5",
  terminal: "M2 4h20v16H2zM6 9l3 3-3 3m6 0h5",
  image: "M3 4h18v16H3zM3 17l5-5 4 4 4-6 5 6M8 8a1 1 0 1 1 0 .1",
  phone: "M6 2h12v20H6zM10 18h4M11 5h2",
  gear: "M3 6h6m4 0h8M3 12h11m4 0h3M3 18h2m4 0h12M9 4h4v4H9zm5 6h4v4h-4zm-9 6h4v4H5z",
  cart: "M2 4h3l3 12h11l3-9H6M10 20a1 1 0 1 1 0 .1M18 20a1 1 0 1 1 0 .1",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3",
  check: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M8 12l3 3 5-6",
  ticket: "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM14 5v3m0 3v2m0 3v3",
};
const icons = {};
for (const [k, d] of Object.entries(paths)) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 40 40"><rect x=".5" y=".5" width="39" height="39" rx="10" fill="#e7f0ff" stroke="#c5dcfa"/><path transform="translate(8 8)" d="' +
    d +
    '" fill="none" stroke="#1551a5" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"/></svg>';
  icons[k] = Buffer.from(svg).toString("base64");
}
for (const name of [
  "eks",
  "ec2",
  "s3",
  "dynamodb",
  "firehose",
  "lambda",
  "sqs",
  "sns",
])
  icons[name] = readFileSync("public/aws/" + name + ".svg").toString("base64");
export { icons };

// Ordered symbols, scope captions and any non-linear connections. Numbers
// refer to the node order in the explanatory text, not an assumed request path.
export const views = {
  "cloud-native-self-healing": [
    "graph server sqs eks cube sns",
    "Alert intake",
    "Recovery & escalation",
    ["01", "12", "23", "34", "35"],
  ],
  "cloud-native-self-healing-audit": [
    "server dynamodb eks firehose s3 user",
    "Incident state",
    "Audit delivery",
    ["01", "21", "23", "34", "45"],
  ],
  "ai-image-detection-platform": [
    "image server chip image chip screen",
    "Local inference",
    "Evidence & review",
    ["01", "12", "23", "35", "45", "14"],
  ],
  driveiq: [
    "terminal server graph screen store chart",
    "Vehicle telemetry",
    "Feedback & replay",
    ["01", "12", "23", "24", "45"],
  ],
  "ai-assistant-da-nang": [
    "user server map store network map",
    "Trip planning",
    "Incident feed",
    ["01", "12", "03", "34", "45"],
  ],
  keyhub: [
    "cube cart server lock store user",
    "Storefront",
    "Payment & history",
    ["01", "12", "23", "24", "45"],
  ],
  tixflow: [
    "screen server store lock ticket check",
    "Seat selection",
    "Payment & admission",
  ],
  "instacart-data-warehouse": [
    "file gear store code group chart",
    "Ingestion",
    "Query sources",
    ["01", "12", "23", "35", "45"],
  ],
  "nixos-config": [
    "code gear user screen terminal screen",
    "System build",
    "Desktop sessions",
    ["01", "12", "23", "34", "35"],
  ],
  "end4-pc": ["screen terminal code group", "Hyprland", "Quickshell"],
  "infra-sentinel": [
    "network group network cube",
    "Service discovery",
    "Request routing",
  ],
  "capstone-phase2": [
    "code eks gear ec2",
    "Infrastructure",
    "Compute capacity",
  ],
  sentinelops: ["eks graph code chart", "Telemetry", "Service objectives"],
  "budgetbot-aws": [
    "screen s3 sqs lambda chip store",
    "Statement ingestion",
    "Processing & storage",
  ],
  "sos-flow": ["phone server store map", "Report intake", "Dispatch"],
  amxstore: ["phone server store screen", "Customer", "Fulfilment"],
  "card-lenis": ["file screen cube image", "Interaction", "Renderer"],
  pongsocket: ["user screen network screen", "Session", "Match"],
  "asteroidlandingship-game": [
    "gear cube chip check",
    "Player controls",
    "Simulation",
  ],
  "autoparts-android": [
    "phone code store phone",
    "Android client",
    "Product details",
  ],
  "ai-resume-analysis": ["screen file chip chart", "Applicant", "Analysis"],
  "tourism-hue": ["user screen file map", "Navigation", "Guide"],
  "tourism-hanoi": ["user network file map", "Discovery", "Destination"],
  gsap: ["file group gear screen", "Page layout", "Playback"],
  "studentsystem-springboot": [
    "screen server gear store",
    "Request",
    "Persistence",
  ],
  "watchstore-springboot": [
    "lock server gear store",
    "Login",
    "Account service",
  ],
  "soccerstore-springboot": [
    "screen server gear store",
    "Storefront",
    "Database access",
  ],
  "fooddelivery-android": [
    "phone file group cart",
    "Product details",
    "Selection",
  ],
  "collect-facial-data": [
    "user image gear file",
    "Acquisition",
    "Dataset preparation",
  ],
  "datawarehouse-emotion": ["image gear store chart", "ETL", "Modeling"],
  quizzwebsite: ["store server screen check", "Quiz content", "Learner"],
  manageinternet: ["user file screen store", "Customer", "Administration"],
  workspace: ["screen file server store", "Workspace", "Tracker service"],
  "jira-kanban": [
    "group screen server cube",
    "Project root",
    "Directories",
    ["01", "02", "03"],
  ],
  nextjsconfig: ["code group gear screen", "Application", "Presentation"],
  "lab-ex-aws-w5": ["screen terminal network code", "HTTP", "Local service"],
  xbrainofficial: [
    "user network lock store phone chart",
    "Presence",
    "Shared office",
    ["01", "12", "23", "14", "35"],
  ],
  cotyphu: [
    "user network chip map store chart",
    "Room",
    "Turn",
    ["01", "12", "23", "34", "25"],
  ],
  "soroban-smartcontract": [
    "user server store cube lock check",
    "Application",
    "Stellar Testnet",
  ],
  demouiux: [
    "phone server user check store ticket",
    "Pickup",
    "Credit & rewards",
  ],
  ticketflowv2: ["code gear check network", "Review", "Release"],
  ailsudang: ["file store chip chart", "Input", "Evidence"],
  chessgame: ["screen gear server store", "Player", "Room"],
  examsaa: ["lock server screen chart", "Access", "Practice"],
  "ai-intelligent-warehouse-management": [
    "screen file server store",
    "Client",
    "Service",
  ],
  "xbrain-phase2": ["code cube graph check", "Release", "Verification"],
  xbrain: ["user gear store chip", "Conversation", "Grounding"],
  "g2-costctl": ["terminal server file check", "Query", "Cleanup"],
  "solutions-allyai": ["lock screen server store", "Administration", "Website"],
  "gomugomu-face-stretch-full": [
    "image user gear screen",
    "Tracking",
    "Effect",
  ],
  "multi-platform-ex": ["map network code phone", "Data", "Interface"],
  "gameprogramming-ex": ["terminal code cube image", "Control", "World"],
  "tourism-website": ["map cart file user", "Discovery", "Booking"],
  "ai-flash-card-learning": ["screen server chip check", "Request", "Practice"],
  orderfoodwebsite: ["file cart lock store", "Selection", "Fulfilment"],
  pro5: ["user group graph image", "Profile", "Work"],
  "datawarehouse-emotionanalysis": [
    "file store gear chart",
    "Ingestion",
    "Analysis",
  ],
  "nvtank-sentiment-analysis": ["file gear chip chart", "Text", "Result"],
  "curd-dnt": ["screen server file store", "Request", "Persistence"],
  "compuer-manager-system": ["screen gear store file", "Interface", "Records"],
  "oop-ktx-2024-n1": ["screen gear group store", "View", "Model"],
  "tank-shoes-shop": [
    "screen network server store",
    "Administration",
    "Service",
  ],
  pingponggame: ["terminal group cube check", "Players", "Match"],
  "advanced-java-exercises": ["file code group terminal", "Contract", "Use"],
  "shoesshop-web": ["screen group file user", "Opening", "Content"],
  "auto-showroom": ["cube cart server store", "Visitors", "Service"],
};
