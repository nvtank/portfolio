import { smooth, span, sin, cos, tau, PI, seed } from "./draw.mjs";
import { keyboard } from "./stage.mjs";
export function study(d, name, title, images, t, a) {
  const { mono, txt, rect, circle, line, photo, clip, layer } = d;
  const dark = "#111113",
    cream = "#f6f5ef",
    red = "#ff461e";
  rect(0, 0, 1600, 900, cream);
  if (name === "vision") {
    const k = smooth((1 - cos(a)) * 0.5);
    const X = 84 + 810 * k;
    txt(title, 79, 105, 46, dark, 600);
    mono(
      "IMAGE CLASSIFICATION     /     LOCAL INFERENCE",
      1518,
      98,
      16,
      dark,
      "right",
    );
    line(
      [
        [80, 139],
        [1520, 139],
      ],
      "#c2c2bd",
      2,
    );
    clip(80, 185, 824, 594, 12, () => {
      photo(images[0], 80, 185, 824, 594);
      clip(80, 185, X - 79, 594, 0, () => {
        rect(80, 185, 824, 594, "#100f50b0");
        d.ctx.globalCompositeOperation = "screen";
        for (const [u, v, r] of [
          [410, 330, 101],
          [670, 414, 112],
          [550, 373, 76],
          [590, 530, 128],
        ]) {
          d.glow(u, v, r * 1.6, "#ee1900");
          d.glow(u, v, r * 0.78, "#ffea00");
        }
      });
      rect(X, 185, 2, 594, cream);
      circle(X, 480, 24, "white");
      txt("↔", X, 488, 26, dark, 500, 0, "Arial", "center");
    });
    mono("EXPLAINABILITY", 986, 233, 18, dark);
    txt("Grad-CAM", 980, 348, 103, dark, 500, -0.076);
    mono("MODEL COMPARISON", 986, 473, 16, "#72726e");
    for (const [i, s] of ["EfficientNetV2", "ConvNeXt", "ResNet50"].entries()) {
      const y = 524 + 68 * i;
      line(
        [
          [986, y + 22],
          [1516, y + 22],
        ],
        "#c6c6bf",
      );
      const hot = (k < 0.36 ? 0 : k < 0.69 ? 1 : 2) === i;
      circle(1000, y - 7, 10, hot ? red : null, "#aaa");
      txt(s, 1034, y, 28, hot ? dark : "#73736e");
      if (hot) mono("ACTIVE", 1510, y, 16, red, "right");
    }
    rect(986, 712, 536, 67, dark, 34);
    txt(
      "Review evidence     ↗",
      1254,
      755,
      25,
      cream,
      500,
      -0.04,
      "Arial",
      "center",
    );
    mono("ORIGINAL", 80, 829, 17, dark);
    mono("ACTIVATION MAP", 904, 829, 17, dark, "right");
    return;
  }
  const u = smooth(0.5 - 0.5 * cos(a));
  const ink = "#141517";
  const lime = "#cbfe49";
  const blue = "#2b54fc";
  const row = (y, color) =>
    line(
      [
        [76, y],
        [1524, y],
      ],
      color,
      1.5,
    );
  if (name === "cloud") {
    rect(0, 0, 1600, 900, "#101315");
    txt(title, 76, 99, 43, "white", "italic 500", -0.063, "Georgia");
    mono(
      "AWS   /   EKS        •        MONITORING",
      1524,
      94,
      17,
      lime,
      "right",
    );
    row(140, "#ffffff43");
    const stage = Math.min(3, Math.floor(4 * u));
    const cool = stage === 3;
    txt(
      ["Alert fired", "Investigating", "Recovering", "Verified"][stage],
      70,
      286,
      119,
      "white",
      500,
      -0.076,
    );
    for (let i = 0; i < 4; i++) {
      const y = 444 + i * 102;
      const col = i <= stage ? lime : "#778080";
      if (i < 3)
        line(
          [
            [102, y],
            [102, y + 102],
          ],
          i < stage ? lime : "#424844",
          2,
        );
      circle(102, y, 14, ink, col, 2);
      if (i <= stage) circle(102, y, 7, col);
      txt(
        ["Prometheus", "Incident review", "GitOps remediation", "Health check"][
          i
        ],
        155,
        y + 11,
        34,
        col,
      );
    }
    rect(630, 368, 886, 420, "#22272b", 22);
    mono("POD HEALTH   /   SAMPLE", 678, 426, 18);
    circle(1438, 418, 12, cool ? lime : "#ff6246");
    for (let i = 0; i < 5; i++)
      line(
        [
          [680, 496 + i * 58],
          [1460, 496 + i * 58],
        ],
        "#404549",
        1,
      );
    const graph = Array.from({ length: 147 }, (_, j) => {
      const p = j / 146;
      const danger = span(p, 0.18, 0.32) * (1 - span(p, 0.58, 0.73));
      return [
        680 + p * 776,
        526 + danger * 152 + 5 * cos(j * 0.43 + a * 2) + seed(j) * 9,
      ];
    });
    const active = graph.slice(0, 3 + Math.floor(u * 144));
    line(graph, "#58626a", 4);
    line(active, lime, 5);
    circle(...active.at(-1), 11, lime);
    circle(...active.at(-1), 22, null, lime, 2);
  } else if (name === "drive") {
    const hot = "#f4ff40";
    rect(0, 0, 1600, 900, "#0e0f10");
    txt(title, 64, 113, 61, "#fff", "italic 800", -0.067);
    mono("SIMULATED SESSION    01   /   08", 1525, 104, 18, hot, "right");
    clip(66, 170, 580, 584, 16, () => {
      photo(images[1], 66, 170, 580, 584);
      rect(66, 170, 580, 584, d.grad(0, 370, 0, 754, "#1110", "#000c"));
    });
    txt(
      String(Math.round(82 + 38 * sin(2 * a) + 15 * sin(a))),
      107,
      689,
      155,
      hot,
      "italic 700",
      -0.088,
    );
    mono("KM/H", 412, 679, 22);
    const points = Array.from({ length: 201 }, (_, i) => {
      const p = (i / 200) * tau,
        r = 295 + 80 * cos(p * 3) - 31 * sin(p * 5);
      return [1105 + cos(p) * r, 453 + sin(p) * r * 0.58 + 61 * sin(p * 2)];
    });
    for (let i = 0; i < 13; i++)
      line(
        [
          [693 + i * 68, 181],
          [693 + i * 68, 730],
        ],
        "#fff1",
        1.5,
      );
    for (let i = 0; i < 9; i++)
      line(
        [
          [690, 181 + i * 68],
          [1510, 181 + i * 68],
        ],
        "#fff1",
        1.5,
      );
    line(points, "#333639", 19);
    line(points, "#71777c", 3);
    line(points.slice(0, 2 + Math.floor(199 * t)), hot, 6);
    for (const i of [22, 78, 161]) circle(...points[i], 9, red);
    const car = points[Math.floor(t * 200)];
    circle(...car, 28, null, hot, 2);
    circle(...car, 13, hot);
    mono("TRIP REPLAY", 697, 202, 18);
    mono("●   RISK EVENT", 1510, 730, 17, "#ff8769", "right");
    for (let i = 0; i < 184; i++) {
      const h = 5 + seed(i) * 40;
      rect(70 + i * 8, 829 - h * 0.5, 5, h, i < 184 * t ? hot : "#42484a");
    }
    rect(70 + t * 1472, 786, 3, 84, "#fff");
  } else if (name === "danang") {
    const teal = "#004932";
    rect(0, 0, 1600, 900, "#f0eee4");
    txt(title, 76, 109, 53, teal, 650, -0.064);
    mono("EXPLORE      /      PLAN A RIDE", 1510, 99, 18, teal, "right");
    row(150, "#b8cdbb");
    clip(80, 198, 618, 601, 17, () => {
      photo(images[1], 80, 198, 618, 601);
      layer(() => photo(images[0], 80, 198, 618, 601), u);
      rect(80, 198, 618, 601, d.grad(0, 460, 0, 800, "#0000", "#000a"));
      txt(
        u > 0.48 ? "Dragon Bridge" : "Hàn River",
        119,
        679,
        72,
        "#fff",
        500,
        -0.072,
      );
      mono("16°03′N   108°12′E", 123, 740, 17, "#fff");
    });
    clip(724, 198, 796, 601, 17, () => {
      rect(724, 198, 796, 601, "#d9e2ce");
      layer(
        () => {
          for (let j = -9; j <= 9; j++) {
            line(
              [
                [-600, j * 72],
                [600, j * 72],
              ],
              cream,
              9,
            );
            line(
              [
                [j * 56, -600],
                [j * 56, 600],
              ],
              cream,
              6,
            );
          }
          const river = Array.from({ length: 81 }, (_, j) => [
            20 + sin(j * 0.093) * 60,
            j * 14 - 560,
          ]);
          line(river, "#8dbbc8", 134);
          for (let y = -300; y < 400; y += 218)
            line(
              [
                [-160, y],
                [190, y],
              ],
              "#fff",
              14,
            );
          const path = [
            [-248, 208],
            [-248, 136],
            [-186, 136],
            [-186, -82],
            [211, -82],
            [211, -208],
          ];
          line(path, "#fff", 18);
          const k = u * 4.999,
            idx = Math.floor(k);
          const point = path[idx].map(
            (v, i) => v + (k - idx) * (path[idx + 1][i] - v),
          );
          line([...path.slice(0, idx + 1), point], teal, 10);
          circle(-248, 208, 12, "white", teal, 6);
          circle(211, -208, 20, red, "white", 6);
          circle(...point, 15, teal, "#fff", 6);
          circle(...point, 28 + 8 * sin(a * 5), null, teal, 2);
        },
        1,
        1111,
        505,
        -0.26,
      );
    });
    rect(1240, 706, 245, 62, teal, 31);
    txt(
      "Book a ride   ↗",
      1360,
      746,
      25,
      "#fff",
      560,
      -0.03,
      "Arial",
      "center",
    );
  } else if (name === "keys") {
    rect(0, 0, 1600, 900, "#eae9e6");
    txt(title, 73, 105, 54, ink, 700, -0.065);
    mono(
      "KEYBOARDS       /       SWITCHES       /       KEYCAPS",
      770,
      95,
      17,
      ink,
      "center",
    );
    mono("BAG  (0" + (u > 0.67 ? "1" : "0") + ")", 1520, 95, 17, ink, "right");
    row(144, "#c4c3bf");
    keyboard(d, a, true);
    txt("Series 01", 1009, 312, 107, ink, 500, -0.078);
    mono("COMPACT   /   65%", 1019, 383, 19, ink);
    txt("Switch", 1019, 533, 30, ink);
    for (const [j, c] of [red, "#b6a282", ink].entries()) {
      circle(1060 + j * 83, 595, 28, c);
      if (j === Math.round(u * 2)) circle(1060 + j * 83, 595, 36, null, ink, 2);
    }
    txt(
      ["Linear", "Tactile", "Clicky"][Math.round(u * 2)],
      1498,
      601,
      24,
      ink,
      500,
      -0.02,
      "Arial",
      "right",
    );
    rect(1011, 706, 493, 82, u > 0.67 ? red : ink, 41);
    txt(
      u > 0.67 ? "Added to bag  ✓" : "Add to bag   +",
      1258,
      759,
      28,
      cream,
      500,
      -0.036,
      "Arial",
      "center",
    );
    mono("01  /  PRODUCT VIEW", 86, 815, 17, ink);
  } else if (name === "stage") {
    rect(0, 0, 1600, 900, "#131113");
    txt(title, 70, 120, 54, "white", "italic 900", -0.067);
    mono(
      "CHOOSE A SEAT    →    CHECKOUT    →    TICKET",
      1520,
      108,
      18,
      lime,
      "right",
    );
    row(159, "#fff4");
    rect(92, 240, 810, 55, "#313135", 9);
    mono("S T A G E", 498, 275, 19, "#fff", "center");
    for (let r = 0; r < 8; r++)
      for (let c = 0; c < 16; c++) {
        const selected = r === 4 && (c === 9 || c === 10);
        const x = 116 + 47 * c + (c > 7 ? 58 : 0),
          y = 354 + 53 * r + 32 * cos((c - 7.5) * 0.24);
        const hot = u > 0.26 && selected;
        rect(
          x - 15,
          y - 15,
          31,
          31,
          hot
            ? lime
            : selected || seed(r * 16 + c) > 0.33
              ? "#9184e6"
              : "#343238",
          10,
        );
        if (hot) circle(x, y, 23, null, lime, 2);
      }
    const paid = span(u, 0.45, 0.73);
    rect(994, 227, 520, 560, "#c6aeff", 16);
    clip(994, 227, 520, 240, 14, () => photo(images[1], 994, 227, 520, 240));
    txt(u > 0.68 ? "Admit two" : "Live show", 1032, 550, 64, dark, 600, -0.066);
    mono("ROW E    /    10 + 11", 1035, 610, 17, ink);
    for (let i = 0; i < 110; i++)
      rect(1036 + i * 3.94, 665, seed(i) * 2.7, 80 * paid, ink);
    if (paid < 0.05)
      mono(u > 0.26 ? "SEATS ON HOLD" : "SELECT TWO SEATS", 1035, 707, 20, ink);
  } else if (name === "citrus") {
    const green = "#193519";
    rect(0, 0, 1600, 900, "#fff6d9");
    txt("Basket study", 69, 124, 94, green, 600, -0.068);
    mono("INSTACART DECISION INTELLIGENCE", 1513, 108, 20, green, "right");
    row(170, "#7a875f");
    txt("36M+", 61, 400, 237, "#fe531c", 600, -0.099);
    mono("ORDER LINES PROCESSED", 83, 460, 20, ink);
    clip(80, 535, 602, 231, 120, () => photo(images[1], 80, 535, 602, 231));
    const values = [0.57, 0.83, 0.38, 0.71, 0.49, 0.8, 0.64];
    for (const [i, v] of values.entries()) {
      const x = 766 + i * 110;
      const h = (0.7 + 0.29 * sin(a * 2 - i * 0.76)) * v * 580;
      rect(x, 233, 89, 498, "#e8dfbc", 45);
      rect(x, 731 - h, 89, h, i === Math.round(u * 6) ? "#ff4818" : green, 45);
      mono("0" + (i + 1), x + 44, 782, 16, green, "center");
    }
    mono("PATTERN MINING    /    SAMPLE DISTRIBUTION", 762, 839, 16, green);
  } else if (name === "peak") {
    const steel = "#b4ccf9";
    rect(0, 0, 1600, 900, "#111316");
    txt(title, 82, 136, 57, "white", 600, -0.061);
    mono("ENVIRONMENT    /    HOME MANAGER", 1500, 113, 19, steel, "right");
    row(182, "#ffffff44");
    clip(981, 226, 530, 579, 8, () => photo(images[1], 981, 226, 530, 579));
    const steps = [
      "Read configuration",
      "Resolve packages",
      "Build environment",
      "Activate profile",
      "Ready",
    ];
    steps.forEach((text, i) => {
      const f = span(u, i * 0.155, i * 0.155 + 0.26),
        y = 280 + i * 108;
      circle(106, y, 14, f === 1 ? steel : null, steel, 3);
      if (f > 0 && f < 1) circle(106, y, 22, null, steel, 4, tau * f, -PI / 2);
      txt(text, 154, y + 13, 42, f ? "white" : "#636872");
      rect(660, y - 3, 220, 7, "#34363a");
      rect(660, y - 3, 220 * f, 7, blue);
    });
    mono("REPRODUCIBLE BUILDS", 88, 812, 18, steel);
  }
}
