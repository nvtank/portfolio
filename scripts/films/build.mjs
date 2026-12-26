// Renders the gallery films from real project captures.
//   node scripts/films/build.mjs            every film
//   node scripts/films/build.mjs tixflow    selected projects
//   node scripts/films/build.mjs --posters  first frames only
// Needs Playwright's Chromium and ffmpeg with libx264.
import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { films } from "./scenes.mjs";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const read = (name) =>
  JSON.parse(readFileSync(at(`../../content/${name}.json`), "utf8"));
const screens = read("screens"),
  cases = read("cases");
const output = at("../../public/films/works/");
mkdirSync(output, { recursive: true });
const args = process.argv.slice(2);
const posters = args.includes("--posters");
const chosen = args.filter((x) => !x.startsWith("--"));
const FPS = 24;

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
});
const page = await browser.newPage({ viewport: { width: 1152, height: 648 } });
await page.route("http://film/**", (route) => {
  const path = new URL(route.request().url()).pathname;
  return route.fulfill({
    path: path === "/" ? at("stage.html") : at("../../public" + path),
  });
});

function ffmpeg(params) {
  const child = spawn("ffmpeg", ["-y", "-loglevel", "error", ...params], {
    stdio: ["pipe", "inherit", "inherit"],
  });
  const done = new Promise((resolve, reject) =>
    child.on("close", (code) =>
      code ? reject(new Error("ffmpeg exited with " + code)) : resolve(),
    ),
  );
  return { child, done };
}

for (const [id, spec] of Object.entries(films)) {
  if (chosen.length && !chosen.includes(id)) continue;
  for (const study of [false, true]) {
    const length = study ? 6 : 8;
    const name = output + id + (study ? "-study" : "");
    await page.goto("http://film/");
    await page.evaluate((x) => window.mount(x), {
      spec,
      study,
      length,
      shots: screens[id],
      hue: cases[id].hue,
    });
    const shot = (options) => page.screenshot(options);
    const poster = ffmpeg([
      "-i",
      "-",
      "-c:v",
      "libwebp",
      "-quality",
      "82",
      name + ".webp",
    ]);
    poster.child.stdin.end(await shot({ type: "png" }));
    await poster.done;
    if (posters) continue;
    const film = ffmpeg(
      `-f image2pipe -framerate ${FPS} -c:v mjpeg -i - -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -color_range tv -vf scale=out_range=tv -movflags +faststart -an`
        .split(" ")
        .concat(name + ".mp4"),
    );
    for (let i = 0; i < length * FPS; i++) {
      await page.evaluate((t) => window.frame(t), i / FPS);
      film.child.stdin.write(await shot({ type: "jpeg", quality: 93 }));
    }
    film.child.stdin.end();
    await film.done;
    console.log(id + (study ? "-study" : ""));
  }
}
await browser.close();
