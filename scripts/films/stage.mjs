import {
  tau,
  cos,
  sin,
  sphere,
  frac,
  span,
  seed,
  PI,
  camera,
} from "./draw.mjs";

function keyboard(d, a, compact = false) {
  const { line, txt, layer } = d;
  const yaw = 0.28 * sin(a) - 0.11;
  const tilt = -0.6 + 0.14 * cos(a);
  const project = camera(0, 0, yaw, tilt, 1960);
  const edge = (x, y, w, h, z) =>
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ].map(([i, j]) => project(i, j, z).slice(0, 2));
  const rows = [
    "ESC 1 2 3 4 5 6 7 8 9 0 - + ←",
    "TAB Q W E R T Y U I O P [ ] \\",
    "CAPS A S D F G H J K L : ' ENTER",
    "SHIFT Z X C V B N M , . / ↑ SHIFT",
    "CTRL ALT CMD SPACE FN ALT ← ↓ →",
  ];
  const pitch = 73;
  layer(
    () => {
      d.ctx.scale(compact ? 0.76 : 1, compact ? 0.76 : 1);
      d.ctx.shadowBlur = 54;
      d.ctx.shadowColor = "#32260755";
      d.ctx.shadowOffsetY = 32;
      line(edge(-546, -203, 1092, 406, -26), null, 0, "#827c71");
      d.ctx.shadowColor = "transparent";
      line(edge(-546, -203, 1092, 406, 0), "#aaa49c", 3, "#d1cdc6");
      line(edge(-520, -184, 1040, 366, 2), null, 0, "#524f4e");
      const all = [];
      rows.forEach((row, j) => {
        const keys = row.split(" ");
        const units = keys.map((s) =>
          s === "SPACE" ? 5.5 : s.length > 3 ? 1.8 : s === "TAB" ? 1.35 : 1,
        );
        const full = units.reduce((n, x) => n + x);
        let x = -517;
        for (const [i, key] of keys.entries()) {
          const y = (j - 2.5) * pitch + 1;
          const w = (units[i] * 1034) / full;
          const lift =
            12 + Math.pow((1 + cos(i * 0.53 + j * 0.83 - a * 2)) * 0.5, 9) * 60;
          const cream = (i + j) % 7 !== 0;
          const col = key === "ESC" ? "#fa4516" : cream ? "#fcfbf6" : "#645f5a";
          all.push({ x, y, w, lift, col, key, depth: project(x, y, lift)[2] });
          x += w;
        }
      });
      all.sort((a, b) => a.depth - b.depth);
      for (const { x, y, w, lift, col, key } of all) {
        const base = edge(x + 2, y + 2, w - 5, pitch - 5, lift - 18);
        const top = edge(x + 5, y + 5, w - 11, pitch - 11, lift);
        for (let j = 0; j < 4; j++) {
          const n = (j + 1) % 4;
          line(
            [base[j], base[n], top[n], top[j]],
            null,
            0,
            ["#fcfbf6", "#a6a19b", "#908b83", "#c6c1b9"][j],
          );
        }
        line(top, col, 2, col);
        const [cx, cy, k] = project(x + w / 2, y + pitch / 2, lift + 0.1);
        if (key !== "SPACE")
          txt(
            key,
            cx,
            cy + 6,
            (key.length > 1 ? 12 : 19) * k,
            col === "#fcfbf6" ? "#37312f" : "#fff",
            600,
            -0.025,
            "Arial",
            "center",
          );
      }
    },
    1,
    compact ? 555 : 800,
    compact ? 446 : 465,
    -0.18 + 0.065 * sin(a),
  );
}
export { keyboard };

function ticket(d, x, y, angle, i, a) {
  const { rect, txt, mono, circle, layer, line } = d;
  layer(
    () => {
      const fg = i === 1 ? "#171511" : "#faf7ee";
      d.ctx.shadowBlur = 24;
      d.ctx.shadowColor = "#07050188";
      d.ctx.shadowOffsetY = 18;
      rect(-327, -158, 654, 316, ["#ff5333", "#eaff51", "#1628bc"][i], 16);
      d.ctx.shadowColor = "transparent";
      for (const s of [-1, 1]) circle(147, s * 158, 17, "#141110");
      d.ctx.setLineDash([5, 8]);
      line(
        [
          [147, -133],
          [147, 133],
        ],
        fg,
        2,
      );
      d.ctx.setLineDash([]);
      txt("TixFlow", -298, -10, 112, fg, "italic 900", -0.085);
      mono("LIVE — 0" + (i + 1), -288, -100, 16, fg);
      mono("GATE  03     ROW  " + (17 + i), -285, 115, 19, fg);
      for (let j = 0; j < 55; j++)
        rect(182, -120 + j * 4.1, 110, 1.1 + seed(i * 13 + j) * 2.6, fg);
      mono("000" + (3813 + i), 237, 133, 15, fg, "center");
    },
    1,
    x,
    y + 16 * sin(a + i),
    angle,
  );
}
export function identity(d, name, images, t, a, reframed = false) {
  const {
    photo,
    txt,
    mono,
    layer,
    rect,
    line,
    circle,
    glow,
    clip,
    grad,
    cross,
  } = d;
  photo(images[0]);
  const pulse = (1 - cos(a)) * 0.5;
  const stage = span(pulse, 0.18, 0.79);
  if (name === "cloud") {
    layer(() => photo(images[1]), 0.65 * pulse);
    layer(() => sphere(d, 800, 449, 301, a * 0.5, "#fcf9e587", 34), 0.8);
    txt(
      "Self-Heal Platform",
      791,
      519 + 17 * sin(a),
      152,
      "white",
      "italic 400",
      -0.052,
      "Georgia",
      "center",
    );
    mono(
      "TF3     /     KUBERNETES ON AWS EKS",
      800,
      135,
      28,
      "white",
      "center",
    );
    for (let j = 0; j < 3; j++) {
      const p = a + (j * tau) / 3;
      d.circle(
        800 + 470 * cos(p),
        454 + 178 * sin(p) - 89 * cos(p),
        11 + 5 * sin(p),
        "#fff",
      );
    }
    for (let j = 0; j < 4; j++) {
      const y = 678 + sin(a + j * 0.4) * 22 + j * 12;
      line(
        Array.from({ length: 101 }, (_, i) => [
          i * 16,
          y + sin(a + i * 0.084) * 28 + sin(i * 0.16 - a) * 16,
        ]),
        "#fff8",
        1.2,
      );
    }
  } else if (name === "drive") {
    const yellow = "#d7ff24";
    layer(() => photo(images[1]), span(pulse, 0.5, 0.74));
    rect(0, 0, 1600, 900, grad(0, 0, 0, 470, "#0108156e", "#01081500"));
    for (let j = 0; j < 26; j++) {
      const p = frac(t * 4 + seed(j));
      const x = 1830 - 2180 * p,
        y = seed(j * 3) * 900 + 80 * p;
      rect(
        x,
        y,
        200,
        2 + (j % 3),
        grad(x, 0, x + 200, 0, j % 5 ? "#fff9" : yellow, "#fff0"),
      );
    }
    const angle = span(pulse, 0.29, 0.97);
    layer(
      () => {
        txt(
          "DRIVE",
          795,
          261,
          206,
          "#fff",
          "italic 900",
          -0.082,
          "Arial",
          "right",
        );
        txt("IQ", 802, 261, 206, yellow, "italic 900", -0.08);
      },
      1,
      8 + angle * 288,
      8 * sin(a),
    );
    mono("DRIVEIQ LOOP    /    TRIP REPLAY", 95, 100, 20);
    mono(
      "SPEED   /   " +
        Math.round(108 + 43 * sin(a) + 13 * sin(3 * a)) +
        " KM/H",
      1493,
      100,
      18,
      yellow,
      "right",
    );
    layer(
      () => {
        circle(0, 0, 121, null, "#fff7", 8, PI * 1.45, PI * 0.78);
        circle(
          0,
          0,
          121,
          null,
          yellow,
          8,
          PI * (0.75 + 0.64 * pulse),
          PI * 0.78,
        );
        txt(
          String(Math.round(108 + 43 * sin(a) + 13 * sin(3 * a))),
          0,
          29,
          96,
          "#fff",
          "italic 700",
          -0.08,
          "Arial",
          "center",
        );
        mono("KM/H", 0, 70, 16, yellow, "center");
      },
      0.88,
      1297,
      606,
    );
  } else if (name === "danang") {
    clip(0, 0, 1600, 900 * stage, 0, () => photo(images[1]));
    rect(0, 0, 1600, 900, "#03082535");
    const cream = "#fff6e3";
    for (let j = 0; j < 4; j++) {
      const ph = a + (j * tau) / 4;
      layer(
        () => {
          d.ctx.scale(1, 0.31);
          circle(0, 0, 527 + 11 * sin(ph), null, cream, 2, 2.6, ph);
          d.ctx.scale(1, 1 / 0.31);
          circle(
            (527 + 11 * sin(ph)) * cos(ph),
            0.31 * (527 + 11 * sin(ph)) * sin(ph),
            7,
            cream,
          );
        },
        0.76,
        800,
        442,
        -0.13,
      );
    }
    txt("Đà Nẵng", 800, 470, 214, cream, 580, -0.083, "Arial", "center");
    txt(
      "AI Travel Assistant",
      800,
      577,
      85,
      cream,
      550,
      -0.058,
      "Arial",
      "center",
    );
    mono("VIỆT NAM    /    16°03′N   108°12′E", 800, 735, 22, cream, "center");
    for (let i = 0; i < 16; i++) {
      const x = frac(0.5 + seed(i) * 0.9 + t) * 1600;
      glow(x, 900 * stage, 68, "#ffe8bf80");
    }
  } else if (name === "keys") {
    const g = grad(0, 0, 1600, 900, "#ddd8cc", "#fffdf8", "#e0dcd8");
    clip(0, 0, 1600, 900 * span(pulse, 0.07, 0.48), 0, () => {
      rect(0, 0, 1600, 900, g);
      keyboard(d, a);
    });
    txt("KeyHub", 800, 128, 98, "#151515", 700, -0.082, "Arial", "center");
    mono("MECHANICAL KEYBOARD STORE", 800, 788, 26, "#151515", "center");
    cross(134, 112, 14, "#ff4100");
    cross(1466, 112, 14, "#ff4100");
  } else if (name === "stage") {
    layer(() => photo(images[1]), 0.77 * stage);
    rect(0, 0, 1600, 900, "#1006224d");
    mono("TICKETS     /     LIVE EVENTS", 800, 109, 18, "#fff", "center");
    const k = span(pulse, 0.26, 0.68);
    layer(
      () =>
        txt(
          "TixFlow",
          785,
          521,
          reframed ? 212 : 298,
          "#fefcec",
          "italic 900",
          -0.081,
          "Arial",
          "center",
        ),
      1 - k,
      0,
      -206 * k,
    );
    layer(
      () => {
        for (const i of [0, 2, 1])
          ticket(
            d,
            800 + (i - 1) * (336 + sin(a) * 71),
            430 + (i === 1 ? 0 : 80),
            (i - 1) * 0.37 + 0.12 * cos(a + i),
            i,
            a,
          );
      },
      k,
      0,
      (1 - k) * 510,
    );
  } else if (name === "citrus") {
    const cream = "#feffe6";
    layer(() => photo(images[1]), stage);
    rect(0, 0, 1600, 900, "#430d061e");
    layer(
      () => {
        for (let j = 0; j < 126; j++) {
          const b = (j * tau) / 126 + a * 0.5;
          const r = 314 + sin(6 * b - a * 3) * 27;
          const l = r + 10 + 38 * seed(j % 63);
          line(
            [
              [cos(b) * r, sin(b) * r],
              [cos(b) * l, sin(b) * l],
            ],
            cream,
            4,
          );
        }
      },
      1,
      800,
      436,
    );
    if (reframed) return;
    txt("Instacart", 800, 506, 228, cream, 700, -0.076, "Arial", "center");
    mono(
      "DECISION INTELLIGENCE   /   36M+ ORDER LINES",
      800,
      607,
      25,
      cream,
      "center",
    );
    for (const x of [104, 1496])
      for (const y of [110, 755]) cross(x, y, 14, cream);
  } else if (name === "peak") {
    const black = "#161719";
    for (let i = 0; i < 9; i++) {
      const k = span(pulse, 0.12 + i * 0.046, 0.52 + i * 0.043);
      clip((i - 1) * 230, 0, 230, 900 * k, 0, () => photo(images[1]));
    }
    if (!reframed)
      txt("NixOS", 800, 288, 306, black, 700, -0.087, "Arial", "center");
    const project = camera(
      reframed ? 1130 : 800,
      reframed ? 450 : 499,
      a,
      -0.52 + 0.29 * sin(2 * a),
      1200,
    );
    const facets = [];
    for (let j = 0; j < 6; j++) {
      const p = (j * PI) / 3;
      const point = (x, y, z) =>
        project(x * cos(p) - y * sin(p), x * sin(p) + y * cos(p), z);
      const sp = 156 + 50 * sin(a * 2);
      const shape = [
        [sp, -39],
        [sp + 108, -39],
        [sp + 119, 0],
        [sp + 89, 39],
        [sp, 39],
        [sp - 36, 0],
      ];
      const low = shape.map(([x, y]) => point(x, y, -38));
      const high = shape.map(([x, y]) => point(x, y, 38));
      for (let i = 0; i < 6; i++) {
        const n = (i + 1) % 6;
        facets.push([low[i], low[n], high[n], high[i]]);
      }
      facets.push(low, high);
    }
    const z = (points) => points.reduce((s, p) => s + p[2], 0) / points.length;
    facets.sort((l, r) => z(l) - z(r));
    for (const f of facets) {
      const [x, y] = f[0],
        [x2, y2] = f[2];
      const col = grad(
        x,
        y,
        x2,
        y2,
        "#212638",
        "#d6e8ff",
        "#666e85",
        "#effaff",
        "#1c232e",
      );
      line(
        f.map((p) => p.slice(0, 2)),
        "#ffffff80",
        1.5,
        col,
      );
    }
    if (!reframed)
      mono("HYPRLAND WORKSTATION", 800, 764, 30, "white", "center");
  }
}
