import { expect, test, type Page } from "@playwright/test";
import {
  archive,
  entries,
  featured,
  screensOf,
} from "../../components/showcase/works";
import { mergedWork } from "../../components/showcase/contributions";
import cases from "../../content/cases.json";
import {
  awards,
  projects,
  profile,
  focusTracks,
  skillStations,
  principles,
} from "../../content/site";
import { gallery, career } from "../../content/gallery";

async function visit(page: Page, hash = "") {
  await page.goto("/" + hash);
  const root = page.locator(".exhibition");
  await expect(root).toHaveAttribute("data-ready", "true");
  if (hash)
    await expect(page.locator(".ribbon")).not.toHaveAttribute(
      "data-entering",
      "true",
    );
  return root;
}
async function ensureFits(page: Page) {
  const wide = await page.evaluate(() =>
    Array.from(
      document.querySelectorAll<HTMLElement>(
        "html,body,.exhibition,.ribbon,.ribbon-scroll,.personal,.notebook,.catalog,.sheet,.case-extra",
      ),
    )
      .filter((el) => {
        // The two side panels intentionally extend beyond the viewport. Check
        // that neither focus nor a scroll request can pan that clipping layer.
        if (el.matches('.ribbon[data-layout="wave"]')) {
          el.scrollLeft = 40;
          return el.scrollLeft !== 0 || el.clientWidth !== innerWidth;
        }
        return el.scrollWidth > el.clientWidth + 1;
      })
      .map((el) => el.className || el.tagName),
  );
  expect(wide).toEqual([]);
}
const linkTo = (page: Page, name: string) =>
  page.getByRole("link", { name, exact: true });

test("first paint, navigation, readable identity and no horizontal overflow", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  const main = await visit(page);
  await expect(main.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Nguyen Van Tuan Anh — Cloud/DevOps Engineer",
  );
  await expect(main.locator("[data-card]")).toHaveCount(featured.length);
  await expect(main.locator("[data-card]").first()).toHaveAccessibleName(
    "TF3 Self-Heal Platform",
  );
  const spotlight = main.locator(".spotlight a");
  await expect(spotlight).toHaveCount(3);
  for (const [i, pr] of [
    "pctrade/end4-pC/pull/250",
    "VietSory/SentinelOps/pull/81",
    "truongcongtu318/capstone-phase2/pull/44",
  ].entries()) {
    await expect(spotlight.nth(i)).toBeInViewport({ ratio: 0.98 });
    await expect(spotlight.nth(i)).toHaveAttribute(
      "href",
      "https://github.com/" + pr,
    );
  }
  await expect(main.locator(".ribbon")).not.toHaveAttribute(
    "data-entering",
    "true",
  );
  await expect(main.locator("[data-card]").first()).toBeInViewport();
  await expect(main.locator(".edge")).toHaveCount(2);
  await ensureFits(page);
  await main.locator(".top button").last().click();
  await expect(
    page.getByRole("img", { name: "Portrait of Nguyen Van Tuan Anh" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(main).toHaveAttribute("data-view", "featured");
  await expect(main.locator(".top button").last()).toBeFocused();
  expect(errors).toEqual([]);
});

test("route changes, browser history and Escape preserve the originating view", async ({
  page,
}) => {
  const main = await visit(page, "#featured");
  await main.getByRole("button", { name: "Full", exact: true }).click();
  await expect(main).toHaveAttribute("data-view", "full");
  await main.locator(".top button").last().click();
  await expect(main).toHaveAttribute("data-view", "profile");
  await page.keyboard.press("Escape");
  await expect(main).toHaveAttribute("data-view", "full");
  await page.goBack();
  await expect(main).toHaveAttribute("data-view", "profile");
  await page.goForward();
  await expect(main).toHaveAttribute("data-view", "full");
  await page.keyboard.press("Escape");
  await expect(main).toHaveAttribute("data-view", "featured");
  await expect(main.locator(".ribbon")).not.toHaveAttribute("inert", "");
});

test("all project descriptions, stacks, periods, repositories and next/previous links", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "#repositories");
  await page.locator(".work-list button").first().click();
  const sheet = page.locator(".current-sheet");
  for (const work of featured) {
    await expect(sheet.locator("h2")).toHaveText(work.name);
    if (work.description !== cases[work.id as keyof typeof cases].pitch)
      await expect(sheet.locator(".case-summary")).toHaveText(work.description);
    await expect(sheet.locator(".case-live")).toHaveCount(work.live ? 1 : 0);
    await expect(sheet.locator(".screen-row figure")).toHaveCount(
      screensOf(work.id).length,
    );
    await expect(sheet.locator(".case-meta")).toContainText(work.period);
    await expect(sheet.locator(".case-source")).toHaveAttribute(
      "href",
      work.href,
    );
    await expect(sheet.locator(".case-notes li")).toHaveText(work.tags);
    await expect(sheet.locator("video")).toHaveCount(2);
    await expect(sheet.locator(".motion-cover img").first()).toHaveAttribute(
      "alt",
      work.fullName,
    );
    await ensureFits(page);
    await page.keyboard.press("ArrowRight");
  }
  expect(
    projects.every((p) =>
      featured.some((f) => f.id === p.slug && f.href === p.links[0].href),
    ),
  ).toBeTruthy();
  await expect(sheet.locator("h2")).toHaveText(featured[0].name);
  await page.keyboard.press("ArrowLeft");
  await expect(sheet.locator("h2")).toHaveText(featured.at(-1)!.name);
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);
  await expect(page.locator(".work-list button").first()).toBeFocused();
});

test("opening a direct project link and stepping cannot take Close off-site", async ({
  page,
}) => {
  await visit(page, "#work/cloud-native-self-healing");
  const modal = page.getByRole("dialog");
  await expect(modal).toContainText("immutable audit logging");
  await expect(modal.locator(".case-source")).toHaveAttribute(
    "href",
    "https://github.com/nvtank/Cloud-Native-Self-Heal-System",
  );
  await page.keyboard.press("ArrowRight");
  await expect(modal.locator(".current-sheet h2")).toHaveText(featured[1].name);
  await modal.getByRole("button", { name: "Close project" }).click();
  await expect(page).toHaveURL(/\/#featured$/);
  await expect(modal).toHaveCount(0);
});

test("career covers Xbrain, both internships, education and club work", async ({
  page,
}) => {
  await visit(page, "#experience");
  const book = page.locator(".notebook");
  for (const job of career) {
    await expect(book).toContainText(job.role + " at " + job.company);
    await expect(book).toContainText(job.period);
    for (const point of job.points) await expect(book).toContainText(point);
  }
  await expect(book).toContainText("Vice Head of VKU Skills Club");
  await expect(book).toContainText("Vietnam–Korea University");
  await ensureFits(page);
});

test("focus, working principles and AWS service artwork remain accessible", async ({
  page,
}) => {
  await visit(page, "#focus");
  const book = page.locator(".notebook");
  for (const subject of skillStations)
    await expect(book).toContainText(subject.skills.join(" · "));
  for (const name of [
    "Amazon EKS",
    "AWS IAM",
    "Amazon EC2",
    "Amazon DynamoDB",
  ]) {
    const logo = book.getByRole("img", { name: name + " service logo" });
    await expect(logo).toHaveAttribute("src", /^\/aws\/.+\.svg$/);
    await expect
      .poll(() => logo.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
  const rows = book.locator("details");
  await expect(rows).toHaveCount(focusTracks.length + principles.length);
  await rows.first().locator("summary").click();
  await expect(rows.first().locator("ul")).toBeVisible();
  await expect(rows.first()).toContainText("IRSA-scoped identity");
  await rows.last().locator("summary").click();
  await expect(rows.last().locator("p")).toHaveText(principles.at(-1)!.body);
  await ensureFits(page);
});

test("all recognition entries remain linked from the profile", async ({
  page,
}) => {
  await visit(page, "#profile");
  await expect(page.locator(".saa-link")).toHaveText(
    "AWS Certified Solutions Architect – Associate",
  );
  await page.locator(".saa-link").click();
  await expect(page.locator(".certificate h3")).toHaveText(
    "AWS Certified Solutions Architect – Associate",
  );
  await expect(page.locator(".certificate a")).toHaveAttribute(
    "href",
    "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
  );
  const rows = page.locator(".notebook article");
  await expect(rows).toHaveCount(6);
  for (const [i, item] of [...awards].reverse().entries()) {
    await expect(rows.nth(i)).toContainText(item.title);
    await expect(rows.nth(i)).toContainText(item.level);
  }
  await ensureFits(page);
});

test("contact destinations and clipboard success without touching the system clipboard", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value: string) => {
          document.documentElement.dataset.copied = value;
        },
      },
    }),
  );
  await visit(page, "#contact");
  await expect(linkTo(page, "nvtankwork@gmail.com")).toHaveAttribute(
    "href",
    "mailto:nvtankwork@gmail.com",
  );
  for (const href of [profile.github, profile.linkedin, profile.facebook]) {
    await expect(page.locator('.bio a[href="' + href + '"]')).toBeVisible();
  }
  await page.locator(".contact-info button").click();
  await expect(page.locator(".contact-info button")).toHaveText("Copied ✓");
  await expect(page.locator("html")).toHaveAttribute(
    "data-copied",
    "nvtankwork@gmail.com",
  );
  await ensureFits(page);
});

test("photographs cycle in both directions, zoom and restore their trigger", async ({
  page,
}) => {
  await visit(page, "#field-notes");
  const choices = page.locator(".photos button");
  await expect(choices).toHaveCount(9);
  await choices.first().click();
  const lightbox = page.getByRole("dialog", { name: "Photo archive" });
  for (const photo of gallery) {
    const img = lightbox.getByRole("img", { name: photo.alt });
    await expect(img).toHaveAttribute("src", photo.src);
    await expect
      .poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
    await page.keyboard.press("ArrowRight");
  }
  await page.keyboard.press("ArrowLeft");
  await expect(lightbox.getByRole("img")).toHaveAttribute(
    "src",
    gallery.at(-1)!.src,
  );
  const zoom = lightbox.getByRole("slider");
  await zoom.press("ArrowRight");
  await expect(zoom).toHaveValue("1.1");
  expect(
    await lightbox
      .locator(".zoom-area")
      .evaluate((e) => e.scrollWidth > e.clientWidth),
  ).toBeTruthy();
  await page.keyboard.press("Escape");
  await expect(lightbox).toHaveCount(0);
  await expect(choices.first()).toBeFocused();
});

test("Contributions separates upstream stars, topics and merged PR links", async ({
  page,
}) => {
  const main = await visit(page, "#full");
  const trigger = main.getByRole("button", {
    name: "Contributions",
    exact: true,
  });
  await trigger.click();
  const articles = main.locator(".oss article");
  await expect(articles).toHaveCount(mergedWork.length);
  await expect(main.locator(".oss-total")).toContainText("394");
  await expect(articles.first()).toContainText("4,093");
  await expect(main.locator('.oss-links a[href*="/pull/"]')).toHaveCount(
    mergedWork.reduce((sum, item) => sum + item.changes.length, 0),
  );
  await expect(
    main.locator('.oss-links a[href*="author%3Anvtank"]'),
  ).toHaveCount(mergedWork.length);
  await main.getByRole("button", { name: "AWS", exact: true }).click();
  await expect(articles).toHaveCount(4);
  await expect(articles.nth(1)).toContainText("Karpenter");
  await main.getByRole("button", { name: "Linux", exact: true }).click();
  await expect(articles).toHaveCount(2);
  await expect(
    articles.first().getByRole("link", { name: /#250/ }),
  ).toHaveAttribute("href", "https://github.com/pctrade/end4-pC/pull/250");
  await expect(articles.last()).toContainText("systemd");
  await ensureFits(page);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(main).toHaveAttribute("data-view", "full");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await page.getByRole("button", { name: "Contributor", exact: true }).click();
  await page.getByRole("searchbox").fill("linux");
  await expect(main.locator(".work-list a")).toHaveCount(2);
});

test("Full lists every study, contribution and archive link, search and filter reset", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "#full");
  const list = page.locator(".work-list");
  await expect(list.locator("[data-preview]")).toHaveCount(entries.length);
  expect(
    await list
      .locator("a")
      .evaluateAll((a) => a.map((el) => el.getAttribute("href"))),
  ).toEqual(archive.map((w) => "#full/" + w.id));
  expect(new Set([...archive, ...featured].map((x) => x.href)).size).toBe(
    entries.length,
  );
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await page.getByRole("button", { name: "Mobile", exact: true }).click();
  await expect(list.locator("a")).toHaveCount(
    archive.filter((x) => x.category === "Mobile").length,
  );
  await expect(list).toContainText("Food Delivery");
  const search = page.getByRole("searchbox");
  await search.fill("nixos");
  await expect(list.getByRole("status")).toContainText(
    "No matching repositories",
  );
  await list.getByRole("button", { name: "Reset filters" }).click();
  await expect(list.locator("a")).toHaveCount(archive.length);
  await search.fill("nixos");
  await expect(list.locator("a")).toHaveCount(0);
  await expect(list.locator("[aria-haspopup]")).toHaveText(
    "NixOS Hyprland Workstation",
  );
  await list.locator("[aria-haspopup]").click();
  await expect(page.locator(".current-sheet header a")).toHaveAttribute(
    "href",
    "https://github.com/nvtank/nixos-hyprland-workstation",
  );
  await ensureFits(page);
});

test("original project film accepts a seek and is reachable from Full", async ({
  page,
}) => {
  await visit(page, "#full");
  await page.locator(".index-tools button").last().click();
  const video = page.locator(".notebook video");
  await expect(video).toHaveAttribute("src", "/films/repository-studies.mp4");
  await expect
    .poll(() => video.evaluate((v) => (v as HTMLVideoElement).duration))
    .toBeGreaterThan(5);
  await video.evaluate((v) => {
    const film = v as HTMLVideoElement;
    film.currentTime = 4;
  });
  await expect
    .poll(() => video.evaluate((v) => (v as HTMLVideoElement).currentTime))
    .toBeCloseTo(4, 1);
  await page.keyboard.press("Escape");
  await expect(page.locator(".work-list")).toBeVisible();
});

test("design reference documents colour, type and responsive motion", async ({
  page,
}) => {
  await page.goto("/design-system");
  await expect(page.locator("h1")).toHaveText("Design system");
  await expect(page.locator("main")).toContainText("Inter");
  await expect(page.locator(".chips span")).toHaveText([
    "#000000",
    "#717171",
    "#fafafa",
    "#ff430f",
  ]);
  await expect(page.locator("main")).toContainText("Reduced motion");
  await ensureFits(page);
});

test("no JS still exposes the featured destinations", async ({
  browser,
  baseURL,
}) => {
  const plain = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await plain.newPage();
    await page.goto("/");
    await expect(page.locator(".no-js a")).toHaveCount(featured.length);
    await expect(page.locator(".no-js a").last()).toBeVisible();
    expect(
      await page
        .locator(".no-js a")
        .evaluateAll((a) => a.map((el) => el.getAttribute("href"))),
    ).toEqual(featured.map((w) => w.href));
  } finally {
    await plain.close();
  }
});

test("project screens open enlarged and arrow keys stay inside the viewer", async ({
  page,
}) => {
  await page.goto("/#work/tixflow");
  const sheet = page.locator(".current-sheet");
  const shots = screensOf("tixflow");
  await expect(sheet.locator(".screen-row figure")).toHaveCount(shots.length);
  const first = sheet.locator(".screen-row button").first();
  await first.click();
  const viewer = page.getByRole("dialog", { name: /screens$/ });
  await expect(viewer.locator(".photo-bar span")).toHaveText(shots[0].caption);
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator(".photo-bar span")).toHaveText(shots[1].caption);
  await page.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
  await expect(sheet.locator("h2")).toHaveText("TixFlow Event Ticketing");
  await expect(first).toBeFocused();
  await ensureFits(page);
});
