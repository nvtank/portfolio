import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";
import { readFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve("next/package.json"))("sharp");
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { reel } = JSON.parse(
  readFileSync(resolve(root, "content/repositories.json"), "utf8"),
);
const stage = mkdtempSync(resolve(tmpdir(), "nvt-repository-film-"));
// Original vector studies of distinct public repositories; archive photos are not reused.
const files = [];
for (const repo of reel) {
  const file = resolve(stage, repo.id + ".png");
  await sharp(resolve(root, "public", repo.cover.slice(1)))
    .resize(960, 640, { fit: "contain", background: "#25241f" })
    .png()
    .toFile(file);
  files.push(file);
}
const args = [
  "-y",
  "-hide_banner",
  "-loglevel",
  "error",
  "-filter_complex_threads",
  "2",
];
for (const file of files)
  args.push("-loop", "1", "-framerate", "24", "-t", "2", "-i", file);
const filters = files.map(
  (_, i) => `[${i}:v]scale=960:640,setsar=1,settb=AVTB,format=yuv420p[v${i}]`,
);
for (let i = 1; i < files.length; i++)
  filters.push(
    `[${i === 1 ? "v0" : "x" + (i - 1)}][v${i}]xfade=transition=fade:duration=0.35:offset=${(1.65 * i).toFixed(2)}[x${i}]`,
  );
args.push(
  "-filter_complex",
  filters.join(";"),
  "-map",
  `[x${files.length - 1}]`,
  "-an",
  "-c:v",
  "libx264",
  "-threads",
  "2",
  "-preset",
  "medium",
  "-crf",
  "27",
  "-g",
  "6",
  "-keyint_min",
  "6",
  "-movflags",
  "+faststart",
  "-pix_fmt",
  "yuv420p",
  resolve(root, "public/films/repository-studies.mp4"),
);
const result = spawnSync(process.env.FFMPEG_BIN || "ffmpeg", args, {
  stdio: "inherit",
});
if (result.error) throw result.error;
process.exit(typeof result.status === "number" ? result.status : 1);
