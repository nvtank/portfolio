// Joins three seconds of every featured film into public/films/repository-studies.mp4.
// Run after build.mjs. Needs ffmpeg with libx264.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { films } from "./scenes.mjs";

const folder = fileURLToPath(
  new URL("../../public/films/works/", import.meta.url),
);
const output = fileURLToPath(
  new URL("../../public/films/repository-studies.mp4", import.meta.url),
);
const ids = Object.keys(films);
const HOLD = 3,
  WIPE = 0.5;
const chain = ids.map(
  (_, i) =>
    `[${i}]trim=0:${HOLD + WIPE},setpts=PTS-STARTPTS,fps=24,settb=AVTB[v${i}]`,
);
let last = "v0";
for (let i = 1; i < ids.length; i++) {
  chain.push(
    `[${last}][v${i}]xfade=transition=wipeleft:duration=${WIPE}:offset=${i * HOLD}[x${i}]`,
  );
  last = "x" + i;
}
const result = spawnSync(
  "ffmpeg",
  [
    ..."-y -loglevel error".split(" "),
    ...ids.flatMap((id) => ["-i", folder + id + ".mp4"]),
    "-filter_complex",
    chain.join(";"),
    "-map",
    `[${last}]`,
    ..."-c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart -an".split(
      " ",
    ),
    output,
  ],
  { stdio: "inherit" },
);
process.exit(result.status ?? 1);
