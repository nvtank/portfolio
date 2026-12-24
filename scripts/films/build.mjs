// Usage: node scripts/films/build.mjs [vision cloud drive danang keys stage citrus peak]
// No remote assets or external encoders. Each frame is rendered at its own timestamp.
import { chromium } from "@playwright/test";
import { writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { movie } from "./mp4.mjs";
import { titles } from "./scenes.mjs";

const path = (file) => fileURLToPath(new URL(file, import.meta.url));
const output = path("../../public/films/works/");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  channel: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
    ? undefined
    : "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage();
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== "https://studio.test") return route.abort();
    const name = url.pathname.slice(1);
    if (!name)
      return route.fulfill({
        contentType: "text/html",
        body: "<!doctype html><title>Film studio</title><canvas></canvas>",
      });
    if (/^[a-z]+\.(webp|png)$/.test(name))
      return route.fulfill({ path: path("../../public/works/" + name) });
    if (["scenes.mjs", "draw.mjs", "studies.mjs", "stage.mjs"].includes(name))
      return route.fulfill({
        path: path(name),
        contentType: "text/javascript",
      });
    return route.abort();
  });
  await page.goto("https://studio.test/");
  const requested = process.argv.slice(2);
  for (const name of Object.keys(titles)) {
    for (const type of process.env.FILM_PASS === "detail"
      ? ["-detail"]
      : process.env.FILM_PASS === "cover"
        ? [""]
        : process.env.FILM_PASS === "study"
          ? ["-study"]
          : ["", "-study"]) {
      if (
        requested.length &&
        !requested.includes(name) &&
        !requested.includes(name + type)
      )
        continue;
      const track = await page.evaluate(
        async ({ name, type }) => {
          const { paint } = await import("/scenes.mjs");
          const width = 1152,
            height = 648,
            fps = 24,
            frames = type === "-study" ? 144 : 192;
          const canvas = document.querySelector("canvas");
          canvas.width = width;
          canvas.height = height;
          const render = await paint(
            canvas,
            name,
            type === "-study",
            type === "-detail",
          );
          const samples = [],
            keys = [];
          let config, problem, poster;
          function encodeBytes(bytes) {
            let result = "";
            for (let i = 0; i < bytes.length; i += 16384)
              result += String.fromCharCode(...bytes.subarray(i, i + 16384));
            return btoa(result);
          }
          const encoder = new VideoEncoder({
            output(chunk, meta) {
              if (meta?.decoderConfig?.description)
                config = encodeBytes(
                  new Uint8Array(meta.decoderConfig.description),
                );
              if (chunk.type === "key") keys.push(samples.length + 1);
              const bytes = new Uint8Array(chunk.byteLength);
              chunk.copyTo(bytes);
              if (Math.round((chunk.timestamp * fps) / 1e6) !== samples.length)
                problem = "Reordered or dropped frame";
              samples.push(encodeBytes(bytes));
            },
            error(error) {
              problem = String(error);
            },
          });
          encoder.configure({
            codec: "avc1.42001f",
            avc: { format: "avc" },
            width,
            height,
            framerate: fps,
            bitrate: type === "-study" ? 980000 : 1650000,
            latencyMode: "realtime",
            hardwareAcceleration: "prefer-software",
          });
          for (let i = 0; i < frames; i++) {
            if (problem) throw Error(problem);
            const t = Math.round((i * 1e6) / fps);
            render(i / frames);
            if (i === (type === "-study" ? 52 : 0))
              poster = canvas.toDataURL("image/webp", 0.87).split(",")[1];
            const frame = new VideoFrame(canvas, {
              timestamp: t,
              duration: Math.round(((i + 1) * 1e6) / fps) - t,
            });
            encoder.encode(frame, { keyFrame: i % 48 === 0 });
            frame.close();
            if (encoder.encodeQueueSize > 6)
              await new Promise((resolve) =>
                encoder.addEventListener("dequeue", resolve, { once: true }),
              );
          }
          await encoder.flush();
          encoder.close();
          if (problem || samples.length !== frames)
            throw Error(problem || "Incomplete video");
          return { samples, config, keys, width, height, fps, poster };
        },
        { name, type },
      );
      const buffer = movie(track);
      await writeFile(
        output + name + type + ".webp",
        Buffer.from(track.poster, "base64"),
      );
      await writeFile(output + name + type + ".mp4", buffer);
      console.log(
        name + type,
        track.samples.length,
        "frames",
        Math.round(buffer.length / 1024),
        "KiB",
      );
    }
  }
} finally {
  await browser.close();
}
