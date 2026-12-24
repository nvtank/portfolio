export const wrap = (value: number, period: number) =>
  ((value % period) + period) % period;
export function relativeSlot(index: number, position: number, count: number) {
  return wrap(index - position + count / 2, count) - count / 2;
}

export function ribbonSize(w: number, h: number) {
  const width = Math.min(w * 0.478, Math.max(w * 0.37, h * 0.79));
  const height = Math.min(h * 0.445, width * 0.64);
  const gap = Math.max(8, Math.min(w * 0.008, 15));
  return { width, height, gap, stride: width + gap };
}

// Match the wave in ribbonRenderer. The projection preserves horizontal
// spacing while the depth of the strip changes continuously across seams.
export function wave(t: number, velocity: number, look: number) {
  return Math.cos((t - 0.345 - look * 0.048) * 8.85 - velocity * 0.38);
}
export function ribbonFrame(
  w: number,
  h: number,
  offset: number,
  speed = 0,
  look = 0,
) {
  const { width, height, stride } = ribbonSize(w, h);
  const x = (w - width) / 2 + stride * offset;
  const bend = 0.174 + Math.abs(speed) * 0.072;
  const sample = (at: number) => wave(at / w, speed, look);
  const lift = (at: number) => height * sample(at) * (bend / 2 + 0.022);
  const base = (h + height) / 2;
  const left = lift(x + width * 0.09),
    right = lift(x + width * 0.96);
  const top = h / 2 - height / 2;
  return {
    x,
    y: top,
    width,
    height,
    visible: x + width > -32 && x < w + 32,
    left,
    right,
    base,
    angle: Math.atan2(lift(x + width * 0.17) - left, width * 0.08),
    centerLift: lift(x + width * 0.5),
  };
}
export function ribbonSpeed(delta: number, elapsedMs: number) {
  return Math.max(-1, Math.min(1, (delta * 180) / Math.max(8, elapsedMs)));
}
export type Frame = ReturnType<typeof ribbonFrame>;

export function apertureRadius(w: number, h: number, compact: boolean) {
  if (compact && w > h) return Math.min(w * 0.49, Math.max(211, h * 0.635));
  return compact
    ? Math.max(w * 0.56, Math.min(218, h * 0.32))
    : Math.min(h * 0.355, Math.max(260, w * 0.213));
}
export function mobileLayout(w: number, h: number, count: number) {
  const width = Math.min(w * 0.898, Math.max(420, h * 1.5));
  const height = width / 1.73;
  const stride = height + 20;
  const cycle = count * stride;
  return { width, height, stride, cycle, wraps: cycle > h + stride * 1.5 };
}

export function recenterScroll(top: number, cycle: number) {
  // Move a whole cycle at a time. The viewport origin is at 1.5 cycles,
  // so rounding relative to physical zero would shift half the collection.
  if (top >= cycle * 0.55 && top <= cycle * 2.45) return top;
  return cycle + wrap(top, cycle);
}
export function enterFrame(
  frame: Frame,
  w: number,
  h: number,
  slot: number,
  progress: number,
) {
  const p = Math.min(1, Math.max(0, progress * 1.14 - (slot + 1) * 0.07));
  const mix = (a: number, b: number) => a + (b - a) * p;
  frame.x = mix(w / 2 + slot * 55 - 23, frame.x);
  frame.y = mix(h / 2 - 2, frame.y);
  frame.width = mix(46, frame.width);
  frame.height = mix(4, frame.height);
  return p;
}

// Sample the same displaced edges as the vertex shader for pointer picking.
// A pseudo-element lets the hit area extend beyond the flat button box.
export function hitContour(f: Frame, w: number, speed: number, look: number) {
  const upper = [],
    lower = [];
  const amplitude = 0.087 + 0.036 * Math.abs(speed);
  const skew = speed * 19 - 6;
  for (let i = 0; i <= 12; i++) {
    const x = (f.width * i) / 12;
    const y = wave((f.x + x) / w, speed, look);
    upper.push(
      Math.round(24 + x + skew) +
        "px " +
        ((16 - (amplitude - 0.022) * y * 100) / 1.32).toFixed(2) +
        "%",
    );
    lower.push(
      Math.round(24 + x - skew) +
        "px " +
        ((116 + (amplitude + 0.022) * y * 100) / 1.32).toFixed(2) +
        "%",
    );
  }
  return "polygon(" + upper.concat(lower.reverse()).join(",") + ")";
}

// Express the curved panel in coordinates relative to its projected bounds.
// Both polygons have the same winding and sample count, so GSAP can
// interpolate the curve into the exact rectangle of the destination sheet.
export function projectedSheet(
  f: Frame,
  w: number,
  speed: number,
  look: number,
) {
  const strength = 0.087 + 0.036 * Math.abs(speed);
  const tilt = speed * 19 - 6;
  const upper: number[][] = [],
    lower: number[][] = [];
  for (let i = 0; i <= 24; i++) {
    const x = (f.width * i) / 24;
    const y = f.height * wave((f.x + x) / w, speed, look);
    upper.push([x + tilt, y * (0.022 - strength)]);
    lower.push([x - tilt, f.height + y * (0.022 + strength)]);
  }
  const points = upper.concat(lower.reverse());
  const top = Math.min(...upper.map((p) => p[1]));
  const height = Math.max(...lower.map((p) => p[1])) - top;
  const width = f.width + 2 * Math.abs(tilt);
  const contour = (bend: number) =>
    "polygon(" +
    points
      .map(([x, y], i) => {
        const left =
          ((1 - bend) * Math.min(i, 49 - i)) / 24 +
          (bend * (x + Math.abs(tilt))) / width;
        const down = (1 - bend) * Number(i >= 25) + (bend * (y - top)) / height;
        return (left * 100).toFixed(3) + "% " + (down * 100).toFixed(3) + "%";
      })
      .join(",") +
    ")";
  return { left: f.x - Math.abs(tilt), top: f.y + top, width, height, contour };
}
