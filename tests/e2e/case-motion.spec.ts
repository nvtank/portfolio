import { expect, test } from "@playwright/test";

test("Lenis eases wheel input and the GSAP cover responds to actual scroll", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Desktop wheel gesture");
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/#work/cloud-native-self-healing");
  const sheet = page.locator(".current-sheet");
  await expect(sheet).toHaveAttribute("data-settled", "true");
  await expect(sheet).toHaveClass(/\blenis\b/);
  const positions = await sheet.evaluate(async (el) => {
    const values = new Set<number>();
    el.dispatchEvent(
      new WheelEvent("wheel", { deltaY: 520, bubbles: true, cancelable: true }),
    );
    for (let i = 0; i < 32; i++) {
      await new Promise<number>(requestAnimationFrame);
      values.add(el.scrollTop);
    }
    return Array.from(values);
  });
  expect(positions.length).toBeGreaterThan(2);
  await expect
    .poll(() => sheet.evaluate((el) => el.scrollTop))
    .toBeGreaterThan(515);
  await expect
    .poll(() =>
      sheet
        .locator(".case-media video")
        .evaluate((v) => new DOMMatrix(getComputedStyle(v).transform).a),
    )
    .toBeGreaterThan(1.03);
  await sheet.locator(".case-actions button").click();
  await expect
    .poll(() =>
      sheet
        .locator(".architecture")
        .evaluate((el) => Math.abs(el.getBoundingClientRect().y - 39)),
    )
    .toBeLessThan(8);
  await sheet.locator(".incident").getByText("Duplicate alert").click();
  await expect(sheet.locator(".response strong")).toHaveText("409");
  await page.locator(".case-tools .playback").click();
  await expect(sheet).not.toHaveClass(/\blenis\b/);
  await page.locator(".case-tools .playback").click();
  await expect(sheet).toHaveClass(/\blenis\b/);
  await page.keyboard.press("ArrowRight");
  await expect(sheet).toHaveAttribute("data-format", "lab");
  await expect(page.locator(".lenis")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(page.locator(".lenis")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("Distinct evidence controls work under reduced motion", async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#work/ai-image-detection-platform");
  const surface = page.locator(".current-sheet");
  await expect(surface).toHaveAttribute("data-format", "lab");
  await expect(surface).not.toHaveClass(/\blenis\b/);
  await surface.getByText("Clean images", { exact: true }).click();
  await expect(surface.locator(".rankings > div").first()).toContainText(
    "ConvNeXt-Tiny",
  );
  await expect(surface.locator(".blueprint img")).toHaveAttribute(
    "src",
    info.project.name === "mobile" ? /-mobile\.svg$/ : /platform\.svg$/,
  );
  await page.keyboard.press("ArrowRight");
  const slider = surface.getByRole("slider");
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(slider).toHaveValue("19");
  await expect(surface).toHaveAttribute("data-format", "track");
  await page.goto("/#work/tixflow");
  await surface.getByText("Standard · 8 rows").click();
  await expect(surface.locator(".auditorium i[data-lit=true]")).toHaveCount(
    160,
  );
  await page.goto("/#work/nixos-config");
  await surface
    .locator(".nix-panel")
    .getByRole("button", { name: "Full" })
    .click();
  await expect(surface.locator(".terminal")).toContainText("--profile full");
  await page.goto("/#work/sentinelops");
  await surface.getByRole("slider").focus();
  await page.keyboard.press("ArrowRight");
  await expect(surface.locator("output")).toContainText("Stale");
  await expect(surface).toHaveAttribute("data-id", "sentinelops");
});
