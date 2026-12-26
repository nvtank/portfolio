import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import {
  relativeSlot,
  wrap,
  ribbonFrame,
  ribbonSize,
  ribbonSpeed,
  wave,
  recenterScroll,
  mobileLayout,
  enterFrame,
  hitContour,
  projectedSheet,
} from "../lib/ribbon.ts";

const near = (a, b) =>
  assert.ok(Math.abs(a - b) < 1e-6, `${a} differs from ${b}`);

function readContent(name) {
  return JSON.parse(
    readFileSync(new URL(`../content/${name}.json`, import.meta.url), "utf8"),
  );
}

test("project measurements have sources and code walkthroughs pin their files", () => {
  const cases = readContent("cases");
  const evidence = readContent("measurements");
  assert.deepEqual(Object.keys(evidence).sort(), Object.keys(cases).sort());
  for (const [id, { source, context, stats }] of Object.entries(evidence)) {
    assert.ok(context.trim(), id);
    assert.equal(new URL(source).origin, "https://github.com", id);
    assert.ok(stats.length >= 2, id);
    for (const stat of stats) {
      assert.ok(stat.label.trim() && Number.isFinite(stat.value), id);
    }
  }
  for (const [id, { base, steps }] of Object.entries(
    readContent("code-paths"),
  )) {
    assert.ok(cases[id], id);
    assert.match(
      base,
      /^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[a-f0-9]{40}\/$/,
      id,
    );
    assert.equal(new Set(steps.map((s) => s.path)).size, steps.length, id);
    for (const step of steps) {
      assert.ok(
        step.path.trim() && new URL(step.path, base).href.startsWith(base),
        id,
      );
    }
  }
});

test("every project is illustrated by its own local captures", () => {
  const folder = new URL("../public", import.meta.url).href;
  const file = (path) => existsSync(new URL(folder + path));
  const cases = readContent("cases");
  const screens = readContent("screens");
  assert.deepEqual(Object.keys(screens).sort(), Object.keys(cases).sort());
  const used = new Set();
  for (const [id, shots] of Object.entries(screens)) {
    assert.ok(shots.length >= 1, id);
    for (const { src, caption, width, height } of shots) {
      assert.ok(file(src), src);
      assert.ok(src.startsWith("/works/shots/" + id + "-"), src);
      assert.ok(caption.trim() && width > 0 && height > 0, src);
      used.add(src.split("/").pop());
    }
    const film = file("/films/works/" + id + ".webp");
    assert.ok(film || file("/works/covers/" + id + ".webp"), id);
    if (film)
      for (const end of [".mp4", "-study.mp4", "-study.webp"])
        assert.ok(file("/films/works/" + id + end), id + end);
  }
  const stored = readdirSync(new URL(folder + "/works/shots"));
  assert.deepEqual(stored.sort(), [...used].sort());
  for (const url of Object.values(readContent("live")))
    assert.equal(new URL(url).protocol, "https:");
});

test("both draw.io exports match the node hotspots and connector traces", () => {
  const cases = readContent("cases");
  cases["cloud-native-self-healing-audit"] = readContent("audit");
  const layouts = readContent("diagram-layouts");
  assert.deepEqual(Object.keys(layouts).sort(), Object.keys(cases).sort());
  for (const [id, { nodes, arrows }] of Object.entries(cases)) {
    const diagram = new URL(`../public/diagrams/${id}.drawio`, import.meta.url);
    assert.equal(
      readFileSync(diagram, "utf8").match(/<diagram\b/g)?.length,
      2,
      id,
    );
    for (const mode of ["desktop", "mobile"]) {
      const { width, height, rects, paths } = layouts[id][mode];
      const name = id + (mode === "mobile" ? "-mobile.svg" : ".svg");
      const svg = readFileSync(new URL(name, diagram), "utf8");
      assert.ok(svg.includes(`viewBox="0 0 ${width} ${height}"`), name);
      assert.equal(rects.length, nodes.length, name);
      assert.equal(paths.length, arrows.length, name);
      for (const [x, y, w, h] of rects) {
        assert.ok(x >= 0 && y >= 0 && x + w <= width && y + h <= height, name);
      }
    }
  }
});

test("native scroll wrapping preserves the card and fractional offset", () => {
  for (const [w, h] of [
    [320, 568],
    [390, 844],
    [430, 932],
    [812, 375],
  ]) {
    const { cycle, stride } = mobileLayout(w, h, 8);
    for (const factor of [
      -0.05, 0, 0.1, 0.54, 0.55, 0.561, 1.5, 2.43, 2.45, 2.6, 3.001,
    ]) {
      const initial = factor * cycle;
      const next = recenterScroll(initial, cycle);
      assert.ok(next >= cycle * 0.55 && next <= cycle * 2.45);
      near(relativeSlot(next / stride, initial / stride, 8), 0);
    }
  }
});
test("loading bars reach the actual project bounds and the hit contour follows motion", () => {
  const resting = ribbonFrame(1440, 900, 0);
  const loading = { ...resting };
  near(enterFrame(loading, 1440, 900, 0, 0), 0);
  near(loading.width, 46);
  near(loading.height, 4);
  near(loading.x + 23, 720);
  const arrived = { ...resting };
  near(enterFrame(arrived, 1440, 900, 0, 1), 1);
  assert.deepEqual(arrived, resting);
  for (const v of [-1, 0, 1]) {
    const shape = hitContour(resting, 1440, v, 0.4);
    assert.equal(shape.split(",").length, 26);
    assert.ok(!/NaN|Infinity/.test(shape));
  }
  assert.notEqual(
    hitContour(resting, 1440, 0, 0),
    hitContour(resting, 1440, 1, 0),
  );
});

test("negative positions, seam crossings and multiple revolutions preserve identity", () => {
  for (const position of [-1601.8, -8.001, -0.3, 0, 1.25, 7.999, 11, 812.33]) {
    const slots = Array.from({ length: 8 }, (_, i) =>
      relativeSlot(i, position, 8),
    );
    assert.ok(slots.every((x) => x >= -4 && x < 4));
    assert.equal(new Set(slots.map((x) => x.toFixed(6))).size, 8);
    slots.forEach((slot, i) => near(slot, relativeSlot(i, position + 24, 8)));
    assert.ok(Math.abs(slots[wrap(Math.round(position), 8)]) <= 0.5);
  }
});

test("the card shape continuously flattens into the detail sheet in both directions", () => {
  for (const slot of [-1, 0, 1])
    for (const velocity of [-1, 0, 1]) {
      const f = ribbonFrame(1440, 900, slot, velocity, 0.25);
      const surface = projectedSheet(f, 1440, velocity, 0.25);
      const points = (n) =>
        surface
          .contour(n)
          .match(/[\d.]+(?=%)/g)
          .map(Number);
      const start = points(1),
        middle = points(0.5),
        end = points(0);
      assert.equal(start.length, 100);
      assert.ok(surface.width >= f.width && surface.height >= f.height * 0.8);
      assert.ok(end.every((n, i) => i % 2 === 0 || n === 0 || n === 100));
      assert.ok(start.some((v, i) => Math.abs(v - end[i]) > 5));
      assert.ok(
        middle.every((v, i) => Math.abs(v - (start[i] + end[i]) / 2) < 0.002),
      );
    }
});

test("camera coordinates and seam spacing remain stable through the wave", () => {
  for (const [w, h] of [
    [1440, 900],
    [1920, 1080],
    [768, 1024],
    [2560, 700],
    [800, 500],
  ]) {
    const { width, height, gap } = ribbonSize(w, h);
    const centered = ribbonFrame(w, h, 0);
    near(centered.x + width / 2, w / 2);
    near(centered.y + height / 2, h / 2);
    for (let i = -100; i < 100; i++) {
      const a = ribbonFrame(w, h, i / 100, 0.5, 0.2);
      const b = ribbonFrame(w, h, 1 + i / 100, 0.5, 0.2);
      near(b.x - (a.x + a.width), gap);
      assert.ok(Math.abs(a.left) < height * 0.16);
      assert.ok(Math.abs(a.right) < height * 0.16);
      assert.ok(Math.abs(a.angle) < 0.65);
      const leftSample = wave((a.x + width * 0.09) / w, 0.5, 0.2);
      near(a.left, height * leftSample * ((0.174 + 0.072 * 0.5) / 2 + 0.022));
    }
  }
});

test("velocities normalize across frame rates, cap and return to rest", () => {
  near(ribbonSpeed(0.02, 16), ribbonSpeed(0.04, 32));
  near(ribbonSpeed(0.02, 16), -ribbonSpeed(-0.02, 16));
  assert.equal(ribbonSpeed(20, 0), 1);
  assert.equal(ribbonSpeed(-20, 0), -1);
  assert.equal(ribbonSpeed(0, 0), 0);
});

test("every capture is stored locally and names its source", () => {
  const sources = readFileSync(
    new URL("../docs/visual-sources.md", import.meta.url),
    "utf8",
  );
  for (const { src, caption } of Object.values(readContent("screens")).flat()) {
    const row = sources
      .split("\n")
      .find((line) => line.includes("| " + src.split("/").pop() + " "));
    assert.ok(row?.includes(caption), src);
    const bytes = readFileSync(new URL("../public" + src, import.meta.url));
    assert.ok(bytes.length > 1024, src);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", src);
  }
});
