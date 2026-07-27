"use client";

/**
 * Builds the two faces of the lanyard badge as data URLs.
 *
 * The card model ships with a baked texture atlas, and the Lanyard component composites
 * whatever images it is given into the front/back halves of that atlas. Rather than
 * shipping two more PNGs, both faces are painted here on a canvas so the badge always
 * carries the live profile data and the site's own palette and typefaces.
 */

const CARD_W = 720;
const CARD_H = 1080;

type CardFaces = { front: string; back: string };

function readFont(variable: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(variable)
    .trim();
  return value || fallback;
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Word-wrapped centred text; returns the y baseline just past the last line. */
function centeredLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);

  lines.forEach((entry, index) => {
    ctx.fillText(entry, CARD_W / 2, y + index * lineHeight);
  });
  return y + lines.length * lineHeight;
}

function paintBackdrop(ctx: CanvasRenderingContext2D) {
  const base = ctx.createLinearGradient(0, 0, CARD_W * 0.35, CARD_H);
  base.addColorStop(0, "#0f3327");
  base.addColorStop(0.55, "#0a271d");
  base.addColorStop(1, "#061b14");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Warm canopy light from the top-right, so the badge reads as lit by the same sun
  // as the rest of the page.
  const glow = ctx.createRadialGradient(
    CARD_W * 0.78,
    CARD_H * 0.12,
    10,
    CARD_W * 0.78,
    CARD_H * 0.12,
    CARD_W * 1.05,
  );
  glow.addColorStop(0, "rgba(242, 184, 75, 0.42)");
  glow.addColorStop(0.45, "rgba(64, 145, 108, 0.16)");
  glow.addColorStop(1, "rgba(6, 27, 20, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  ctx.strokeStyle = "rgba(242, 184, 75, 0.45)";
  ctx.lineWidth = 3;
  roundedRect(ctx, 26, 26, CARD_W - 52, CARD_H - 52, 34);
  ctx.stroke();
}

function paintPunchHole(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "rgba(6, 27, 20, 0.85)";
  roundedRect(ctx, CARD_W / 2 - 62, 62, 124, 26, 13);
  ctx.fill();
}

async function paintFront(
  ctx: CanvasRenderingContext2D,
  profile: { name: string; role: string; location: string; handle: string },
  portraitSrc: string,
) {
  const display = readFont("--font-display", "Georgia, serif");
  const mono = readFont("--font-mono", "monospace");

  paintBackdrop(ctx);
  paintPunchHole(ctx);

  const portraitY = 300;
  const portraitR = 132;

  try {
    const portrait = await loadImage(portraitSrc);
    ctx.save();
    ctx.beginPath();
    ctx.arc(CARD_W / 2, portraitY, portraitR, 0, Math.PI * 2);
    ctx.clip();
    // Cover-fit the photo inside the circle regardless of its own aspect ratio.
    const scale = Math.max(
      (portraitR * 2) / portrait.width,
      (portraitR * 2) / portrait.height,
    );
    const dw = portrait.width * scale;
    const dh = portrait.height * scale;
    ctx.drawImage(portrait, CARD_W / 2 - dw / 2, portraitY - dh / 2, dw, dh);
    ctx.restore();
  } catch {
    // No portrait available — the ring below still gives the layout an anchor.
  }

  ctx.strokeStyle = "rgba(242, 184, 75, 0.9)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(CARD_W / 2, portraitY, portraitR + 12, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = "#fff8e7";
  ctx.font = `600 76px ${display}`;
  const nameEnd = centeredLines(ctx, profile.name, 560, CARD_W - 130, 82);

  ctx.strokeStyle = "rgba(149, 213, 178, 0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(CARD_W / 2 - 90, nameEnd + 6);
  ctx.lineTo(CARD_W / 2 + 90, nameEnd + 6);
  ctx.stroke();

  ctx.fillStyle = "#f2b84b";
  ctx.font = `700 34px ${mono}`;
  if ("letterSpacing" in ctx) ctx.letterSpacing = "5px";
  centeredLines(ctx, profile.role, nameEnd + 70, CARD_W - 110, 46);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

  ctx.fillStyle = "rgba(216, 243, 220, 0.72)";
  ctx.font = `400 30px ${mono}`;
  ctx.fillText(profile.location, CARD_W / 2, CARD_H - 150);

  ctx.fillStyle = "rgba(255, 248, 231, 0.9)";
  ctx.font = `600 30px ${mono}`;
  ctx.fillText(profile.handle, CARD_W / 2, CARD_H - 100);
}

function paintBack(
  ctx: CanvasRenderingContext2D,
  profile: { email: string; handle: string; tagline: string },
) {
  const display = readFont("--font-display", "Georgia, serif");
  const mono = readFont("--font-mono", "monospace");

  paintBackdrop(ctx);
  paintPunchHole(ctx);

  ctx.textAlign = "center";

  // A leaf, drawn from two mirrored arcs — the same mark the site uses as its brand.
  ctx.save();
  ctx.translate(CARD_W / 2, 300);
  ctx.fillStyle = "rgba(149, 213, 178, 0.9)";
  ctx.beginPath();
  ctx.moveTo(0, -110);
  ctx.bezierCurveTo(96, -60, 96, 60, 0, 110);
  ctx.bezierCurveTo(-96, 60, -96, -60, 0, -110);
  ctx.fill();
  ctx.strokeStyle = "rgba(10, 39, 29, 0.65)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, -96);
  ctx.lineTo(0, 96);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "#fff8e7";
  ctx.font = `600 52px ${display}`;
  centeredLines(ctx, profile.tagline, 520, CARD_W - 140, 62);

  ctx.fillStyle = "rgba(242, 184, 75, 0.95)";
  ctx.font = `600 30px ${mono}`;
  ctx.fillText(profile.email, CARD_W / 2, CARD_H - 200);

  ctx.fillStyle = "rgba(216, 243, 220, 0.75)";
  ctx.font = `400 28px ${mono}`;
  ctx.fillText(profile.handle, CARD_W / 2, CARD_H - 148);
  ctx.fillText("from code to cloud", CARD_W / 2, CARD_H - 100);
}

/**
 * The strap. The stock artwork ships with the component author's logo on it, so the band
 * gets the same treatment as the card: painted here, in the site's own palette.
 */
export function buildBandTexture(wordmark: string): string | null {
  if (typeof document === "undefined") return null;
  const W = 1024;
  const H = 256;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const strap = ctx.createLinearGradient(0, 0, 0, H);
  strap.addColorStop(0, "#1b4d3a");
  strap.addColorStop(0.5, "#40916c");
  strap.addColorStop(1, "#1b4d3a");
  ctx.fillStyle = strap;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(242, 184, 75, 0.85)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.lineTo(W, 26);
  ctx.moveTo(0, H - 26);
  ctx.lineTo(W, H - 26);
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 248, 231, 0.96)";
  ctx.font = `700 72px ${readFont("--font-mono", "monospace")}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if ("letterSpacing" in ctx) ctx.letterSpacing = "12px";
  ctx.fillText(wordmark, W / 2, H / 2);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

  return canvas.toDataURL("image/png");
}

export async function buildCardFaces(profile: {
  name: string;
  role: string;
  location: string;
  handle: string;
  email: string;
  tagline: string;
  portrait: string;
}): Promise<CardFaces | null> {
  if (typeof document === "undefined") return null;

  // Fonts must be resolved before the canvas measures anything, or the name wraps wrong.
  if (document.fonts?.status !== "loaded") {
    try {
      await document.fonts.ready;
    } catch {
      /* keep going with whatever is available */
    }
  }

  const render = async (
    paint: (ctx: CanvasRenderingContext2D) => void | Promise<void>,
  ) => {
    const canvas = document.createElement("canvas");
    canvas.width = CARD_W;
    canvas.height = CARD_H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    await paint(ctx);
    return canvas.toDataURL("image/png");
  };

  const front = await render((ctx) =>
    paintFront(ctx, profile, profile.portrait),
  );
  const back = await render((ctx) => paintBack(ctx, profile));
  if (!front || !back) return null;
  return { front, back };
}
