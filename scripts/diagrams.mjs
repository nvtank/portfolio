// Run from the repository root. See docs/gallery-design.md for the editor build.
import { icons, views } from "./diagram-symbols.mjs";
import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";

const editor = readFileSync(
  process.env.DRAWIO_VIEWER || "test-results/draw-editor/viewer-static.min.js",
);
if (
  createHash("sha256").update(editor).digest("hex") !==
  "95adb0d2a349bcaae8faf160ee09e70c3caf8bb0e1df7f620c888545bb152e0d"
)
  throw Error("Unexpected draw.io engine version");
const cases = JSON.parse(readFileSync("content/cases.json", "utf8"));
cases["cloud-native-self-healing-audit"] = JSON.parse(
  readFileSync("content/audit.json", "utf8"),
);
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
});
try {
  const page = await browser.newPage({
    viewport: { width: 1450, height: 900 },
  });
  await page.route("**/*", (route) => route.abort());
  await page.setContent(
    '<!doctype html><div id="editor" style="position:relative"></div>',
  );
  await page.addScriptTag({ content: editor.toString() });
  const results = await page.evaluate(
    ({ cases, icons, views }) => {
      const graph = new Graph(document.getElementById("editor"));
      graph.setEnabled(false);
      graph.setHtmlLabels(false);
      const files = {};
      function render(id, entry, narrow) {
        const { nodes, arrows, kind, flow } = entry;
        const [symbols, left, right, custom] = views[id];
        const glyphs = symbols.split(" ");
        const links = custom || arrows.map((_, i) => String(i) + String(i + 1));
        const repo = id === "jira-kanban";
        const six = nodes.length === 6;
        const width = narrow ? 670 : six ? 1220 : 1320;
        const height = narrow ? (six ? 852 : 596) : six || repo ? 614 : 344;
        const model = graph.getModel();
        model.clear();
        const layer = graph.getDefaultParent();
        const bg = "#ffffff",
          ink = "#16283c",
          blue = "#285891";
        const base =
          "html=0;fontFamily=Arial;strokeColor=none;fillColor=none;movable=1;fontColor=" +
          ink +
          ";";
        const add = (label, x, y, w, h, style = "", p = layer) =>
          graph.insertVertex(p, null, label, x, y, w, h, base + style);
        const text = (label, x, y, w, h, size, extra = "", p = layer) =>
          add(label, x, y, w, h, "fontSize=" + size + ";" + extra, p);
        const coords = narrow
          ? [
              [158, 210],
              [512, 210],
              [512, 464],
              [158, 464],
              [158, 718],
              [512, 718],
            ]
          : six
            ? [
                [182, 210],
                [610, 210],
                [1038, 210],
                [1038, 464],
                [610, 464],
                [182, 464],
              ]
            : [
                [168, 210],
                [486, 210],
                [834, 210],
                [1152, 210],
              ];
        if (!narrow && id === "ai-assistant-da-nang")
          coords.splice(3, 3, ...coords.slice(3).reverse());
        if (narrow && id === "ai-image-detection-platform")
          coords.splice(4, 2, coords[5], coords[4]);
        if (repo && !narrow)
          coords.splice(0, 4, [660, 210], [228, 464], [660, 464], [1092, 464]);
        model.beginUpdate();
        add("", 0, 0, width, height, "fillColor=#ffffff;locked=1;");
        text(
          flow,
          26,
          16,
          width - 50,
          38,
          narrow ? 25 : 27,
          "align=left;fontStyle=1;",
        );
        if (!narrow)
          text(
            kind.toUpperCase(),
            width - 448,
            18,
            420,
            34,
            16,
            "align=right;fontColor=" + blue + ";",
          );
        function zone(x, y, w, h, title) {
          add(
            "",
            x,
            y,
            w,
            h,
            "rounded=1;arcSize=6;fillColor=#f7f9fc;strokeColor=#cbd5e1;strokeWidth=1.2;",
          );
          text(
            title.toUpperCase(),
            x + 16,
            y + 9,
            w - 32,
            25,
            narrow ? 17 : 16,
            "align=left;fontStyle=1;fontColor=#526b84;",
          );
        }
        if (narrow) zone(18, 75, width - 36, height - 109, kind);
        else if (six || repo) {
          zone(20, 75, width - 40, 220, left);
          zone(20, 349, width - 40, 220, right);
        } else {
          zone(20, 75, 592, 220, left);
          zone(708, 75, 592, 220, right);
        }
        const cells = nodes.map(({ name, tech }, i) => {
          const [cx, cy] = coords[i];
          const icon = icons[glyphs[i]];
          if (!icon) throw Error("Missing symbol for " + name);
          const w = narrow ? 210 : 190;
          const cell = add(
            "",
            cx - w / 2,
            cy - 69,
            w,
            138,
            "rounded=1;arcSize=8;",
          );
          add(
            "",
            (w - 60) / 2,
            4,
            60,
            60,
            "shape=image;aspect=fixed;image=data:image/svg+xml," + icon + ";",
            cell,
          );
          text(name, 0, 70, w, 32, narrow ? 23 : 21, "fontStyle=1;", cell);
          text(
            tech,
            -8,
            102,
            w + 16,
            28,
            narrow ? 20 : 18,
            "fontColor=#425a73;",
            cell,
          );
          return cell;
        });
        const routes = links.map(([a, b], i) => {
          const [sx, sy] = coords[a],
            [ex, ey] = coords[b];
          let via = [];
          let anchors = "";
          if (!narrow && a === "3" && b === "5") {
            via = [
              [sx + 4, 587],
              [ex + 4, 587],
            ];
          } else if (!narrow && a === "2" && b === "4") {
            via = [
              [sx - 76, 322],
              [ex, 322],
            ];
            anchors = "exitX=0.1;exitY=1;";
          } else if (narrow && a === "1" && b === "4") {
            via = [
              [642, sy],
              [642, ey],
            ];
          } else if (sx !== ex && sy !== ey) {
            const mid = (sy + ey) / 2;
            if (repo && !narrow) via = [[ex, sy]];
            else {
              const offset = ex > sx ? 75 : -75;
              via = [
                [sx + offset, mid],
                [ex + 4, mid],
              ];
              anchors = "exitX=" + (0.5 + offset / 210) + ";exitY=1;";
            }
          }
          const vertical = sx === ex && !via.length;
          const e = graph.insertEdge(
            layer,
            null,
            arrows[i],
            cells[a],
            cells[b],
            "html=0;fontFamily=Arial;fontSize=" +
              (narrow ? 19 : 17) +
              ";fontColor=" +
              blue +
              ";strokeColor=#52759c;endArrow=block;endSize=7;endFill=1;strokeWidth=2;rounded=1;labelBackgroundColor=" +
              bg +
              ";" +
              anchors,
          );
          if (via.length)
            e.geometry.points = via.map(([x, y]) => new mxPoint(x, y));
          if (vertical) e.geometry.offset = new mxPoint(0, -9);
          if (narrow && a === "1" && b === "4")
            e.geometry.offset = new mxPoint(-53, -114);
          return e;
        });
        model.endUpdate();
        const xml = mxUtils.getXml(new mxCodec().encode(model));
        const variant = narrow ? "mobile" : "desktop";
        const sheet =
          '<diagram id="' +
          id +
          "-" +
          variant +
          '" name="' +
          variant +
          '">' +
          xml +
          "</diagram>";
        const doc = mxUtils.parseXml("<mxfile>" + sheet + "</mxfile>");
        model.clear();
        new mxCodec(doc).decode(doc.querySelector("mxGraphModel"), model);
        graph.refresh();
        const edges = graph.getChildEdges(graph.getDefaultParent());
        if (
          edges.length !== arrows.length ||
          edges.some((e) => !e.source || !e.target)
        )
          throw Error(id + " invalid connections");
        const svg = graph.getSvg(bg, 1, 0);
        svg.style.colorScheme = "light";
        const rects = cells.map(({ geometry: g }) => [
          g.x,
          g.y,
          g.width,
          g.height,
        ]);
        const paths = routes.map((edge) => {
          const pts = graph.view.getState(
            model.getCell(edge.id),
          ).absolutePoints;
          return (
            "M" +
            pts.map((p) => Math.round(p.x) + " " + Math.round(p.y)).join(" L")
          );
        });
        const labels = edges.map((edge) => {
          const bb = graph.view.getState(edge).text.boundingBox;
          if (bb.x < 0 || bb.x + bb.width > width)
            throw Error(id + " edge label exceeds sheet");
          return [
            Math.floor(bb.x) - 2,
            Math.floor(bb.y) - 2,
            Math.ceil(bb.width) + 5,
            Math.ceil(bb.height) + 5,
          ];
        });
        return {
          sheet,
          svg: new XMLSerializer().serializeToString(svg),
          layout: { width, height, rects, paths, labels },
        };
      }
      for (const [id, entry] of Object.entries(cases)) {
        const desktop = render(id, entry, false),
          mobile = render(id, entry, true);
        files[id] = {
          source:
            '<mxfile host="app.diagrams.net">' +
            desktop.sheet +
            mobile.sheet +
            "</mxfile>",
          desktop,
          mobile,
        };
      }
      return files;
    },
    { cases, icons, views },
  );
  const layouts = {};
  mkdirSync("public/diagrams", { recursive: true });
  for (const [id, { source, desktop, mobile }] of Object.entries(results)) {
    const file = "public/diagrams/" + id;
    writeFileSync(file + ".drawio", source + "\n");
    writeFileSync(file + ".svg", desktop.svg + "\n");
    writeFileSync(file + "-mobile.svg", mobile.svg + "\n");
    layouts[id] = { desktop: desktop.layout, mobile: mobile.layout };
  }
  writeFileSync(
    "content/diagram-layouts.json",
    JSON.stringify(layouts, null, 2) + "\n",
  );
  console.log(
    "Exported both artboards for",
    Object.keys(results).length,
    "draw.io models",
  );
} finally {
  await browser.close();
}
