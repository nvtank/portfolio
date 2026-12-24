import { studio, tau, sin, cos, span, sphere } from "./draw.mjs";
import { study } from "./studies.mjs";
import { identity } from "./stage.mjs";

export const titles = {
  vision: ["AI Image Detector", "vision.png"],
  cloud: ["TF3 Self-Heal Platform", "cloud.webp", "stratus.webp"],
  drive: ["DriveIQ Loop", "drive.webp", "track.webp"],
  danang: ["Đà Nẵng AI Travel Assistant", "danang.webp", "river.webp"],
  keys: ["KeyHub Keyboard Store", "keys.png"],
  stage: ["TixFlow Event Ticketing", "stage.webp", "gig.webp"],
  citrus: ["Instacart Decision Intelligence", "citrus.webp", "lemons.webp"],
  peak: ["NixOS Hyprland Workstation", "peak.webp", "ice.webp"],
};
export async function paint(canvas, name, detail, reframed = false) {
  const [title, ...photos] = titles[name];
  const images = await Promise.all(
    photos.map(async (file) => {
      const img = new Image();
      img.src = "/" + file;
      await img.decode();
      return img;
    }),
  );
  const d = studio(canvas);
  return (t) => {
    const a = t * tau;
    d.ctx.save();
    if (detail) study(d, name, title, images, t, a);
    else if (name === "vision") {
      const { photo, rect, line, mono, layer, cross, txt, grad, circle } = d;
      photo(images[0]);
      const phase = (1 - cos(a)) * 0.5;
      const x = 330 + phase * 910;
      const progress = span(phase, 0.53, 0.98);
      const w = phase * 236;
      // The portrait is a still. A moving optical mask reveals a rotating
      // wire sculpture and a separate data plane behind the photograph.
      d.clip(x - w, 0, w + 2, 900, 0, () => {
        rect(0, 0, 1600, 900, "#1c120d");
        sphere(d, 832, 443, 426, a, "#ff572e", 38);
        for (let i = 0; i < 22; i++)
          line(
            [
              [x - w, i * 46],
              [x, i * 46],
            ],
            "#fff3",
          );
      });
      rect(x, 0, 2, 900, "#fff9");
      rect(x, 0, 92, 900, grad(x, 0, x + 92, 0, "#ffbc8433", "#ff522000"));
      for (const X of [103, 1497]) for (const Y of [97, 774]) cross(X, Y, 11);
      mono("VISION    /    01", 800, 96, 19, "white", "center");
      mono(
        "F   " + String(Math.round(phase * 498)).padStart(3, "0"),
        x + 16,
        709,
        17,
      );
      layer(
        () => {
          rect(
            0,
            0,
            1600,
            900,
            grad(0, 0, 0, 900, "#40000038", "#560b0044", "#40000094"),
          );
          txt(
            title,
            814,
            538,
            154,
            "#fff9ea",
            "italic 400",
            -0.052,
            "Georgia",
            "center",
          );
          mono(
            "IMAGE FORENSICS     ( 01 — 03 )",
            800,
            635,
            18,
            "#fff",
            "center",
          );
        },
        reframed ? 0 : progress,
        0,
        (1 - progress) * 52,
      );
      for (let j = 0; j < 3; j++)
        circle(
          1360 + j * 22,
          100,
          5,
          j === Math.min(2, Math.floor(phase * 3)) ? "#fff" : null,
          "white",
          1.5,
        );
      line(
        [
          [100, 132],
          [100, 735],
        ],
        "#fff5",
        1,
      );
      rect(96, 132 + phase * 598, 8, 10, "#fff");
      for (let i = 0; i < 7; i++)
        rect(1454 + i * 6, 128, 2, 13 + 9 * sin(a * 5 + i * 0.9), "#fff");
    } else identity(d, name, images, t, a, reframed);
    d.ctx.restore();
  };
}
