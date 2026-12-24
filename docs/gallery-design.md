# Portfolio redesign and implementation brief

## Updated scope

Replace the entire public experience. Open on selected projects, with persistent controls at four corners. Recreate the spatial behavior and navigation hierarchy observed on [Jesper Landberg](https://jesperlandberg.com/) using Nguyen Van Tuan Anh's actual work, photos and contact destinations. No imported design source or proprietary media. Present projects first on every screen size. Keep profile, awards, career, skills, field notes, repository filters, project film and contact accessible from the new views. Use contact in place of a newsletter the owner does not operate.

### Observations from the live site

At 1440 × 900, the cards form a continuous horizontal wave with a subtle perspective floor. The foreground panel occupies about half the viewport width. The curved upper and lower edges follow screen position even when a different project enters the foreground. At 390 × 844 the covers become a single vertical strip. The [full index](https://jesperlandberg.com/full) uses a centered block of project names. Profile has a circular optical treatment. Project details expand into a light, scrollable sheet, with brief text on the left, large imagery on the right and the close control in the upper corner.

### Engineering and acceptance criteria

| Effect | Reference | Implementation | Fallback | Verification |
|---|---|---|---|---|
| Curved project ribbon | [Codrops camera path](https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/), [Three](https://threejs.org/docs/) | Animate a perspective camera along the carousel axis. Derive a continuous depth wave from each vertex's camera-relative position and maintain a narrow projected gap. Share samples with the DOM labels. | Horizontal CSS cards or vertical list | Sample edges and midpoints at both aspect ratios. Inspect Chrome frames for visible seams. |
| Velocity | [Codrops panel motion](https://tympanus.net/codrops/2026/03/09/building-a-scroll-reactive-3d-gallery-with-three-js-velocity-and-mood-based-backgrounds/) | Pass bounded signed velocity to the vertex shader. Vary bend and texture offset using the same playhead. | No bend on reduced motion | Reverse, coast, check zero velocity at rest. |
| Continuous gallery | [Observer](https://gsap.com/docs/v3/Plugins/Observer/), [Lenis](https://github.com/darkroomengineering/lenis), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | A single GSAP clock and wrapped positions for desktop wheel, drag and arrows. The gallery handles its own loop. Only the open project uses Lenis for wheel input. | Native touch scrolling and anchor links | Test both boundaries, touch, keyboard and resize. |
| Featured ↔ Full | [Flip](https://gsap.com/docs/v3/Plugins/Flip/) | Preserve project IDs. Capture visible titles before the switch, move them to their index positions and retain the previous playhead. | Instant layout | Switch twice and open by name or card. |
| Card ↔ detail | [Codrops DOM mapping](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/) | GPU and DOM share measured bounds, move the cover from the selected area into a native dialog and back. Keep modal outside all animated ancestors. | Immediate detail with source link | Open side and center covers. Verify Escape, Back, focus, resize and scrolling. |
| Adaptive rendering | [R3F pitfalls](https://r3f.docs.pmnd.rs/advanced/pitfalls), [Drei](https://github.com/pmndrs/drei) | One lazy Three.js renderer, bounded DPR, decoded same-origin images, shared subdivided geometry. No per-frame React state. | Narrow screens, reduced motion, low power and lost GPU retain native controls | Compare mobile and desktop screenshots, browser tests and GPU loss. |

## Source review

Read [GSAP](https://github.com/greensock/gsap-skills) core, timeline, ScrollTrigger, plugins, React and performance, and [Three.js community](https://github.com/cesartevisual/threejs-skills) web, scene, shaders, R3F, interaction, performance, accessibility and testing skills (both MIT). Applied [Vercel](https://github.com/vercel-labs/agent-skills) React and web guidelines for lazy loading and native controls. React skill declares MIT. No root license confirmed for the Vercel collection. No skill installers.

Reviewed scene separation in [portfolio-3d](https://github.com/shavedXpixel/portfolio-3d), motion constants in [Solarisx](https://github.com/IridescentGlow/solarisx-portfolio), chapter composition in [Portfolio-cinematic](https://github.com/Rohithpranov07/Portfolio-cinematic) and [Nefers12](https://github.com/Nefers12/portfolio). Only the last had a confirmed root MIT code license. No external code or media copied from these repositories. See [visual credits](./visual-sources.md).

## Motion pass · 24 December 2026

**Acceptance brief.** Compare real interactions in Chrome at 1440 × 900 and touch emulation at 390 × 844. Capture the middle of each transition, then compare again after it settles. Every featured project should communicate its specific subject while the visitor stays still. Use locally authored silent films, legible posters, a global pause control and a useful alternative when video, WebGL or animation is unavailable. Keep the existing Next.js application and repository links.

**Baseline.** On the live [reference](https://jesperlandberg.com/) a cold entry requested three MP4s. Scrolling and opening [The Lookback](https://jesperlandberg.com/projects/the-lookback) loaded more. Dragging changed both the curvature and floor perspective. We also opened Casa Di Solare via Full, changed projects via the side strip, swiped through the mobile wrap and opened Nathan Riley. The previous local build had zero videos on the ribbon and case sheet. Escape lost focus. The gallery stopped at either end on mobile.

| Effect and reference | Implementation | Fallback | Check |
|---|---|---|---|
| Playing surfaces · [Three video example](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_materials_video.html), [VideoTexture](https://threejs.org/docs/pages/VideoTexture.html), [decoded frames](https://developer.mozilla.org/en-US/docs/Web/API/HTMLVideoElement/requestVideoFrameCallback) | Make two original loops per project, a visual identity and a product study. Drive the curved surface with the same video element as the DOM. Only load nearby clips, stop decoders out of view, transfer playback time to the case and redraw on decoded frames. | Editorial cover for failed playback, reduced motion and data saving. Explicit playback control. | Sample times and pixels at rest, count simultaneous decoders and test denied playback and tab changes. |
| Three bars, moving floor and pointer relief · [interaction analysis](https://animorio.com/en/journal/jesper-landberg-how-its-made/) | Expand three strips into the curved planes. Apply damped signed velocity and a short, fading trail of height gradients in screen space to displace light and image. | Use the three-second entrance on each full load. Keep the mark still with reduced motion. Keep real DOM buttons aligned with the bend. | Capture loading, pointer sweep, fast reversals, drag release and idle recovery. |
| Profile and Full · [design breakdown](https://rickcreates.com/design/r/2026-09-29-jesper-landberg), [GSAP](https://github.com/greensock/gsap-skills) | Sample a scene render target through an animated radial lens and show selectable HTML within the dark centre. Expand through the corners to Full, reveal shared titles, move a small tilted preview with the pointer. | CSS aperture and a DOM preview. Reserve gestures for scrolling on touch. | Inspect intermediate frames in both directions, repeated toggles, hover/focus and narrow screens. |
| Detail · [reference project](https://jesperlandberg.com/projects/casa-di-solare), [Flip](https://gsap.com/docs/v3/Plugins/Flip/) | Expand from live bounds into a white sheet with sticky text, autoplaying media, a scroll ring and directional neighbour transitions. Match the return target. | Instant modal, direct links and native scroll. | Open mid-drag, switch by side, close with Escape, navigate back, verify focus and playback. |
| Touch · [mobile gallery](https://jesperlandberg.com/) | Use vertical native scrolling with one accessible copy of each project, wrapping by a measured cycle and preserving the current card on resize. | Normal list without wrapping in reduced motion. | Swipe and overscroll both ways, open after wrapping, check the correct project on close. |

The rendering pass follows the installed Three r180 source and the MIT Three skills for shader output, postprocessing, event ownership, testing, resource disposal and accessible motion. GSAP timelines use scoped cleanup and a single input owner. The React and web interface guidelines inform lazy loading, focus, labels, animation interruption and pause behaviour. No external installers or new runtime libraries are required.

## Contributions and verification

The [GitHub account](https://github.com/nvtank) is the source of attribution. Verify public upstreams through GitHub's repositoriesContributedTo query and check merged pull requests authored by nvtank. Select specific work in Linux, AWS and Kubernetes. A fork alone does not qualify. Keep repository stars as a dated snapshot, and use links to GitHub for current counts. These records live in `components/showcase/contributions.ts`. No visitor requests to the GitHub API or client credentials are needed.

- Open `#contributions` from either project view. Check five repositories, nine individual merged PRs, three AWS results, two Linux results and three Kubernetes results. Escape returns to the previous view.
- In `#full`, select Search and Contributor to search upstreams by name, stack or owner. The five links open the author's merged work. Keep the eight filmed projects and the other 22 archive entries intact.
- Use the mouse wheel, drag or arrow keys on desktop. Open a project to inspect the sheet, move between projects and return with Escape. Swipe vertically on smaller touch screens. The pause control stops films. The browser checks cover desktop, tablet and mobile Chrome emulation. Physical devices and Safari need separate verification.

## Index and identity review

Use a project name and a specific subject where a short alias would be ambiguous. The selected titles follow the [TF3 workspace](https://github.com/nvtank/Cloud-Native-Self-Heal-System), [image detector](https://github.com/nvtank/AI_Image_Detector), [DriveIQ Loop](https://github.com/nvtank/Driver-Intelligence-Platform), [Đà Nẵng travel assistant](https://github.com/nvtank/AI_Assistant_DN), [KeyHub](https://github.com/nvtank/KeyHub), [TixFlow](https://github.com/nvtank/ticketflow-aws), [Instacart Decision Intelligence](https://github.com/nvtank/nvtank-InstacartDataWareHouse) and [NixOS Hyprland workstation](https://github.com/nvtank/nixos-hyprland-workstation). The old NixOSConfig URL resolves to the same workstation, so it appears once. The EKS infrastructure PR links to the upstream repository separately from the TF3 project sheet.

The 35 entries in Full use eight film posters and 27 local [archive images](./archive-art.md). A mouse or keyboard opens a floating preview offset from the active row. Touch and reduced motion use thumbnail rows with direct links. The browser test decodes each file and checks the active preview.

The profile owner supplied their SAA qualification. The [AWS certification page](https://aws.amazon.com/certification/certified-solutions-architect-associate/) provides the official name and explains the program. It does not verify a personal credential.


## Three-second entrance

Each full page load opens on a black screen with a three-stroke mark. The server-rendered main element is inert and transparent. A three-second CSS animation clock runs during hydration and releases navigation after completion. Project dialogs and route changes are deferred until entry. In reduced-motion mode the mark stays still for the same interval. In-page navigation keeps the unlocked state. With scripting disabled the same interval precedes the eight direct links.

Check the browser accessibility tree, focus, a click, wheel and keyboard input, a direct project URL, and the first post-intro navigation in `tests/e2e/ribbon.spec.ts`.

## Project pages and diagrams

### Acceptance criteria for the individual studies

| Experience | Sources and implementation | Fallback and test |
| --- | --- | --- |
| Eight distinct featured projects | Editorial film, lab comparison, telemetry replay, city guide, product catalogue, ticket, warehouse report and workstation. Each has its own composition and interaction. Show figures beside a link to the project evidence. Distinguish fixtures, tests and production reports. | Read every value as text. Compare the eight opening frames and follow primary actions at phone and desktop widths. |
| Scroll choreography | Use [Lenis](https://github.com/darkroomengineering/lenis) on the active dialog scroller only. Drive it with the GSAP ticker and use [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) for film parallax, diagram tracing and chapter reveals. | Keep native touch and reduced motion. Check wheel interpolation over several frames, deep links, pause and cleanup on project change. |
| Editable drawings | Redraw the logical relationships as named system boundaries and labelled routes. Use [AWS service icons](https://aws.amazon.com/architecture/icons/) where applicable. Derive both desktop and narrow drawings from the same component graph in draw.io. | Verify both exports against the graph. Inspect branch routing and node labels. Keep the original source available beside each view. |

| Effect | Reference | Implementation | Fallback | Verification |
| --- | --- | --- | --- | --- |
| Shared cover and chapter transitions | Codrops bounds mapping, GSAP timelines | Match the projected plane or index preview, then translate two sheets on the compositor. Reveal chapters once on entry. | Static poster and native scrolling under reduced motion | Direct links, focus restoration, rapid changes, touch |
| Interactive architecture | [draw.io SVG export](https://www.drawio.com/doc/faq/export-to-svg), [C4 notation](https://c4model.com/diagrams/notation) | Group services by role, name technologies and label directed connections. Generate editable models with draw.io and render the decoded file. Pair each step with an explanation. | Text walkthrough, local SVG and downloadable source | Decode all graphs, check edge endpoints and inspect mobile zoom |
| Slide response | Three.js performance and GSAP ticker | Interpolate velocity in elapsed time. Move brush evaluation to panel vertices and avoid a fullscreen pass in gallery mode. | DOM ribbon and posters | Repeat the same cold and warm interaction sweep in Chrome |

### Editing the diagrams

Each file contains desktop and mobile pages. Shaded groups describe functional stages. Arrows describe data or control flow, except for the Kanban starter where they show the folder structure. AWS symbols come from the [official icon package](../public/aws/SOURCE.md). Other symbols are original vector paths in `scripts/diagram-symbols.mjs`. These logical views do not assert deployment boundaries or formal UML compliance.

Open any file under `public/diagrams/*.drawio` directly in diagrams.net. Each node and connector is editable. For a reproducible rebuild, update `content/cases.json`, `content/audit.json` and any branching paths in `scripts/diagrams.mjs`. Regeneration replaces hand edits. The script uses the [pinned draw.io engine](https://github.com/jgraph/drawio/blob/cdf72adce764bcc945fab900b1213df3013418ec/src/main/webapp/js/viewer-static.min.js) locally under [Apache 2.0](https://github.com/jgraph/drawio/blob/cdf72adce764bcc945fab900b1213df3013418ec/LICENSE). The shipped site uses local SVG files. No editor script runs on the visitor's device.

```powershell
$env:DRAWIO_VIEWER = Join-Path $env:TEMP "drawio-cdf72ad-viewer.js"
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/jgraph/drawio/cdf72adce764bcc945fab900b1213df3013418ec/src/main/webapp/js/viewer-static.min.js" -OutFile $env:DRAWIO_VIEWER
$env:PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
node scripts/diagrams.mjs
```

The generator checks the engine checksum, blocks network requests, reopens each model with mxCodec, checks connector endpoints and exports the SVG, hotspot coordinates and connector masks together. Keep the topology in `scripts/diagram-symbols.mjs` aligned with the node order. Run `pnpm exec playwright test tests/e2e/cases.spec.ts tests/e2e/case-motion.spec.ts` against a fresh production build to verify routes, interactions, easing and the two TF3 views.

### Reproducing the case evidence

The dated snapshot on 24 December 2026 covers 30 project trees and five upstream repositories. Each entry in `content/measurements.json` contains a source link. Counts based on file names refer to tracked files at that linked commit. They measure implementation scope and do not imply adoption, reliability or live traffic. Each of the 54 file links in `content/code-paths.json` uses the tree revision inspected for its project.

- TF3 shows the local receiver and worker suite from the [test report](https://github.com/nvtank/Cloud-Native-Self-Heal-System/blob/2d282c278d62d32b5b7cf45cac5378f162ed4cfa/capstone/tf-3/cdo-1/docs/07_test_eval_report.md). The peak latency and load tests lacked a reachable cluster.
- The model comparison uses the detector README's clean F1 and robust average F1 columns. The graph bounds are 95 to 100 percent.
- DriveIQ uses the checked-in sample report and 30 rows from the corresponding sample trip. The speed plot multiplies metres per second by 3.6 and rounds to one decimal. The locally authored identity films are illustrative. The interactive replay is the data view.
- The TixFlow example isolates the concert configuration within the larger seed. The Instacart demo counts order items separately from orders. Its dashboard fixture and offline test counts come from the warehouse README.
- PR evidence is scoped to the linked change. Infra-Sentinel shows the before state. SentinelOps distinguishes the original 14 rules from the final 16 business rules in [PR #81](https://github.com/VietSory/SentinelOps/pull/81). Its freshness slider demonstrates the documented threshold. BudgetBot’s totals describe the upstream architecture.

Four detail films use the same eight-second playhead as the gallery and an alternate composition for portrait or cropped frames. To rebuild their posters and videos with Chrome, set `$env:FILM_PASS="detail"` and run `node scripts/films/build.mjs vision stage citrus peak`. Remove the environment variable afterwards.
