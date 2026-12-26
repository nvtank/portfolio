import { expect, test, type Page } from "@playwright/test";
import { archive, featured } from "../../components/showcase/works";

async function ready(page: Page) {
  await page.goto("/#featured");
  await expect(page.locator(".exhibition")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const strip = page.locator(".ribbon");
  await expect(strip).toHaveAttribute("data-layout", /stack|wave/);
  return strip;
}
async function playing(page: Page, selector = ".ribbon") {
  return page
    .locator(selector + " video")
    .evaluateAll(
      (videos) =>
        videos.filter(
          (x) =>
            !(x as HTMLVideoElement).paused &&
            (x as HTMLVideoElement).readyState >= 2,
        ).length,
    );
}

test("the visible films play, pause together and share time with the case", async ({
  page,
}) => {
  const strip = await ready(page);
  const card = strip.locator("[data-card]").first();
  const video = card.locator("video");
  await expect(video).toHaveAttribute("data-frame", "ready");
  await expect.poll(() => playing(page)).toBe(3);
  await expect
    .poll(() => video.evaluate((v) => (v as HTMLVideoElement).currentTime))
    .toBeGreaterThan(0.19);
  await page.getByRole("button", { name: "Pause motion" }).click();
  await expect.poll(() => playing(page)).toBe(0);
  const time = await video.evaluate((v) => (v as HTMLVideoElement).currentTime);
  expect(time).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Play motion" }).click();
  await expect.poll(() => playing(page)).toBe(3);
  await card.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect.poll(() => playing(page)).toBe(0);
  const cover = dialog.locator(".current-sheet video").first();
  await expect(cover).toHaveAttribute("data-frame", "ready");
  const skew = await cover.evaluate((v) => {
    const a = (v as HTMLVideoElement).currentTime;
    const b =
      document.querySelector<HTMLVideoElement>(".ribbon video")!.currentTime;
    return (8 + a - b) % 8;
  });
  expect(skew).toBeLessThan(2.75);
  await dialog.getByRole("button", { name: "Pause motion" }).click();
  await expect.poll(() => playing(page, "dialog")).toBe(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect.poll(() => playing(page)).toBe(0);
  await page.getByRole("button", { name: "Play motion" }).click();
  await expect.poll(() => playing(page)).toBe(3);
});

test("failed video playback keeps posters, labels and native project navigation", async ({
  page,
}) => {
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = () =>
      Promise.reject(new DOMException("Playback blocked", "NotAllowedError"));
  });
  const deck = await ready(page);
  const hero = deck.locator("[data-card]").first();
  await expect
    .poll(() =>
      hero.locator("img").evaluate((x) => (x as HTMLImageElement).naturalWidth),
    )
    .toBe(1152);
  await expect(hero.locator("video")).toHaveCSS("opacity", "0");
  await hero.click();
  await expect(page.getByRole("dialog")).toHaveAccessibleName(featured[0].name);
  await expect(page.locator(".case-source")).toHaveAttribute(
    "href",
    featured[0].href,
  );
  await expect(page.locator(".current-sheet video").first()).toHaveCSS(
    "opacity",
    "0",
  );
  await expect(page.locator(".case-media img").first()).toBeVisible();
});

test("reduced motion avoids autoplay, decorative movement and media fetches, including live changes", async ({
  page,
}) => {
  const requested: string[] = [];
  page.on("request", (r) => {
    if (r.url().endsWith(".mp4")) requested.push(r.url());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const deck = await ready(page);
  await expect(page.locator(".exhibition")).toHaveAttribute(
    "data-reduced",
    "true",
  );
  await deck.locator("[data-card]").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.locator("dialog video[src]")).toHaveCount(0);
  expect(requested).toHaveLength(0);
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(() => playing(page)).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => playing(page)).toBe(0);
  await expect(deck).not.toHaveAttribute("data-gpu", "on");
});

test("Full has original, decodable previews for every entry", async ({
  page,
}, info) => {
  await page.goto("/#full");
  const index = page.locator(".work-list");
  const thumbs = index.locator(".index-thumb");
  await expect(thumbs).toHaveCount(featured.length + archive.length);
  const files = await thumbs.evaluateAll(async (nodes) =>
    Promise.all(
      nodes.map(async (node) => {
        const src = (node as HTMLElement).style.backgroundImage.split('"')[1];
        const image = new Image();
        image.src = src;
        await image.decode();
        return image.naturalWidth >= 500 && image.naturalHeight >= 275
          ? src
          : "";
      }),
    ),
  );
  expect(new Set(files).size).toBe(files.length);
  expect(files).not.toContain("");
  if (info.project.name === "mobile") {
    await expect(thumbs.first()).toBeVisible();
    await expect(thumbs.last()).toBeVisible();
  } else {
    for (const row of archive) {
      await index.locator('[data-repository="' + row.repo + '"]').focus();
      await expect(page.locator(".index-preview img")).toHaveAttribute(
        "src",
        row.preview,
      );
    }
  }
});

test("Full previews follow focus and the current project and close when leaving the list", async ({
  page,
}, info) => {
  test.skip(info.project.name === "mobile", "Touch links open directly");
  await page.goto("/#full");
  const names = page.locator(".work-list button");
  const films = featured.map((x) => "/films/works/" + x.id + ".mp4");
  await names.nth(3).hover();
  const floating = page.locator(".index-preview");
  await expect(floating).toHaveAttribute("data-visible", "true");
  await expect(floating.locator("video")).toHaveAttribute("src", films[3]);
  await expect.poll(() => playing(page, ".index-preview")).toBe(1);
  await expect.poll(() => playing(page)).toBe(0);
  await names.nth(5).hover();
  await expect(floating.locator("video")).toHaveAttribute("src", films[5]);
  await page.mouse.move(15, 15);
  await expect(floating.locator("video")).toHaveCount(0);
  await names.nth(2).focus();
  await expect(floating.locator("video")).toHaveAttribute("src", films[2]);
});

test("scrolling a full period on a phone keeps one accessible copy of every card", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "mobile", "Touch layout");
  const strip = await ready(page);
  const track = strip.locator(".ribbon-scroll");
  const center = () =>
    page.evaluate(() =>
      document
        .elementFromPoint(innerWidth * 0.5, innerHeight * 0.5)
        ?.closest("[data-card]")
        ?.getAttribute("data-card"),
    );
  const cycle = await track.evaluate(
    (e) => (e.scrollHeight - e.clientHeight) / 3,
  );
  await expect.poll(center).toBe(featured[0].id);
  for (const step of [3, 4, 1, -1, -3, -4]) {
    await track.evaluate(
      (e, dy) => {
        e.scrollTop += dy;
      },
      (cycle * step) / featured.length,
    );
    await page.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    await expect(strip.locator("[data-card]")).toHaveCount(featured.length);
  }
  await expect.poll(center).toBe(featured[0].id);
  await track.evaluate((e, dy) => {
    e.scrollTop -= dy;
  }, cycle / featured.length);
  await expect.poll(center).toBe(featured.at(-1)!.id);
  await page.touchscreen.tap(195, 420);
  await expect(page.getByRole("dialog")).toHaveAccessibleName(
    featured.at(-1)!.name,
  );
  await page.getByRole("button", { name: "Close project" }).tap();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect.poll(center).toBe(featured.at(-1)!.id);
});

test("rendered hero pixels advance instead of a static poster under a hidden playing video", async ({
  page,
}, info) => {
  test.skip(
    info.project.name !== "desktop",
    "Probe the curved GPU surface at desktop resolution",
  );
  const strip = await ready(page);
  const card = strip.locator("[data-card]").first();
  await expect(card.locator("video")).toHaveAttribute("data-frame", "ready");
  const sample = async (t: number) => {
    await card.locator("video").evaluate((el, time) => {
      const v = el as HTMLVideoElement;
      v.pause();
      return new Promise<void>((resolve) => {
        v.addEventListener(
          "seeked",
          () =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          { once: true },
        );
        v.currentTime = time;
      });
    }, t);
    const frame = await card.screenshot({ type: "jpeg", quality: 78 });
    return card.evaluate(async (_, input) => {
      const img = new Image();
      img.src = "data:image/jpeg;base64," + input;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 32;
      const ctx = c.getContext("2d")!;
      ctx.drawImage(img, 0, 0, 64, 32);
      return [...ctx.getImageData(0, 0, 64, 32).data];
    }, frame.toString("base64"));
  };
  const a = await sample(0.1),
    b = await sample(4);
  expect(
    a.reduce((s, n, i) => s + Math.abs(n - b[i]), 0) / a.length,
  ).toBeGreaterThan(7);
});

test("all local AVC loops have metadata, a keyframe near the end and local posters", async ({
  page,
}, info) => {
  test.skip(
    info.project.name !== "desktop",
    "One codec probe for all viewports",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page);
  const reports = await page.evaluate(
    async (clips) => {
      const output = [];
      for (const clip of clips) {
        for (const variant of ["", "-study"]) {
          const path = "/films/works/" + clip + variant;
          const v = document.createElement("video");
          v.muted = true;
          v.preload = "auto";
          const image = new Image();
          image.src = path + ".webp";
          await image.decode();
          await new Promise<void>((resolve, reject) => {
            v.onloadedmetadata = () => {
              v.currentTime = v.duration - 0.15;
            };
            v.onseeked = () => resolve();
            v.onerror = () => reject(Error(path));
            v.src = path + ".mp4";
          });
          output.push([
            v.duration,
            v.videoWidth,
            v.videoHeight,
            image.naturalWidth,
            v.currentTime > 5,
          ]);
          v.removeAttribute("src");
          v.load();
        }
      }
      return output;
    },
    featured.map((x) => x.id),
  );
  expect(reports).toHaveLength(featured.length * 2);
  for (const [i, row] of reports.entries())
    expect(row).toEqual([i % 2 ? 6 : 8, 1152, 648, 1152, true]);
});
