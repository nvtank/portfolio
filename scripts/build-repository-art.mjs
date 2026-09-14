import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(
  readFileSync(resolve(root, "content/repositories.json"), "utf8"),
);
const out = resolve(root, "public/projects/repositories");
mkdirSync(out, { recursive: true });
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const diagrams = {
  dispatch: (fg, accent) =>
    `<g fill="none" stroke="${fg}" stroke-width="2"><path d="M190 200 410 150 680 230 810 420 530 470 220 395Z" opacity=".3"/><path d="m190 200 340 270M410 150l-190 245M680 230l-150 240M220 395l590 25" stroke-dasharray="7 10" opacity=".5"/></g>${[
      [190, 200],
      [410, 150],
      [680, 230],
      [810, 420],
      [530, 470],
      [220, 395],
    ]
      .map(
        ([x, y], i) =>
          `<circle cx="${x}" cy="${y}" r="${i === 4 ? 42 : 17}" fill="${i === 4 ? accent : fg}"/><circle cx="${x}" cy="${y}" r="${i === 4 ? 66 : 28}" fill="none" stroke="${fg}" opacity=".25"/>`,
      )
      .join(
        "",
      )}<text x="530" y="480" text-anchor="middle" font-size="30" fill="${fg}">+</text><path d="m400 300 50-65 65 25-45 65Z" fill="${fg}" opacity=".12"/>`,
  radar: (fg, accent) =>
    `<g fill="none" stroke="${fg}" opacity=".45">${[65, 125, 185].map((r) => `<circle cx="500" cy="300" r="${r}"/>`).join("")}<path d="M250 300h500M500 80v440" stroke-dasharray="6 10"/></g><path d="m500 300 130-135 45 70-120 130Z" fill="${accent}" opacity=".7"/><path d="m280 410 110-120 105 45 100-130 130 75" fill="none" stroke="${fg}" stroke-width="6"/><g fill="${fg}">${[
      [280, 410],
      [390, 290],
      [495, 335],
      [595, 205],
      [725, 280],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`)
      .join("")}</g><circle cx="500" cy="300" r="18" fill="${accent}"/>`,
  ticket: (fg, accent) =>
    `<g transform="rotate(-12 500 300)"><path d="M230 140h540v105a55 55 0 0 0 0 110v105H230V355a55 55 0 0 0 0-110Z" fill="${accent}"/><path d="M620 160v280" stroke="#25241f" stroke-width="2" stroke-dasharray="8 10"/><text x="285" y="290" fill="#25241f" font-size="85" font-weight="800" letter-spacing="-7">ADMIT</text><text x="285" y="370" fill="#25241f" font-size="85" font-weight="800" letter-spacing="-7">ONE.</text>${Array.from({ length: 13 }, (_, i) => `<path d="M${655 + i * 5} 220v150" stroke="#25241f" stroke-width="${(i % 3) + 1}"/>`).join("")}</g>`,
  racket: (fg, accent) =>
    `<g transform="rotate(-30 500 300)" fill="none" stroke="${fg}" stroke-width="5"><ellipse cx="470" cy="240" rx="115" ry="145"/>${[-60, -30, 0, 30, 60].map((x) => `<path d="M${470 + x} 120v240" opacity=".3"/>`).join("")}${[150, 185, 220, 255, 290, 325].map((y) => `<path d="M375 ${y}h190" opacity=".3"/>`).join("")}<path d="M470 385v140" stroke-width="15"/></g><g transform="rotate(20 690 345)"><path d="m650 240 80 5-32 145h-25Z" fill="${accent}"/><path d="m690 245-5 145M665 245l17 145M715 245l-27 145" stroke="${fg}" stroke-width="2"/><circle cx="685" cy="400" r="22" fill="${fg}"/></g>`,
  sphere: (fg, accent) =>
    `<defs><radialGradient id="sphere"><stop offset="0" stop-color="${accent}"/><stop offset=".55" stop-color="#f6f3eb"/><stop offset="1" stop-color="${fg}"/></radialGradient></defs><circle cx="500" cy="300" r="196" fill="url(#sphere)"/><g fill="none" stroke="${fg}" opacity=".35">${[-70, -35, 0, 35, 70].map((r, i) => `<ellipse cx="500" cy="300" rx="${40 + i * 37}" ry="196" transform="rotate(${r} 500 300)"/>`).join("")}</g><ellipse cx="500" cy="300" rx="290" ry="70" fill="none" stroke="${accent}" stroke-width="7" transform="rotate(-20 500 300)"/>`,
  pong: (fg, accent) =>
    `<rect x="200" y="120" width="600" height="350" rx="5" fill="none" stroke="${fg}" opacity=".45"/><path d="M500 130v330" stroke="${fg}" opacity=".35" stroke-width="3" stroke-dasharray="12 12"/><rect x="245" y="185" width="20" height="110" rx="5" fill="${accent}"/><rect x="735" y="290" width="20" height="110" rx="5" fill="${fg}"/><path d="m300 360 180-95 180 120" fill="none" stroke="${fg}" opacity=".3" stroke-width="2"/><circle cx="480" cy="265" r="20" fill="${accent}"/><text x="385" y="210" font-family="monospace" font-size="60" fill="${fg}" opacity=".8">01:01</text>`,
  lander: (fg, accent) =>
    `<g fill="${fg}" opacity=".4">${[
      [200, 140],
      [320, 230],
      [730, 160],
      [780, 350],
      [240, 400],
      [640, 420],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`)
      .join(
        "",
      )}</g><path d="m230 470 120-70 90 40 85-35 70 45 110-65 80 85" fill="none" stroke="${fg}" stroke-width="3"/><g transform="rotate(-15 500 270)"><path d="m500 140 60 140-60-25-60 25Z" fill="${fg}"/><path d="m470 285 30 100 30-100Z" fill="${accent}"/><path d="m460 270-30 35m110-35 30 35" stroke="${fg}" stroke-width="8"/></g><path d="M450 445h100" stroke="${accent}" stroke-width="9"/><circle cx="730" cy="170" r="45" fill="${fg}" opacity=".1"/>`,
  gear: (fg, accent) =>
    `<g transform="translate(500 300)"><path d="${Array.from(
      { length: 48 },
      (_, i) => {
        const a = (i * Math.PI) / 24,
          r = i % 4 < 2 ? 195 : 160;
        return `${i ? "L" : "M"}${Math.cos(a) * r},${Math.sin(a) * r}`;
      },
    ).join(
      "",
    )}Z" fill="${fg}"/><circle r="110" fill="${accent}"/><circle r="60" fill="none" stroke="${fg}" stroke-width="4"/><path d="M-35 0h70M0-35v70" stroke="${fg}" stroke-width="5"/></g>`,
  document: (fg, accent) =>
    `<g transform="rotate(7 500 300)"><rect x="325" y="95" width="350" height="420" rx="8" fill="#f6f3eb" stroke="${fg}" stroke-width="2"/><circle cx="402" cy="180" r="32" fill="${accent}"/><path d="M460 162h150m-150 30h100M380 265h230M380 300h190M380 335h230M380 370h170" stroke="${fg}" stroke-width="10" opacity=".45"/><circle cx="650" cy="400" r="70" fill="${accent}"/><path d="m620 400 22 23 42-47" fill="none" stroke="#f6f3eb" stroke-width="12"/></g>`,
  gate: (fg, accent) =>
    `<path d="M230 480h540V305H230Z" fill="${fg}" opacity=".8"/><path d="M190 305h620l-80-55H270ZM300 215h400l-70-50H370Z" fill="${accent}"/><path d="M330 245v-40h340v40" fill="${fg}"/><path d="M320 480V370a45 45 0 0 1 90 0v110M455 480V355a45 45 0 0 1 90 0v125M590 480V370a45 45 0 0 1 90 0v110" fill="#a93427"/><path d="M210 510h580" stroke="${fg}" stroke-width="5"/><circle cx="755" cy="150" r="55" fill="${accent}" opacity=".7"/>`,
};
for (const [i, repo] of [...data.corridor, ...data.reel].entries()) {
  const [bg, fg, accent] = repo.colors;
  const lines =
    repo.title.length > 18
      ? [
          repo.title.split(" ").slice(0, -1).join(" "),
          repo.title.split(" ").at(-1),
        ]
      : [repo.title];
  const title = lines
    .map(
      (line, j) =>
        `<text x="55" y="${lines.length === 1 ? 668 : 625 + j * 70}" font-size="${lines.length === 1 ? 82 : 64}" font-weight="800" letter-spacing="-5" fill="${fg}">${esc(line)}</text>`,
    )
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="800" viewBox="0 0 1000 800"><rect width="1000" height="800" fill="${bg}"/><g font-family="Arial,DejaVu Sans,sans-serif"><path d="M55 85h890" stroke="${fg}" opacity=".3"/><text x="55" y="60" font-family="monospace" font-size="13" fill="${fg}">NVT / ${esc(repo.category)}</text><text x="945" y="60" text-anchor="end" font-family="monospace" font-size="13" fill="${fg}">${String(i + 1).padStart(2, "0")}</text>${diagrams[repo.diagram](fg, accent)}${title}<path d="M55 725h890" stroke="${fg}" opacity=".3"/><text x="55" y="760" font-family="monospace" font-size="14" fill="${fg}">${esc(repo.stack.join(" / ").toUpperCase())}</text><text x="945" y="760" text-anchor="end" font-family="monospace" font-size="13" fill="${fg}">REPOSITORY STUDY ↗</text></g></svg>`;
  writeFileSync(resolve(out, repo.id + ".svg"), svg);
}
console.log(
  `Created ${data.corridor.length + data.reel.length} distinct repository covers.`,
);
