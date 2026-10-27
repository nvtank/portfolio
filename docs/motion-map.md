# Motion edition

The portfolio keeps its paper / orange / red / yellow palette and English content. Career dates come from the LinkedIn text supplied by the owner in this session. The nine original photographs remain untouched in `public/`; their English captions are in `content/gallery.ts`.

## Layout and interaction map

| Location             | Implemented behavior                                                                                                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Masthead             | Scroll morph from an edge-to-edge bar to a floating capsule; chapter indicator; scroll direction; reading progress; masked GSAP menu                                                                                     |
| Opening              | Character reveal with staggered rotation and 3D flip; magnetic type; letter-spacing and stretch on scroll; scroll rotation; directional marquee; SVG text path                                                           |
| Type strip           | Infinite marquee; speed and direction respond to scrolling                                                                                                                                                               |
| About                | Line masks; word highlight scrubbing; one portrait with mask and zoom; scroll-linked text                                                                                                                                |
| Perspective corridor | Four distinct repository stories: SOSFlow, DriveIQ Loop, TixFlow, and AMxStore; original vector covers, depth travel, reverse scrubbing, perspective floor, and snap points                                              |
| Expertise            | Isolated AWS atlas layout; horizontally pinned service cards with independent X/Y/Z rotation, depth, floating official EKS/IAM/EC2/DynamoDB logos, and stable title lines                                                |
| Selected work        | Asymmetric 12-column composition; different image proportions; diagonal grid assembly; oversized heading scales into place; independent magnetic and 3D tilt layers; flip, blur, perspective, explosion and line reveals |
| Manifesto            | Word-by-word reveal; kinetic wave typography; rotating motif                                                                                                                                                             |
| Focus                | Four sticky cards stack, recede in 3D, and dim as the next card arrives; variable-font weight and animated letter spacing                                                                                                |
| Career               | Sticky editorial heading; blur reveal; current Xbrain role, two internships, education, community leadership                                                                                                             |
| Field notes          | All nine supplied photographs; asymmetric sizes and offsets; masked image zoom; parallax, magnetic attraction and tilt; text decode; perspective headline; variable-font closing line                                    |
| Contact sheet        | A separate canvas and PROJECT FILM sequence of six repository covers: Card Lenis, PongSocket, LuaLander, AutoParts, AI Resume Analysis, and Tourism Huế. Covers are editorial diagrams, not screenshots.                 |
| Awards               | Six retained distinctions; line masks and gradual section color change                                                                                                                                                   |
| Next chapter         | Character explosion and reassembly; scroll-driven SVG star-to-circle morph                                                                                                                                               |
| Contact              | 3D character flips; moving gradient inside the large lettering                                                                                                                                                           |
| Universe             | Zoomable map of every portfolio chapter; cursor-centered wheel zoom, drag pan, keyboard controls, fit/reset, direct navigation, and an optional infinite journey loop. Looping is off by default.                        |
| Photo viewer         | Full photograph, zoom to 3×, scroll/pan the enlarged image, wrapping previous/next controls, arrow keys, focus isolation and Escape                                                                                      |

## Implementation

- `components/motion/usePortfolioMotion.ts` owns page motion and media-query cleanup. Pinned scenes refresh in document order: corridor, expertise, contact sheet.
- `AnimatedText.tsx` renders real, labeled HTML before hydration. Visual character spans are hidden from assistive technology.
- `MotionCard.tsx` separates pointer transforms from parent scroll transforms.
- `SmoothScrollProvider.tsx` synchronizes Lenis with GSAP and pauses inertia while dialogs are open.
- Initial anchor positioning happens after fonts and pin measurements settle, so direct section links remain accurate.
- Motion is disabled for reduced-motion preferences. Narrow layouts use ordinary vertical sections; the full image archive stays available.
- MP4 loads only when PROJECT FILM is selected. Regenerate the checked-in film with `node scripts/build-memory-film.mjs` and FFmpeg installed, or set `FFMPEG_BIN` to its executable path.

## Validation

The browser suite covers retained content, responsive overflow, menu focus, current employment, zoomable universe navigation, photo viewing and zoom, reduced motion, pin cleanup, navbar morphing, physical card overlap, pointer tilt, canvas progression, and video seeking.

## Repository edition

- Award and event photographs occur only in Field Notes, once each in the page. Opening an archive image is an intentional full-size view.
- Corridor, reel, and the 15-entry searchable directory have disjoint repository sets. The six featured case studies remain separate.
- `content/repositories.json` records public GitHub metadata verified on 2026-10-26 and README URLs for the ten detailed studies. Stack and feature descriptions come from those READMEs; AMxStore identifies the owner’s team role. TixFlow is described as a local platform, despite its repository slug containing AWS.
- Narrow and reduced-motion layouts replace the pinned reel with six readable repository summaries. The same studies are not shown twice in the default desktop layout.
- `scripts/build-repository-art.mjs` regenerates ten original SVG covers. Then `scripts/build-memory-film.mjs` rasterizes the six reel covers with Sharp and creates the MP4 with FFmpeg.

## Identity entrance and AWS atlas

- The hero uses Nguyen Van Tuan Anh’s name as its primary heading, with a separate oversized Cloud / DevOps Engineer line.
- `IntroProvider` runs the entrance once per tab. `IntroScreen` animates masked name lines, AWS service tiles, an asset counter, and five exit curtains. The counter tracks font readiness plus four actual SVG preload tasks.
- The page stays inert and Lenis pauses during the entrance. Hero motion starts while the curtains open; measurement readiness is published after the intro unlocks the page. Escape and SKIP INTRO both release scroll and focus isolation.
- Reduced motion and direct section URLs bypass the entrance. Disabled session storage does not prevent entry.
- `AwsAtlas.tsx` uses new layout classes. Its title lines remain in normal flow; the former generic `h2 > span` absolute positioning cannot collapse them together.
- `aws-atlas-motion.ts` rotates the card frames and logo tiles independently of pointer tilt. Horizontal containers are enabled only while their desktop media query is active; narrower layouts use vertical cards, and reduced motion removes rotation.
- Original AWS assets and their source package are documented in `public/aws/SOURCE.md`. The original SVG colors and shapes are preserved.
