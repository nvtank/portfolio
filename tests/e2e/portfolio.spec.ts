import { expect, test } from "@playwright/test";
import { INTRO_SESSION_KEY } from "../../lib/intro-state";

// Routine flows exercise the returning-visitor path; dedicated intro tests cover a fresh tab.
test.beforeEach(async ({ context }, info) => {
  if (!info.title.startsWith("intro:"))
    await context.addInitScript((key) => {
      try {
        sessionStorage.setItem(key, "seen");
      } catch {}
    }, INTRO_SESSION_KEY);
});

const sectionIds = [
  "about",
  "skills",
  "approach",
  "field-notes",
  "repositories",
  "repository-studies",
  "projects",
  "manifesto",
  "focus",
  "experience",
  "awards",
  "identity",
  "contact",
];

test("the complete portfolio renders without errors or horizontal overflow", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Nguyen Van Tuan Anh — Cloud/DevOps Engineer",
  );
  await expect(
    page.getByRole("img", { name: "Portrait of Nguyen Van Tuan Anh" }),
  ).toHaveCount(1);
  for (const id of sectionIds)
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  await expect(page.locator(".project")).toHaveCount(6);
  await expect(page.locator(".awards-list article")).toHaveCount(6);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
});

test("GSAP menu supports navigation, Escape and keyboard focus", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  const menu = page.getByRole("dialog", { name: "Navigation" });
  await expect(menu).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Close menu" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole("link", { name: /Selected work/ }).click();
  await expect(menu).toHaveCount(0);
  await expect(page).toHaveURL(/#projects$/);
});

test("project details preserve source content and original repository links", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#projects");
  const project = page.locator(".project-1");
  await project.locator("summary").click();
  await expect(
    project.getByRole("heading", {
      name: "Cloud-Native Self-Healing Platform for Kubernetes",
    }),
  ).toBeVisible();
  await expect(
    project.getByRole("link", { name: "VIEW SOURCE", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://github.com/nvtank/Cloud-Native-Self-Heal-System",
  );
  await expect(project.locator(".project-details p")).toContainText(
    "immutable audit logging",
  );
  await expect(
    page.getByRole("link", { name: "EXPLORE MORE REPOSITORIES" }),
  ).toHaveAttribute("href", "#repositories");
  await expect(page.locator(".repository-directory a")).toHaveCount(15);
});

test("focus and experience disclosures expose retained information", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#focus");
  const focus = page.locator(".focus-row").first();
  await focus.locator("summary").click();
  await expect(focus.locator(".focus-content")).toBeVisible();
  await expect(focus.locator(".focus-content")).toContainText(
    "IRSA-scoped identity",
  );
  await page.locator(".timeline details").first().locator("summary").click();
  await expect(page.locator(".timeline")).toContainText(
    "Vice Head of VKU Skills Club",
  );
});

test("contact retains the original channels and copies the email", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#contact");
  await expect(
    page.getByRole("link", { name: "nvtankwork@gmail.com", exact: true }),
  ).toHaveAttribute("href", "mailto:nvtankwork@gmail.com");
  for (const [name, href] of [
    ["GitHub: @nvtank", "https://github.com/nvtank"],
    ["LinkedIn: nvtankk", "https://www.linkedin.com/in/nvtankk/"],
    ["Facebook: Tuan Anh", "https://www.facebook.com/tuan.anh.871341/"],
  ]) {
    await expect(page.getByRole("link", { name, exact: true })).toHaveAttribute(
      "href",
      href,
    );
  }
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy address" }).click();
  await expect(
    page.getByRole("button", { name: "Copied to clipboard" }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "nvtankwork@gmail.com",
  );
});

test("expertise pinning follows viewport size and reduced motion", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  await page.waitForTimeout(500);
  const spacers = page.locator(".pin-spacer");
  if (info.project.name === "desktop") await expect(spacers).toHaveCount(3);
  else await expect(spacers).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(spacers).toHaveCount(0);
  expect(
    await page
      .locator("html")
      .evaluate((el) => getComputedStyle(el).scrollBehavior),
  ).toBe("auto");
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("design system reflects the new typography and palette", async ({
  page,
}) => {
  await page.goto("/design-system");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Bold by",
  );
  await expect(page.locator(".ds-swatches")).toContainText("#F45126");
  await expect(page.locator(".ds-type")).toContainText("Space Grotesk");
});

test("the current Xbrain role and internship history match supplied LinkedIn content", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#experience");
  const career = page.locator(".timeline");
  await expect(
    career.getByRole("heading", { name: "Cloud/DevOps Engineer Xbrain" }),
  ).toBeVisible();
  await expect(career).toContainText("SEP 2026 — PRESENT");
  await expect(career).toContainText("Full-time · On-site");
  await expect(career).toContainText("APR — AUG 2026");
  await expect(career).toContainText("Ally AI");
  await expect(page.locator(".hero-meta")).toContainText(
    "CLOUD/DEVOPS ENGINEER @ XBRAIN",
  );
});

test("universe supports zoom, pan, keyboard navigation and section selection", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  const launch = page.getByRole("button", {
    name: "Explore portfolio universe",
  });
  await launch.click();
  const universe = page.getByRole("dialog", { name: "Portfolio universe" });
  await expect(universe).toBeVisible();
  await expect(page.locator("#main-content")).toHaveAttribute("inert", "");
  const initialZoom = await universe.locator("output").textContent();
  await universe.getByRole("button", { name: "Zoom in", exact: true }).click();
  await expect(universe.locator("output")).not.toHaveText(initialZoom!);
  const world = universe.locator(".universe-world");
  const before = await world.getAttribute("style");
  await universe.locator(".universe-viewport").focus();
  await page.keyboard.press("ArrowRight");
  await expect(world).not.toHaveAttribute("style", before!);
  await universe.getByRole("button", { name: "FIT ALL" }).click();
  await page.keyboard.press("Escape");
  await expect(universe).toHaveCount(0);
  await expect(launch).toBeFocused();
  await expect(page.locator("#main-content")).not.toHaveAttribute("inert", "");
  await launch.click();
  await universe
    .locator(".universe-text-index")
    .getByRole("link", { name: "awards ↗", exact: true })
    .click();
  await expect(universe).toHaveCount(0);
  await expect(page).toHaveURL(/#awards$/);
});

test("all nine supplied photographs open in the zoomable archive", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#field-notes");
  await expect(page.locator(".gallery-photo-button")).toHaveCount(9);
  await page.locator(".gallery-photo-button").first().click();
  const viewer = page.getByRole("dialog", { name: "Photo archive" });
  await expect(viewer).toBeVisible();
  await expect(viewer.getByRole("img")).toHaveAttribute("src", /746385218/);
  await viewer.getByRole("slider", { name: "Photo zoom" }).fill("2");
  await expect(viewer.getByRole("slider", { name: "Photo zoom" })).toHaveValue(
    "2",
  );
  await page.keyboard.press("ArrowLeft");
  await expect(viewer.getByRole("img")).toHaveAttribute(
    "alt",
    /VKU recognition plaque/,
  );
  await expect(viewer.getByRole("slider", { name: "Photo zoom" })).toHaveValue(
    "1",
  );
  await page.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
  await expect(page.locator(".gallery-photo-button").first()).toBeFocused();
});

test("scroll morphs the navbar and stacks service cards on desktop", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Desktop motion layout");
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  const initial = await page.locator(".site-header").boundingBox();
  await page.evaluate(() => window.scrollTo({ top: 700, behavior: "instant" }));
  await expect
    .poll(async () => (await page.locator(".site-header").boundingBox())!.width)
    .toBeLessThan(initial!.width * 0.85);
  expect(
    await page
      .locator(".site-header")
      .evaluate((el) => parseFloat(getComputedStyle(el).borderRadius)),
  ).toBeGreaterThan(25);
  await expect(page.locator(".corridor-panel")).toHaveCount(4);
  const cards = page.locator(".focus-stack-card");
  expect(
    await cards.first().evaluate((el) => getComputedStyle(el).position),
  ).toBe("sticky");
  const second = await cards
    .nth(1)
    .evaluate((el) => el.getBoundingClientRect().top + scrollY);
  await page.evaluate(
    (top) => window.scrollTo({ top, behavior: "instant" }),
    second - 120,
  );
  await page.waitForTimeout(900);
  const a = await cards.first().boundingBox(),
    b = await cards.nth(1).boundingBox();
  expect(a!.y + a!.height).toBeGreaterThan(b!.y);
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog", { name: "Navigation" })).toBeVisible();
});

test("project cards respond to a fine pointer with independent 3D tilt", async ({
  page,
}, info) => {
  test.skip(
    info.project.name !== "desktop",
    "Fine pointer desktop interaction",
  );
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  const card = page.locator(".project-0 .magnetic-card");
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  const bounds = await card.boundingBox();
  await page.mouse.move(
    bounds!.x + bounds!.width * 0.75,
    bounds!.y + bounds!.height * 0.35,
  );
  await expect
    .poll(() =>
      card
        .locator(".tilt-plane")
        .evaluate((el) => getComputedStyle(el).transform),
    )
    .toContain("matrix3d");
});

test("repository canvas draws distinct studies and advances with scroll", async ({
  page,
}, info) => {
  test.skip(
    info.project.name !== "desktop",
    "Canvas narrative is desktop only",
  );
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  const reel = page.locator(".memory-reel");
  await expect(reel).toBeVisible();
  await expect
    .poll(() =>
      reel.locator("canvas").evaluate((el: HTMLCanvasElement) => el.width),
    )
    .toBeGreaterThan(0);
  const start = await reel.evaluate(
    (el) => el.getBoundingClientRect().top + scrollY - 88,
  );
  await page.evaluate(
    (top) => window.scrollTo({ top, behavior: "instant" }),
    start + 1800,
  );
  await expect
    .poll(() => reel.locator("figcaption").textContent())
    .not.toMatch(/^01 \/ 06/);
});

test("the repository film seeks with the scroll playhead", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Pinned film is desktop only");
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  const reel = page.locator(".memory-reel");
  const start = await reel.evaluate(
    (el) => el.getBoundingClientRect().top + scrollY - 88,
  );
  await page.evaluate(
    (top) => window.scrollTo({ top, behavior: "instant" }),
    start + 400,
  );
  await reel.getByRole("button", { name: "PROJECT FILM", exact: true }).click();
  const video = reel.locator("video");
  await expect
    .poll(() => video.evaluate((el: HTMLVideoElement) => el.duration))
    .toBeGreaterThan(10);
  await page.evaluate(
    (top) => window.scrollTo({ top, behavior: "instant" }),
    start + 1600,
  );
  await expect
    .poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime))
    .toBeGreaterThan(6);
  await expect(video).toHaveClass("film-is-visible");
});

test("journey looping is optional and wraps only after enabling it", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  await page
    .getByRole("button", { name: "Explore portfolio universe" })
    .click();
  const universe = page.getByRole("dialog", { name: "Portfolio universe" });
  const loop = universe.getByRole("button", { name: "LOOP OFF", exact: true });
  await expect(loop).toHaveAttribute("aria-pressed", "false");
  await loop.click();
  await expect(
    universe.getByRole("button", { name: "LOOP ON", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await universe.getByRole("button", { name: "Close universe" }).click();
  await page.evaluate(() =>
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    }),
  );
  await page.mouse.wheel(0, 150);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(5);
});

test("resizing rebuilds pinned scenes without duplicate spacers", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Desktop media-query lifecycle");
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  await expect(page.locator(".pin-spacer")).toHaveCount(3);
  await page.setViewportSize({ width: 800, height: 1000 });
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(page.locator(".pin-spacer")).toHaveCount(3);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("archive photographs are confined to one gallery and repository stories are distinct", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  const outside = await page
    .locator("main img")
    .evaluateAll((images) =>
      images
        .filter(
          (image) =>
            image.getAttribute("src")?.includes(".jpg") &&
            !image.closest("#field-notes"),
        )
        .map((image) => image.getAttribute("src")),
    );
  expect(outside).toEqual([]);
  await expect(page.locator(".editorial-gallery img")).toHaveCount(9);
  const photos = await page
    .locator(".editorial-gallery img")
    .evaluateAll((images) => images.map((image) => image.getAttribute("src")));
  expect(new Set(photos).size).toBe(9);
  const repositories = await page
    .locator("[data-repository]")
    .evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("data-repository")),
    );
  expect(repositories).toHaveLength(25);
  expect(new Set(repositories).size).toBe(25);
  const covers = await page
    .locator(".corridor-repository-cover img")
    .evaluateAll((images) => images.map((image) => image.getAttribute("src")));
  expect(covers.every((src) => src?.includes("/projects/repositories/"))).toBe(
    true,
  );
});

test("repository index filters, searches and recovers from an empty result", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#repositories");
  const index = page.locator("#repositories");
  await expect(index.locator(".repository-directory a")).toHaveCount(15);
  await index.getByRole("button", { name: "Mobile", exact: true }).click();
  await expect(index.locator(".repository-directory a")).toHaveCount(1);
  await expect(index.locator(".repository-directory")).toContainText(
    "Food Delivery",
  );
  await index
    .getByRole("searchbox", { name: "Search repositories" })
    .fill("nixos");
  await expect(
    index.getByText("No matching repositories.", { exact: true }),
  ).toBeVisible();
  await index.getByRole("button", { name: "RESET FILTERS" }).click();
  await expect(index.locator(".repository-directory a")).toHaveCount(15);
  await index
    .getByRole("searchbox", { name: "Search repositories" })
    .fill("nixos");
  await expect(index.locator(".repository-directory a")).toHaveCount(1);
  await expect(index.locator(".repository-directory a")).toHaveAttribute(
    "href",
    "https://github.com/nvtank/nixos-hyprland-workstation",
  );
});

test("AWS atlas keeps heading lines separate and uses original service logos", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  const atlas = page.locator(".aws-atlas"),
    heading = atlas.locator("#skills-title");
  if (info.project.name === "desktop") {
    const start = await atlas
      .locator(".aws-atlas-viewport")
      .locator("..")
      .evaluate((el) => el.getBoundingClientRect().top + scrollY - 88);
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      start + 20,
    );
  } else await heading.scrollIntoViewIfNeeded();
  await expect(heading.locator(":scope > .text-line")).toHaveCount(2);
  const lines = await heading
    .locator(":scope > .text-line")
    .evaluateAll((elements) =>
      elements.map((el) => ({
        y: el.getBoundingClientRect().top,
        bottom: el.getBoundingClientRect().bottom,
        position: getComputedStyle(el).position,
      })),
    );
  expect(lines[1].y).toBeGreaterThanOrEqual(lines[0].bottom - 1);
  expect(lines.every((line) => line.position === "static")).toBe(true);
  const logos = atlas.locator(".aws-logo-float img");
  await expect(logos).toHaveCount(4);
  for (const name of ["Amazon EKS", "AWS IAM", "Amazon EC2", "Amazon DynamoDB"])
    await expect(
      atlas.getByRole("img", { name: `${name} service logo` }),
    ).toHaveAttribute("src", /^\/aws\/.+\.svg$/);
  await expect
    .poll(() =>
      logos.evaluateAll((images) =>
        images.every((image) => (image as HTMLImageElement).naturalWidth > 0),
      ),
    )
    .toBe(true);
  if (info.project.name === "desktop") {
    const frame = atlas.locator(".aws-card-motion").first();
    const before = await frame.getAttribute("style");
    const top = await atlas
      .locator(".aws-atlas-viewport")
      .locator("..")
      .evaluate((el) => el.getBoundingClientRect().top + scrollY - 88);
    const distance = await atlas
      .locator(".aws-atlas-track")
      .evaluate((el) => el.scrollWidth - innerWidth);
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      top + distance * 0.55,
    );
    await expect(frame).not.toHaveAttribute("style", before!);
    await expect
      .poll(() => frame.evaluate((el) => getComputedStyle(el).transform))
      .toContain("matrix3d");
  }
});

test("intro: fresh entry reveals the identity before unlocking the page and plays once per tab", async ({
  page,
}, info) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const intro = page.getByRole("dialog", { name: "Portfolio introduction" });
  await expect(intro).toBeVisible();
  await expect(page.locator("#main-content")).toHaveAttribute("inert", "");
  await expect(intro.locator(".intro-name")).toHaveAttribute(
    "aria-label",
    "Nguyen Van Tuan Anh",
  );
  await expect(intro.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "100",
  );
  await expect(intro).toHaveCount(0, { timeout: 10000 });
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  await expect(page.locator("#main-content")).not.toHaveAttribute("inert", "");
  const nameSize = await page
    .locator("#hero-heading")
    .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  const roleSize = await page
    .locator(".hero-role-display")
    .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(nameSize).toBeGreaterThan(info.project.name === "desktop" ? 150 : 45);
  expect(roleSize).toBeGreaterThan(info.project.name === "desktop" ? 60 : 23);
  await page.reload();
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  await expect(intro).toHaveCount(0);
});

test("intro: Escape skips cleanly without leaving the page locked", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const intro = page.getByRole("dialog", { name: "Portfolio introduction" });
  await expect(intro).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(intro.getByRole("button", { name: /SKIP INTRO/ })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(intro).toHaveCount(0);
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  await expect(page.locator("#main-content")).not.toHaveAttribute("inert", "");
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
    "hidden",
  );
});

test("intro: reduced motion bypasses the intro and leaves the cloud atlas readable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  await expect(page.locator(".intro-screen")).toHaveCount(0);
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(page.locator(".aws-atlas")).not.toHaveAttribute(
    "data-horizontal",
    "true",
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Nguyen Van Tuan Anh — Cloud/DevOps Engineer",
  );
});

test("intro: a first-time direct section link opens the correct section without a loading gate", async ({
  page,
}) => {
  await page.goto("/#skills");
  await expect(page.locator("#main-content")).toHaveAttribute(
    "data-motion-ready",
    "true",
  );
  await expect(page.locator(".intro-screen")).toHaveCount(0);
  await expect(page.locator("#skills-title")).toBeInViewport();
  await expect(page.locator("#main-content")).not.toHaveAttribute("inert", "");
});
