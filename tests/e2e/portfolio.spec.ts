import { expect, test } from "@playwright/test";

test("home and design-system render without runtime errors", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Nguyễn Văn Tuấn Anh");
  await expect(page.getByRole("img", { name: "Chân dung Nguyễn Văn Tuấn Anh" })).toBeVisible();
  await expect(page.locator(".hero-kicker")).toHaveCount(0);
  await expect(page.locator(".hero-coordinate")).toHaveCount(0);
  await expect(page.locator("#about")).toBeAttached();

  await page.goto("/design-system");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Design system");
  await expect(page.getByText("#12372A")).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test("language switch updates and persists the full portfolio language", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Mở menu" }).click();
  }
  const switcher = page.getByRole("button", { name: "Chuyển sang tiếng Anh" });
  await expect(switcher).toBeVisible();
  await switcher.click();

  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("From code to cloud");
  await expect(page.getByRole("link", { name: "About", exact: true })).toBeVisible();
  await expect(page.getByText("Six engineered systems.")).toBeAttached();

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open menu" }).click();
  }
  await expect(page.getByRole("button", { name: "Switch to Vietnamese" })).toBeVisible();
});

test("anchor navigation and root tooltips work", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Mở menu" }).click();
  }
  await page.getByRole("link", { name: "Về tôi", exact: true }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator("#about")).toBeInViewport();

  const rootButton = page.getByRole("button", { name: "Giá trị: Tư duy hệ thống" });
  await rootButton.focus();
  await expect(page.getByRole("tooltip", { name: "Tư duy hệ thống" })).toHaveClass(/is-visible/);
});

test("project cards support pointer and keyboard", async ({ page }, testInfo) => {
  await page.goto("/#projects");
  const firstCard = page.getByRole("button", { name: /AI-Generated Image Detection Platform/ });
  await firstCard.scrollIntoViewIfNeeded();
  if (testInfo.project.name === "mobile") {
    await firstCard.tap();
  } else {
    await firstCard.click();
  }
  await expect(firstCard).toHaveAttribute("aria-expanded", "true");
  const firstRepository = page.getByRole("link", { name: "Xem mã nguồn" }).first();
  await expect(firstRepository).toBeVisible();
  await expect(firstRepository).toHaveAttribute("href", "https://github.com/nvtank/AI_Image_Detector");

  const secondCard = page.getByRole("button", { name: /Cloud-Native Self-Healing Platform/ });
  await secondCard.focus();
  await page.keyboard.press("Enter");
  await expect(secondCard).toHaveAttribute("aria-expanded", "true");
});

test("portrait, contact channels and ecosystem interactions are present", async ({ page }, testInfo) => {
  await page.goto("/");
  const portrait = page.getByRole("img", { name: "Chân dung Nguyễn Văn Tuấn Anh" });
  const portraitBox = await portrait.boundingBox();
  expect(portraitBox?.width).toBeGreaterThanOrEqual(testInfo.project.name === "mobile" ? 95 : 110);

  await expect(page.getByRole("link", { name: "GitHub: @nvtank" }).first()).toHaveAttribute("href", "https://github.com/nvtank");
  await expect(page.getByRole("link", { name: "LinkedIn: nvtankk" }).first()).toHaveAttribute("href", "https://www.linkedin.com/in/nvtankk/");
  await expect(page.getByRole("link", { name: "Facebook: Tuan Anh" }).first()).toHaveAttribute("href", "https://www.facebook.com/tuan.anh.871341/");

  if (testInfo.project.name === "desktop") {
    await expect(page.locator(".ecosystem-rail")).toBeVisible();
    await page.mouse.move(320, 320);
    await expect(page.locator(".ecosystem-cursor")).toHaveClass(/is-visible/);
  }
});

test("contact validates client-side and prepares mailto", async ({ page }, testInfo) => {
  await page.goto("/#contact");
  const form = page.locator(".contact-form");
  const submit = form.getByRole("button", { name: "Soạn email" });
  if (testInfo.project.name === "mobile") {
    await submit.tap();
  } else {
    await submit.click();
  }
  await expect(page.getByText("Hãy kiểm tra lại các trường")).toBeVisible();
  await expect(page.getByText("Email chưa đúng định dạng.")).toBeVisible();

  await form.getByLabel("Tên của bạn").fill("NVT");
  await form.getByLabel("Email").fill("hello@example.com");
  await form.getByLabel("Nội dung trao đổi").fill("Mình muốn trao đổi về một hệ thống mới.");
  if (testInfo.project.name === "mobile") {
    await submit.tap();
  } else {
    await submit.click();
  }
  await expect(page.getByText("Đã chuẩn bị email")).toBeVisible();
  await expect(page.locator(".contact-bird")).toHaveClass(/is-flying/);
});

test("responsive skills never pin below md and do not duplicate spacers", async ({ page }, testInfo) => {
  await page.goto("/#skills");
  if (testInfo.project.name === "mobile") {
    await expect(page.locator(".skills-viewport").locator("xpath=..")).not.toHaveClass(/pin-spacer/);
    const transform = await page.locator(".skills-track").evaluate((element) => getComputedStyle(element).transform);
    expect(transform).toBe("none");
    return;
  }

  await page.locator("#skills").scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  const firstCount = await page.locator(".pin-spacer").count();
  await page.setViewportSize({ width: testInfo.project.name === "tablet" ? 800 : 1280, height: 900 });
  await page.setViewportSize({ width: testInfo.project.name === "tablet" ? 768 : 1440, height: testInfo.project.name === "tablet" ? 1024 : 1000 });
  await page.waitForTimeout(400);
  const secondCount = await page.locator(".pin-spacer").count();
  expect(secondCount).toBeLessThanOrEqual(Math.max(firstCount, 2));
});

test("reduced motion disables WebGL, Lenis and scroll pinning", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".static-garden")).toBeVisible();
  await expect(page.locator("canvas.hero-canvas")).toHaveCount(0);
  await page.locator("#skills").scrollIntoViewIfNeeded();
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  const scrollBehavior = await page.locator("html").evaluate((element) => getComputedStyle(element).scrollBehavior);
  expect(scrollBehavior).toBe("auto");
});

test("missing portrait falls back without a runtime crash", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Mobile intentionally uses the static poster.");
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.route("**/portrait.jpg", (route) => route.abort());
  await page.goto("/");
  await page.waitForTimeout(2400);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(pageErrors).toEqual([]);
});
