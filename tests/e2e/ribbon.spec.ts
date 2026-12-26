import { test, expect, type Page } from "@playwright/test";
import { featured } from "../../components/showcase/works";

test("intro hides content and ignores input for three seconds, including deep links", async ({
  page,
}, info) => {
  const direct = info.project.name === "mobile";
  if (info.project.name === "tablet")
    await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(direct ? "/#work/cloud-native-self-healing" : "/", {
    waitUntil: "commit",
  });
  const intro = page.locator(".intro");
  await expect(intro).toBeVisible();
  await expect(intro).toHaveText("");
  await expect(intro).toHaveCSS("animation-duration", "3s");
  const root = page.locator(".exhibition");
  await expect(root).toHaveAttribute("inert", "");
  await expect(root).toHaveCSS("opacity", "0");
  await expect(page.locator("dialog[open]")).toHaveCount(0);
  // Playwright's role selector also matches inert DOM nodes. Check the
  // browser's actual focus behavior and accessibility tree during the intro.
  expect(
    await root.evaluate((main) => {
      main.querySelector("button")!.focus();
      return main.contains(document.activeElement);
    }),
  ).toBe(false);
  const cdp = await page.context().newCDPSession(page);
  const tree = await cdp.send("Accessibility.getFullAXTree");
  expect(
    tree.nodes.filter(
      (node) =>
        !node.ignored &&
        ["button", "link", "heading"].includes(node.role?.value),
    ),
  ).toHaveLength(0);
  await cdp.detach();
  const unlocked = page.evaluate(async () => {
    const shell = document.querySelector("main")!;
    const animation = document.querySelector(".intro")!.getAnimations()[0];
    const start = performance.now() - Number(animation.currentTime);
    while (shell.inert) await new Promise(requestAnimationFrame);
    return performance.now() - start;
  });
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await page.mouse.click(180, 250);
  await page.mouse.wheel(0, 520);
  expect(await unlocked).toBeGreaterThanOrEqual(2940);
  await expect(intro).toHaveCount(0);
  if (direct) {
    await expect(page.getByRole("dialog")).toHaveAccessibleName(
      "TF3 Self-Heal Platform",
    );
    await page.keyboard.press("Escape");
  } else {
    await expect(page.locator(".ribbon")).toHaveAttribute("data-current", "0");
  }
  await page.getByRole("button", { name: "Full", exact: true }).click();
  await expect(page.locator(".work-list")).toBeVisible();
  await expect(intro).toHaveCount(0);
});

const ready = async (page: Page) => {
  await page.goto("/");
  await expect(page.locator(".exhibition")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const deck = page.locator(".ribbon");
  await expect(deck).toHaveAttribute("data-current", "0");
  await expect(deck).not.toHaveAttribute("data-entering", "true");
  return deck;
};

test("wheel input, horizontal dragging and keyboard wrap on the same playhead", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Desktop wheel and pointer");
  const deck = await ready(page);
  await page.mouse.move(715, 415);
  await page.mouse.wheel(0, 120);
  await expect(deck).toHaveAttribute("data-current", "1");
  await page.keyboard.press("Home");
  await expect(deck).toHaveAttribute("data-current", "0");
  await page.keyboard.press("ArrowLeft");
  await expect(deck).toHaveAttribute(
    "data-current",
    String(featured.length - 1),
  );
  await page.keyboard.press("ArrowRight");
  await expect(deck).toHaveAttribute("data-current", "0");
  const hero = deck.locator("[data-card]").first();
  await expect(hero).toHaveAttribute("tabindex", "0");
  await expect
    .poll(async () => Math.round((await hero.boundingBox())!.x))
    .toBe(376);
  await page.mouse.move(880, 465);
  await page.mouse.down();
  await page.mouse.move(428, 465, { steps: 8 });
  await page.mouse.up();
  await expect(deck).toHaveAttribute("data-current", "1");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("keyboard opens the active project. Escape restores the same trigger", async ({
  page,
}, info) => {
  test.skip(info.project.name === "mobile", "Native mobile scrolling");
  const deck = await ready(page);
  const card = deck.locator("[data-card]").first();
  await card.focus();
  await page.keyboard.press("ArrowRight");
  const selected = deck.locator("[data-card]").nth(1);
  await expect(selected).toBeFocused();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: featured[1].name });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("header")).toHaveCSS("opacity", "1");
  expect(await dialog.evaluate((el) => el.matches(":modal"))).toBe(true);
  await expect(
    dialog.getByRole("button", { name: "Close project" }),
  ).toBeFocused();
  await expect(dialog.locator(".case-source")).toHaveAttribute(
    "href",
    featured[1].href,
  );
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(selected).toBeFocused();
  await expect(deck).toHaveAttribute("data-current", "1");
});

test("index and detail keep gallery position and return focus", async ({
  page,
}, info) => {
  test.skip(info.project.name === "mobile", "Desktop playhead");
  const deck = await ready(page);
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(deck).toHaveAttribute("data-current", "2");
  await page.getByRole("button", { name: "Full", exact: true }).click();
  const card = page
    .locator(".work-list")
    .getByRole("button", { name: "KeyHub" });
  await card.click();
  const dialog = page.getByRole("dialog", { name: "KeyHub" });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(".case-source")).toHaveAttribute(
    "href",
    featured.find((x) => x.id === "keyhub")!.href,
  );
  await dialog.getByRole("button", { name: "Close project" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(card).toBeFocused();
  await page.getByRole("button", { name: "Featured", exact: true }).click();
  await expect(deck).toHaveAttribute("data-current", "2");
  await expect(deck.locator("[data-card]").nth(2)).toBeInViewport();
});

test("a lost WebGL context leaves all controls usable", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Desktop rendering path");
  const deck = await ready(page);
  const hasGPU = await page.evaluate(() => {
    const device = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    return (
      (device.deviceMemory ?? 8) > 4 &&
      !device.connection?.saveData &&
      Boolean(document.createElement("canvas").getContext("webgl2"))
    );
  });
  if (hasGPU) {
    await expect(deck).toHaveAttribute("data-gpu", "on");
    const card = deck.locator("button").first();
    // Compare the surface with its actual source at the same instant.
    // A moving cover can differ substantially from the initial poster.
    await card.evaluate((el) => el.querySelector("video")?.pause());
    const png = await card.screenshot();
    const coverage = await card.evaluate(async (el, src) => {
      const shot = new Image();
      shot.src = "data:image/png;base64," + src;
      const video = el.querySelector("video");
      const original =
        video && video.readyState >= 2 ? video : el.querySelector("img")!;
      await shot.decode();
      if (original instanceof HTMLImageElement) await original.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 32;
      canvas.height = 24;
      const ctx = canvas.getContext("2d")!;
      const pixels = (image: HTMLImageElement | HTMLVideoElement) => {
        ctx.drawImage(image, 0, 0, 32, 24);
        return ctx.getImageData(0, 0, 32, 24).data;
      };
      const actual = pixels(shot),
        expected = pixels(original);
      return (
        actual.reduce((sum, v, i) => sum + Math.abs(v - expected[i]), 0) /
        actual.length
      );
    }, png.toString("base64"));
    // Interface captures have hard edges, so the curve shifts more contrast than
    // a photograph did. A blank surface still scores far above this limit.
    expect(coverage).toBeLessThan(60);
  }
  await deck.locator("canvas").dispatchEvent("webglcontextlost");
  await expect(deck).not.toHaveAttribute("data-gpu", "on");
  await expect(deck.locator("button img").first()).toHaveCSS("opacity", "1");
  await deck.locator("button").first().click();
  await expect(
    page.getByRole("dialog", { name: featured[0].name }),
  ).toBeVisible();
});

test("reduced motion and a low memory device do not allocate a WebGL context", async ({
  page,
}, info) => {
  test.skip(info.project.name === "mobile", "Mobile is already a native list");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const deck = await ready(page);
  await page.keyboard.press("End");
  await expect(deck).toHaveAttribute(
    "data-current",
    String(featured.length - 1),
  );
  expect(
    await deck
      .locator("canvas")
      .evaluate((c) => (c as HTMLCanvasElement).width),
  ).toBe(300);
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "deviceMemory", { value: 2 }),
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  await expect(deck).toHaveAttribute("data-current", "0");
  await expect(deck.locator("button img").first()).toHaveCSS("opacity", "1");
  await expect(deck).not.toHaveAttribute("data-gpu", "on");
});

test("resizing between layouts avoids duplicate inputs and horizontal overflow", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Desktop resize");
  const deck = await ready(page);
  for (const width of [390, 1440, 420, 1300]) {
    await page.setViewportSize({ width, height: 850 });
    await expect(deck.locator("canvas")).toHaveCount(1);
    if (width < 761) {
      await expect(deck).not.toHaveAttribute("data-current", /.+/);
      await expect(deck).toHaveAttribute("data-layout", "stack");
      await expect(deck.locator(".ribbon-scroll")).toHaveCSS(
        "overflow-y",
        "auto",
      );
      await expect(deck.locator(".ribbon-track button")).toHaveCount(
        featured.length,
      );
      expect(
        await deck.evaluate((el) => el.scrollWidth <= el.clientWidth),
      ).toBe(true);
    } else await expect(deck).toHaveAttribute("data-current", "0");
  }
  await page.keyboard.press("ArrowRight");
  await expect(deck).toHaveAttribute("data-current", "1");
});
