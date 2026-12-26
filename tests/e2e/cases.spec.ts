import { expect, test } from "@playwright/test";
import cases from "../../content/cases.json";
import measurements from "../../content/measurements.json";
import { entries, featured, archive } from "../../components/showcase/works";

test("Each project has a readable walkthrough, editable model and working local artwork", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "Full inventory once");
  test.setTimeout(240000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#full");
  const index = page.locator(".work-list [data-preview]");
  await expect(index).toHaveCount(entries.length);
  expect(entries.length).toBe(65);
  expect(Object.keys(cases).sort()).toEqual(entries.map((e) => e.id).sort());
  const sheet = page.locator(".current-sheet");
  for (const [i, entry] of entries.entries()) {
    await index.nth(i).click();
    await expect(sheet.locator("h2")).toHaveText(entry.name);
    await expect(sheet.locator(".case-source")).toHaveAttribute(
      "href",
      entry.href,
    );
    await expect(sheet.locator("[download]")).toHaveAttribute(
      "href",
      "/diagrams/" + entry.id + ".drawio",
    );
    if (entry.id === "cloud-native-self-healing") {
      await sheet.getByText("State & audit").click();
      await sheet.locator(".step-index button").nth(4).click();
      await expect(sheet.locator(".step-copy")).toContainText("S3 Object Lock");
      await expect(sheet.locator("[download]")).toHaveAttribute(
        "href",
        "/diagrams/" + entry.id + "-audit.drawio",
      );
      await sheet.getByText("Recovery path").click();
    }
    const content = cases[entry.id as keyof typeof cases];
    const evidence = measurements[entry.id as keyof typeof measurements];
    await expect(sheet).toHaveAttribute("data-format", evidence.format);
    await expect(sheet.locator(".case-data a")).toHaveAttribute(
      "href",
      evidence.source,
    );
    await expect(sheet.locator(".case-data dd")).toHaveText(
      evidence.stats.map((x) => x.value.toLocaleString("en-US") + x.unit),
    );
    const controls = sheet.locator(".blueprint button");
    await expect(controls).toHaveCount(content.nodes.length);
    await controls.last().click();
    await expect(sheet.locator(".step-copy p")).toHaveText(
      content.nodes.at(-1)!.body,
    );
    expect(
      await sheet.evaluate(async (el) => {
        const xml = await (
          await fetch(el.querySelector("a[download]")!.getAttribute("href")!)
        ).text();
        const doc = new DOMParser().parseFromString(xml, "application/xml");
        const edges = Array.from(
          doc.querySelectorAll("mxGraphModel mxCell[edge][source][target]"),
        );
        await Promise.all(
          Array.from(
            el.querySelectorAll<HTMLImageElement>(
              ".blueprint img,.case-media img",
            ),
          ).map((img) => img.decode()),
        );
        return [
          doc.querySelectorAll("mxfile > diagram").length,
          edges.filter(
            (e) =>
              doc.getElementById(e.getAttribute("source")!) &&
              doc.getElementById(e.getAttribute("target")!),
          ).length,
        ];
      }),
    ).toEqual([2, content.arrows.length * 2]);
    await page.keyboard.press("Escape");
    await expect(sheet).toHaveCount(0);
  }
});
test("Diagram zoom, history and contributions remain accessible", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.locator(".spotlight button").first();
  await trigger.click();
  await expect(page).toHaveURL(/#work\/end4-pc$/);
  const sheet = page.locator(".current-sheet");
  await expect(sheet.locator(".pr-links a").first()).toHaveAttribute(
    "href",
    /pull\/250$/,
  );
  await sheet.locator(".case-actions button").click();
  await sheet.getByText("Expand ↗").click();
  const zoom = page.locator(".diagram-zoom[open]");
  await zoom.getByRole("button", { name: "Zoom in" }).click();
  await expect(zoom).toContainText("150%");
  await page.keyboard.press("Escape");
  await expect(zoom).toHaveCount(0);
  await sheet.locator(".step-index button").last().click();
  await expect(sheet.locator(".step-copy h4")).toHaveText("Desktop shell");
  expect(
    await sheet.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  await page.keyboard.press("ArrowLeft");
  await expect(sheet.locator("h2")).toHaveText(archive.at(-1)!.title);
  await page.keyboard.press("ArrowRight");
  await expect(sheet.locator("h2")).toHaveText(entries[featured.length].name);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});
