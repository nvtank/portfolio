export const tau = Math.PI * 2;
export const { sin, cos, abs, pow, sqrt, PI, min, max } = Math;
export const frac = (t) => t - Math.floor(t);
export const clamp = (x) => min(1, max(0, x));
export const smooth = (x) => {
  const y = clamp(x);
  return y * y * (3 - 2 * y);
};
export const span = (t, a, b) => smooth((t - a) / (b - a));
export const mix = (x, y, t) => x + (y - x) * t;
export const seed = (i) => frac(sin(i * 543.112 + 88) * 342.42);
export function studio(canvas) {
  const ctx = canvas.getContext("2d", { alpha: false });
  const ratio = canvas.width / 1600;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const rect = (x, y, w, h, col, r = 0) => {
    ctx.fillStyle = col;
    if (!r) {
      ctx.fillRect(x, y, w, h);
      return;
    }
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  };
  const circle = (
    x,
    y,
    r,
    f,
    b = null,
    size = 1,
    arc = tau,
    start = -PI / 2,
  ) => {
    ctx.beginPath();
    ctx.arc(x, y, max(0.01, r), start, arc + start);
    if (f) {
      ctx.fillStyle = f;
      ctx.fill();
    }
    if (b) {
      ctx.strokeStyle = b;
      ctx.lineWidth = size;
      ctx.stroke();
    }
  };
  const line = (points, stroke, size = 1, fill = null) => {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = size;
      ctx.stroke();
    }
  };
  const txt = (
    str,
    x,
    y,
    sz,
    color = "#fff",
    weight = 500,
    tracking = -0.055,
    font = "Arial",
    align = "left",
  ) => {
    ctx.font = weight + " " + sz + "px " + font;
    ctx.letterSpacing = tracking * sz + "px";
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(str, x, y);
  };
  const mono = (str, x, y, size = 20, col = "#fff", align = "left") =>
    txt(str, x, y, size, col, 500, 0.04, "monospace", align);
  const layer = (fn, alpha = 1, x = 0, y = 0, rot = 0) => {
    ctx.save();
    ctx.globalAlpha *= clamp(alpha);
    ctx.translate(x, y);
    ctx.rotate(rot);
    fn();
    ctx.restore();
  };
  const photo = (img, x = 0, y = 0, w = 1600, h = 900) => {
    const q = max(w / img.width, h / img.height);
    const dw = w / q,
      dh = h / q;
    ctx.drawImage(
      img,
      (img.width - dw) * 0.5,
      (img.height - dh) * 0.5,
      dw,
      dh,
      x,
      y,
      w,
      h,
    );
  };
  const grad = (x1, y1, x2, y2, ...colors) => {
    const gr = ctx.createLinearGradient(x1, y1, x2, y2);
    colors.forEach((c, i) => gr.addColorStop(i / (colors.length - 1), c));
    return gr;
  };
  const glow = (x, y, r, color) => {
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    rect(x - r, y - r, 2 * r, 2 * r, g);
  };
  const cross = (x, y, r, color = "#fff") => {
    rect(x - r, y - 1, r * 2, 2, color);
    rect(x - 1, y - r, 2, r * 2, color);
  };
  const clip = (x, y, w, h, r, fn) => {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.clip();
    fn();
    ctx.restore();
  };
  return {
    ctx,
    rect,
    circle,
    line,
    txt,
    mono,
    layer,
    photo,
    grad,
    glow,
    cross,
    clip,
  };
}

// Rigid Y/X rotations followed by a pinhole projection. Points closer to
// the viewer grow and are drawn last when surfaces overlap.
export function camera(cx, cy, yaw, pitch, focal = 1600) {
  const c = cos(yaw),
    s = sin(yaw),
    a = cos(pitch),
    b = sin(pitch);
  return (x, y, z) => {
    const X = c * x + s * z,
      Z = c * z - s * x;
    const Y = y * a - Z * b,
      depth = y * b + Z * a;
    const k = focal / (focal - depth);
    return [cx + k * X, cy + k * Y, k];
  };
}
export function sphere(d, cx, cy, r, turn, col, count = 22) {
  const project = camera(cx, cy, turn, 0.34 + 0.14 * sin(turn), 1600);
  for (let j = 0; j < count; j++) {
    const ring = (j / count) * PI;
    const arc = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * tau;
      arc.push(
        project(
          r * cos(a) * cos(ring),
          r * sin(a),
          r * cos(a) * sin(ring),
        ).slice(0, 2),
      );
    }
    d.line(arc, col, 1.2);
  }
}
