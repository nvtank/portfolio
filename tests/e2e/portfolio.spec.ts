import { expect, test } from "@playwright/test";

test("home and design-system render without runtime errors", async ({
  page,
}) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Nguyen Van Tuan Anh",
  );
  await expect(
    page.getByRole("img", { name: "Portrait of Nguyen Van Tuan Anh" }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator(".hero-kicker")).toHaveCount(0);
  await expect(page.locator(".hero-coordinate")).toHaveCount(0);
  await expect(page.locator("#about")).toBeAttached();

  await page.goto("/design-system");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "design system",
  );
  await expect(page.getByText("#12372A")).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test("the site is English-only with no language switcher", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator(".language-switch")).toHaveCount(0);
  await expect(page.getByText("Six engineered systems.")).toBeAttached();
});

test("flowing pathways and opt-in nature audio are interactive", async ({
  page,
}) => {
  await page.goto("/");
  const sound = page.getByRole("button", { name: "Turn nature sounds on" });
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await sound.click();
  await expect(
    page.getByRole("button", { name: "Turn nature sounds off" }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.goto("/#pathways");
  const pathways = page.locator("#pathways");
  await expect(pathways.locator(".flowing-menu__item")).toHaveCount(4);
  await expect(
    pathways.getByRole("link", { name: /Platform Engineering/ }),
  ).toHaveAttribute("href", "#focus");
});

test("organic transitions connect every home section", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".section-transition")).toHaveCount(9);
  await expect(page.locator(".section-transition--canopy")).toHaveCount(3);
  await expect(page.locator(".section-transition--sunrise")).toHaveCount(1);
});

test("content components share the viewport entrance system", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/reveal-ready/);

  const focusWheel = page.locator(".focus-wheel-shell");
  await focusWheel.scrollIntoViewIfNeeded();
  await expect(focusWheel).toHaveAttribute("data-revealed", "true");
  await expect(page.locator(".focus-detail")).toHaveAttribute(
    "data-revealed",
    "true",
  );

  const featuredProject = page.locator(".project-feature");
  await featuredProject.scrollIntoViewIfNeeded();
  await expect(featuredProject).toHaveAttribute("data-revealed", "true");
  await expect(page.locator("[data-reveal]").first()).toBeAttached();
});

test("anchor navigation and root tooltips work", async ({ page }, testInfo) => {
  await page.goto("/");
  // The gooey link row is a desktop affordance; below 1100px the nav lives in the
  // staggered menu panel, so it has to be opened first.
  if (testInfo.project.name !== "desktop") {
    await page.getByRole("button", { name: "Open menu" }).click();
  }
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator("#about")).toBeInViewport();

  const rootButton = page.getByRole("button", {
    name: "Value: Systems thinking",
  });
  await rootButton.focus();
  await expect(
    page.getByRole("tooltip", { name: "Systems thinking" }),
  ).toHaveClass(/is-visible/);
});

test("mobile navigation stays inside the viewport", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name === "desktop",
    "Desktop uses the full nav row.",
  );
  await page.goto("/");

  const headerBox = await page.locator(".site-header").boundingBox();
  const navBox = await page.locator(".nav-shell").boundingBox();
  const viewport = page.viewportSize();

  expect(headerBox?.x).toBeGreaterThanOrEqual(0);
  expect(navBox?.x).toBeGreaterThanOrEqual(0);
  expect((navBox?.x ?? 0) + (navBox?.width ?? 0)).toBeLessThanOrEqual(
    viewport?.width ?? 0,
  );
  await expect(page.locator(".nav-toggle-icon i")).toHaveCount(3);
});

test("project cards support pointer and keyboard", async ({ page }) => {
  await page.goto("/#projects");
  // The lead project is a case-study showcase — its details and repo link are always visible, no toggle.
  const featured = page.locator(".project-feature");
  await featured.scrollIntoViewIfNeeded();
  const featuredRepository = featured.getByRole("link", {
    name: "View source",
  });
  await expect(featuredRepository).toBeVisible();
  await expect(featuredRepository).toHaveAttribute(
    "href",
    "https://github.com/nvtank/AI_Image_Detector",
  );

  const secondCard = page.getByRole("button", {
    name: /Cloud-Native Self-Healing Platform/,
  });
  const detailsId = await secondCard.getAttribute("aria-controls");
  expect(detailsId).toBeTruthy();
  await expect(page.locator(`#${detailsId}`)).toBeHidden();

  await secondCard.focus();
  await page.keyboard.press("Enter");
  await expect(secondCard).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(`#${detailsId}`)).toBeVisible();
  await expect(
    page.locator(`#${detailsId}`).getByRole("link", { name: "View source" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/nvtank/Cloud-Native-Self-Heal-System",
  );
});

test("portrait, contact channels and ecosystem interactions are present", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  const portrait = page.getByRole("img", {
    name: "Portrait of Nguyen Van Tuan Anh",
  });
  const portraitBox = await portrait.boundingBox();
  // Sized for the identity chip in the redesigned hero: clamp(6.5rem, 7.4vw, 7.4rem), 5.4rem on mobile.
  expect(portraitBox?.width).toBeGreaterThanOrEqual(
    testInfo.project.name === "mobile" ? 84 : 100,
  );

  await expect(
    page.getByRole("link", { name: "GitHub: @nvtank" }).first(),
  ).toHaveAttribute("href", "https://github.com/nvtank");
  await expect(
    page.getByRole("link", { name: "LinkedIn: nvtankk" }).first(),
  ).toHaveAttribute("href", "https://www.linkedin.com/in/nvtankk/");
  await expect(
    page.getByRole("link", { name: "Facebook: Tuan Anh" }).first(),
  ).toHaveAttribute("href", "https://www.facebook.com/tuan.anh.871341/");

  if (testInfo.project.name === "desktop") {
    await expect(page.locator(".ecosystem-rail")).toBeVisible();
    await page.mouse.move(320, 320);
    await expect(page.locator(".ecosystem-cursor")).toHaveClass(/is-visible/);
  }
});

test("contact panel exposes the address and copies it", async ({ page }) => {
  await page.goto("/#contact");
  // The mailto form is gone; the address itself is the interface now.
  await expect(page.locator(".contact-form")).toHaveCount(0);

  const panel = page.locator(".contact-panel");
  await panel.scrollIntoViewIfNeeded();
  await expect(
    panel.getByRole("link", { name: "nvtankwork@gmail.com" }),
  ).toHaveAttribute("href", "mailto:nvtankwork@gmail.com");
  await expect(
    panel.getByRole("link", { name: /Open mail app/ }),
  ).toHaveAttribute("href", "mailto:nvtankwork@gmail.com");

  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await panel.getByRole("button", { name: "Copy address" }).click();
  await expect(
    panel.getByRole("button", { name: "Copied to clipboard" }),
  ).toBeVisible();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toBe("nvtankwork@gmail.com");
});

test("responsive skills never pin below md and do not duplicate spacers", async ({
  page,
}, testInfo) => {
  await page.goto("/#skills");
  if (testInfo.project.name === "mobile") {
    await expect(
      page.locator(".skills-viewport").locator("xpath=.."),
    ).not.toHaveClass(/pin-spacer/);
    const transform = await page
      .locator(".skills-track")
      .evaluate((element) => getComputedStyle(element).transform);
    expect(transform).toBe("none");
    return;
  }

  await page.locator("#skills").scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  const firstCount = await page.locator(".pin-spacer").count();
  await page.setViewportSize({
    width: testInfo.project.name === "tablet" ? 800 : 1280,
    height: 900,
  });
  await page.setViewportSize({
    width: testInfo.project.name === "tablet" ? 768 : 1440,
    height: testInfo.project.name === "tablet" ? 1024 : 1000,
  });
  await page.waitForTimeout(400);
  const secondCount = await page.locator(".pin-spacer").count();
  expect(secondCount).toBeLessThanOrEqual(Math.max(firstCount, 2));
});

test("reduced motion disables WebGL, Lenis and scroll pinning", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".static-garden")).toBeVisible();
  await expect(page.locator("canvas.hero-canvas")).toHaveCount(0);
  await page.locator("#skills").scrollIntoViewIfNeeded();
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  const scrollBehavior = await page
    .locator("html")
    .evaluate((element) => getComputedStyle(element).scrollBehavior);
  expect(scrollBehavior).toBe("auto");
});

test("missing portrait falls back without a runtime crash", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name === "mobile",
    "Mobile intentionally uses the static poster.",
  );
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.route("**/portrait.jpg", (route) => route.abort());
  await page.goto("/");
  await page.waitForTimeout(2400);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(pageErrors).toEqual([]);
});
