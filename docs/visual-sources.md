# Image sources

Every image on the site shows one of the projects or its owner. Stock photographs and generated artwork were removed on 26 December 2026.

| Folder                       | Content                                                              |
| ---------------------------- | -------------------------------------------------------------------- |
| `public/*.jpg`, `portrait.*` | Original portrait, event and award photographs supplied by the owner |
| `public/works/shots/`        | 149 captures of the projects, listed below                           |
| `public/works/covers/`       | One 1080 × 608 preview per index entry, cropped from its captures    |
| `public/films/works/`        | Silent loops and posters built from the same captures                |
| `public/works/share.jpg`     | The twelve featured posters, used by the link preview                |
| `public/diagrams/`           | Architecture drawings generated from `content/cases.json`            |
| `public/aws/`                | Official AWS service icons, see [SOURCE.md](../public/aws/SOURCE.md) |

## How the captures were made

- **Live site** means the deployed demo, opened on 26 December 2026.
- **Local run** means the public source was started locally. It used the seed or sample data in the repository. Where a database was unavailable, the same sample records were served by a stub.
- **Repository file** means the image was already committed as documentation or evidence. Some are cropped to leave out account details.
- **Source file** and **Terminal output** show real code or a real command result in a plain editor frame.

Captions live in `content/screens.json`. A project page shows them in rows and opens each one enlarged. Some interfaces display their own demo photography. Those pictures belong to the captured project.

## Films

`pnpm build:films` renders the 24 loops from `scripts/films/scenes.mjs` with Playwright and ffmpeg, then joins them into `repository-studies.mp4`. Each featured project has an eight-second cover and a six-second close-up named `<project id>-study`. Pass project ids to rebuild a few, or `--posters` for the still frames. No interface content is added or simulated in the films.

## Captures

| File                                       | Caption                                                | Source                                                                                                       |
| ------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| cloud-native-self-healing-1.webp           | Cluster and AWS services in the private sandbox design | Repository file `Cloud-Native-Self-Heal-System/capstone/tf-3/cdo-1/assets/Network Diagram.png`               |
| cloud-native-self-healing-2.webp           | Fast and slow recovery lanes, step by step             | Repository file `Cloud-Native-Self-Heal-System/capstone/tf-3/cdo-1/assets/workflow.jpg`                      |
| cloud-native-self-healing-3.webp           | Availability zones, endpoints and trigger alerts       | Repository file `Cloud-Native-Self-Heal-System/capstone/tf-3/cdo-1/assets/architecture.png`                  |
| cloud-native-self-healing-4.webp           | Private subnets and Karpenter-managed nodes            | Repository file `Cloud-Native-Self-Heal-System/capstone/tf-3/cdo-1/assets/W11.drawio-3.png`                  |
| ai-image-detection-platform-1.webp         | Robustness results from the repository CSV files       | Chart drawn from the CSV results in the repository                                                           |
| ai-image-detection-platform-2.webp         | Validation F1 across 15 training epochs                | Chart drawn from the CSV results in the repository                                                           |
| ai-image-detection-platform-3.webp         | Chrome extension popup                                 | Local run                                                                                                    |
| driveiq-1.webp                             | Fleet dashboard after replaying three sample trips     | Local run                                                                                                    |
| driveiq-2.webp                             | In-car alert during the critical trip                  | Local run                                                                                                    |
| driveiq-3.webp                             | Coaching report for the critical trip                  | Local run                                                                                                    |
| ai-assistant-da-nang-1.webp                | Trip planner form                                      | Local run                                                                                                    |
| ai-assistant-da-nang-2.webp                | Assistant with quick questions                         | Local run                                                                                                    |
| ai-assistant-da-nang-3.webp                | Ride hand-off screen in demo mode                      | Local run                                                                                                    |
| keyhub-1.webp                              | Animated landing section                               | Local run                                                                                                    |
| keyhub-2.webp                              | Scroll-driven product reveal                           | Local run                                                                                                    |
| keyhub-3.webp                              | Storefront entrance                                    | Local run                                                                                                    |
| keyhub-4.webp                              | Kinetic headline around the product                    | Local run                                                                                                    |
| tixflow-1.webp                             | Home page                                              | Local run                                                                                                    |
| tixflow-2.webp                             | Live seat map with three seats selected                | Local run                                                                                                    |
| tixflow-3.webp                             | Issued ticket with QR code                             | Local run                                                                                                    |
| tixflow-4.webp                             | Organizer dashboard on seeded data                     | Local run                                                                                                    |
| tixflow-5.webp                             | Seat view preview                                      | Local run                                                                                                    |
| tixflow-6.webp                             | Administration overview                                | Local run                                                                                                    |
| instacart-data-warehouse-1.webp            | Overview                                               | Repository file `nvtank-InstacartDataWareHouse/docs/assets/dashboard-overview.png`                           |
| instacart-data-warehouse-2.webp            | Shopping rhythm by hour and day                        | Repository file `nvtank-InstacartDataWareHouse/docs/assets/dashboard-shopping-rhythm.png`                    |
| instacart-data-warehouse-3.webp            | Product analysis                                       | Repository file `nvtank-InstacartDataWareHouse/docs/assets/dashboard-products.png`                           |
| instacart-data-warehouse-4.webp            | Customer segments                                      | Repository file `nvtank-InstacartDataWareHouse/docs/assets/dashboard-customer-segments.png`                  |
| instacart-data-warehouse-5.webp            | Departments                                            | Repository file `nvtank-InstacartDataWareHouse/docs/assets/dashboard-departments.png`                        |
| instacart-data-warehouse-6.webp            | Warehouse explorer                                     | Repository file `nvtank-InstacartDataWareHouse/docs/assets/dashboard-warehouse-explorer.png`                 |
| nixos-config-1.webp                        | Hyprland desktop with calendar and notes widgets       | Repository file `nixos-hyprland-workstation/docs/images/hyprland-desktop.png`                                |
| nixos-config-2.webp                        | Flake inputs pin every source                          | Source file from the repository                                                                              |
| nixos-config-3.webp                        | System widgets and workspace bar                       | Repository file `nixos-hyprland-workstation/docs/images/hyprland-desktop.png`                                |
| xbrainofficial-1.webp                      | Workspace with 50 desks                                | Repository file `XbrainOfficial/docs/screenshots/workspace.jpg`                                              |
| xbrainofficial-2.webp                      | Floor plan from above                                  | Repository file `XbrainOfficial/docs/screenshots/overview.jpg`                                               |
| xbrainofficial-3.webp                      | Thuận Phước bridge through the glass at night          | Repository file `XbrainOfficial/docs/screenshots/bridge-night.jpg`                                           |
| xbrainofficial-4.webp                      | Avatar creator                                         | Repository file `XbrainOfficial/docs/screenshots/avatar-creator.jpg`                                         |
| xbrainofficial-5.webp                      | The same view by day                                   | Repository file `XbrainOfficial/docs/screenshots/bridge-day.jpg`                                             |
| cotyphu-1.webp                             | A new game on the 32-tile Vietnam board                | Local run                                                                                                    |
| cotyphu-2.webp                             | Online lobby with four characters                      | Local run                                                                                                    |
| cotyphu-3.webp                             | A city card during a bot turn                          | Local run                                                                                                    |
| cotyphu-4.webp                             | Dice in the air                                        | Local run                                                                                                    |
| soroban-smartcontract-1.webp               | Landing page on the live demo                          | Live site                                                                                                    |
| soroban-smartcontract-2.webp               | Public ledger with 28 recorded actions, live demo      | Live site                                                                                                    |
| soroban-smartcontract-3.webp               | Both keys must approve the same amount                 | Live site                                                                                                    |
| soroban-smartcontract-4.webp               | The contract function behind each step                 | Live site                                                                                                    |
| demouiux-1.webp                            | Station overview for the administrator                 | Local run                                                                                                    |
| demouiux-2.webp                            | Household home                                         | Local run                                                                                                    |
| demouiux-3.webp                            | Rewards                                                | Local run                                                                                                    |
| demouiux-4.webp                            | Collector home                                         | Local run                                                                                                    |
| demouiux-5.webp                            | Sorting guide                                          | Local run                                                                                                    |
| demouiux-6.webp                            | Collection points above capacity                       | Local run                                                                                                    |
| end4-pc-1.webp                             | Display settings in the upstream shell                 | Repository file `end4-pC/screenshots/6.png`                                                                  |
| infra-sentinel-1.webp                      | SLO dashboard at 1,000 simulated users                 | Repository file `cloud-sentinel/docs/evidence/mandate-19/real-2026-07-30/baseline/u1000/grafana-slo.png`     |
| infra-sentinel-2.webp                      | Headless services for client-side gRPC balancing       | Source file from the repository                                                                              |
| infra-sentinel-3.webp                      | Production architecture                                | Repository file `cloud-sentinel/docs/assets/readme/production-architecture.png`                              |
| infra-sentinel-4.webp                      | Checkout trace in Jaeger                               | Repository file `cloud-sentinel/docs/docx_cdo01/jaeger-optimized-waterfall.png`                              |
| capstone-phase2-1.webp                     | Karpenter controller role in Terraform                 | Source file from the repository                                                                              |
| capstone-phase2-2.webp                     | EKS nodes across private subnets                       | Repository file `Cloud-Native-Self-Heal-System/capstone/tf-3/cdo-1/assets/W11.drawio-3.png`                  |
| sentinelops-1.webp                         | Operator dashboard on demo data                        | Local run                                                                                                    |
| sentinelops-2.webp                         | Evidence and service dependency graph                  | Local run                                                                                                    |
| sentinelops-3.webp                         | Root cause analysis with a weighted score              | Local run                                                                                                    |
| sentinelops-4.webp                         | Remediation waiting for approval                       | Local run                                                                                                    |
| sentinelops-5.webp                         | AWS reference architecture                             | Repository file `SentinelOps/docs/assets/sentinelops-aws-architecture.png`                                   |
| budgetbot-aws-1.webp                       | Spending overview and budget alarm                     | Repository file `hackathon_aws/evidence/images/18_frontend_budget_alarm.png`                                 |
| budgetbot-aws-2.webp                       | AI coach answering from uploaded statements            | Repository file `hackathon_aws/evidence/images/23_frontend_ai_chat.png`                                      |
| budgetbot-aws-3.webp                       | Statement upload                                       | Repository file `hackathon_aws/evidence/images/07_frontend_upload_page.png`                                  |
| auto-showroom-1.webp                       | 3D showroom on the home page                           | Local run                                                                                                    |
| auto-showroom-2.webp                       | Vehicle page                                           | Local run                                                                                                    |
| auto-showroom-3.webp                       | Parts and accessories shop                             | Local run                                                                                                    |
| auto-showroom-4.webp                       | Gallery section                                        | Local run                                                                                                    |
| sos-flow-1.webp                            | Dispatch overview after the 12-event drill             | Local run                                                                                                    |
| sos-flow-2.webp                            | Explained priority score for one report                | Local run                                                                                                    |
| sos-flow-3.webp                            | Citizen report form                                    | Local run                                                                                                    |
| sos-flow-4.webp                            | Rescue teams                                           | Local run                                                                                                    |
| amxstore-1.webp                            | Web storefront                                         | Local run                                                                                                    |
| amxstore-2.webp                            | Racket details using the seed catalog                  | Local run                                                                                                    |
| card-lenis-1.webp                          | Smooth-scroll opening scene                            | Local run                                                                                                    |
| pongsocket-1.webp                          | Main menu                                              | Local run                                                                                                    |
| pongsocket-2.webp                          | Room waiting for a second player                       | Local run                                                                                                    |
| pongsocket-3.webp                          | A match between two clients over UDP                   | Local run                                                                                                    |
| pongsocket-4.webp                          | Lobby with an open room                                | Local run                                                                                                    |
| asteroidlandingship-game-1.webp            | Scene arranged from the game sprites                   | Scene arranged from the game art in the repository                                                           |
| asteroidlandingship-game-2.webp            | Main menu background                                   | Game art in the repository                                                                                   |
| asteroidlandingship-game-3.webp            | Thrust and landing settings in Lander.cs               | Source file from the repository                                                                              |
| autoparts-android-1.webp                   | Web administration on built-in sample data             | Local run                                                                                                    |
| autoparts-android-2.webp                   | Cart screen in Jetpack Compose                         | Source file from the repository                                                                              |
| ai-resume-analysis-1.webp                  | Analysis of a sample resume                            | Local run                                                                                                    |
| ai-resume-analysis-2.webp                  | Saved analyses from the sample set                     | Local run                                                                                                    |
| ai-resume-analysis-3.webp                  | Home page                                              | Local run                                                                                                    |
| tourism-hue-1.webp                         | Home page                                              | Local run                                                                                                    |
| tourism-hanoi-1.webp                       | Home page                                              | Local run                                                                                                    |
| gsap-1.webp                                | Spotlight scene midway through the scroll              | Local run                                                                                                    |
| gsap-2.webp                                | Timeline configuration                                 | Source file from the repository                                                                              |
| studentsystem-springboot-1.webp            | Student form and list                                  | Local run                                                                                                    |
| studentsystem-springboot-2.webp            | REST controller                                        | Source file from the repository                                                                              |
| watchstore-springboot-1.webp               | Home page templates                                    | Local run                                                                                                    |
| watchstore-springboot-2.webp               | Login controller                                       | Source file from the repository                                                                              |
| soccerstore-springboot-1.webp              | Administration on built-in sample data                 | Local run                                                                                                    |
| soccerstore-springboot-2.webp              | Storefront                                             | Local run                                                                                                    |
| fooddelivery-android-1.webp                | Product detail screen in Jetpack Compose               | Source file from the repository                                                                              |
| collect-facial-data-1.webp                 | Anonymisation step before a dataset is shared          | Source file from the repository                                                                              |
| datawarehouse-emotion-1.webp               | Lineage graph in dbt docs                              | Local run                                                                                                    |
| datawarehouse-emotion-2.webp               | Fact table documentation                               | Local run                                                                                                    |
| quizzwebsite-1.webp                        | Question screen with a sample quiz                     | Local run                                                                                                    |
| manageinternet-1.webp                      | Station sign-in                                        | Local run                                                                                                    |
| manageinternet-2.webp                      | Session window with orders and chat                    | Local run                                                                                                    |
| workspace-1.webp                           | Weekly planner on sample tasks                         | Local run                                                                                                    |
| jira-kanban-1.webp                         | Spring Boot dependencies for the starter               | Source file from the repository                                                                              |
| nextjsconfig-1.webp                        | Root layout of the starter                             | Source file from the repository                                                                              |
| lab-ex-aws-w5-1.webp                       | Lambda function behind API Gateway                     | Repository file `lab-ex-aws-w5/Screenshot From 2026-05-15 19-06-07.png`                                      |
| ticketflowv2-1.webp                        | Landing page on the live demo                          | Live site                                                                                                    |
| ticketflowv2-2.webp                        | Booking guide on the live demo                         | Live site                                                                                                    |
| ticketflowv2-3.webp                        | About the team project                                 | Live site                                                                                                    |
| ailsudang-1.webp                           | Two answers with page references                       | Local run                                                                                                    |
| chessgame-1.webp                           | Four players on a 14 × 14 board                        | Local run                                                                                                    |
| chessgame-2.webp                           | Rules engine test run                                  | Terminal output from a local run                                                                             |
| chessgame-3.webp                           | Board and map themes                                   | Local run                                                                                                    |
| examsaa-1.webp                             | Access page of the private site                        | Live site                                                                                                    |
| ai-intelligent-warehouse-management-1.webp | Milestone page in the web app                          | Local run                                                                                                    |
| xbrain-phase2-1.webp                       | A failed analysis stops the canary                     | Repository file `xbrain-phase2/w8/k8s-aws-minikube-lab/evidence/w9-obs-canary/04-auto-abort-rollout.png.png` |
| xbrain-phase2-2.webp                       | Workload created by Argo CD                            | Repository file `xbrain-phase2/w8/k8s-aws-minikube-lab/evidence/w9-gitops/04-web-namespace-resources.png`    |
| xbrain-phase2-3.webp                       | Success-rate rule that guards the rollout              | Source file from the repository                                                                              |
| xbrain-phase2-4.webp                       | Healthy rollout after the rollback                     | Repository file `xbrain-phase2/w8/k8s-aws-minikube-lab/evidence/w9-obs-canary/12-final-api-healthy.png`      |
| xbrain-phase2-5.webp                       | Image build, scan and signing workflow                 | Repository file `xbrain-phase2/w10/temp/evidence/github_action.png`                                          |
| xbrain-1.webp                              | Orchestrator that combines retrieval and tools         | Source file from the repository                                                                              |
| xbrain-2.webp                              | Chat page prototype                                    | Local run                                                                                                    |
| g2-costctl-1.webp                          | Test run and command list                              | Terminal output from a local run                                                                             |
| solutions-allyai-1.webp                    | Home page                                              | Local run                                                                                                    |
| solutions-allyai-2.webp                    | Partners and benefits                                  | Local run                                                                                                    |
| gomugomu-face-stretch-full-1.webp          | Local face warp module                                 | Source file from the repository                                                                              |
| multi-platform-ex-1.webp                   | Weather lab service                                    | Source file from the repository                                                                              |
| gameprogramming-ex-1.webp                  | Platformer level arranged from the lab assets          | Scene arranged from the game art in the repository                                                           |
| gameprogramming-ex-2.webp                  | Player movement script                                 | Source file from the repository                                                                              |
| tourism-website-1.webp                     | Tour search                                            | Local run                                                                                                    |
| ai-flash-card-learning-1.webp              | Topic prompt and suggestions                           | Local run                                                                                                    |
| orderfoodwebsite-1.webp                    | Row-level security policies for carts and orders       | Source file from the repository                                                                              |
| orderfoodwebsite-2.webp                    | Menu page with the seeded dishes, photos not loaded    | Local run                                                                                                    |
| pro5-1.webp                                | First personal site                                    | Local run                                                                                                    |
| datawarehouse-emotionanalysis-1.webp       | Fact model in dbt                                      | Source file from the repository                                                                              |
| nvtank-sentiment-analysis-1.webp           | Streamlit script                                       | Source file from the repository                                                                              |
| curd-dnt-1.webp                            | Product routes                                         | Source file from the repository                                                                              |
| compuer-manager-system-1.webp              | Dashboard controller                                   | Source file from the repository                                                                              |
| oop-ktx-2024-n1-1.webp                     | Dormitory model                                        | Source file from the repository                                                                              |
| tank-shoes-shop-1.webp                     | Controller that adds a pair of shoes                   | Source file from the repository                                                                              |
| tank-shoes-shop-2.webp                     | Administration shell                                   | Local run                                                                                                    |
| pingponggame-1.webp                        | A rally with three lives each                          | Local run                                                                                                    |
| advanced-java-exercises-1.webp             | Interface exercise                                     | Source file from the repository                                                                              |
| shoesshop-web-1.webp                       | Landing section                                        | Local run                                                                                                    |
| shoesshop-web-2.webp                       | Product grid                                           | Local run                                                                                                    |
