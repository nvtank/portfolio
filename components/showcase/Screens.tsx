import Image from "next/image";
import { type CSSProperties, useState } from "react";
import { Lightbox } from "./Lightbox";
import { type Screen, screensOf } from "./works";

const ratio = (shot: Screen) => shot.width / shot.height;
const total = (row: Screen[]) => row.reduce((sum, x) => sum + ratio(x), 0);

/** Splits captures into rows of similar combined width. Every capture in a row
 * then shares one height, so phones and dashboards sit together uncropped. */
export function rowsOf(shots: Screen[]): Screen[][] {
  const count = Math.max(1, Math.round(total(shots) / 3.4));
  let best = [shots],
    score = Infinity;
  const visit = (rest: Screen[], rows: Screen[][]) => {
    if (rows.length === count - 1) {
      const all = [...rows, rest].map(total);
      const spread = Math.max(...all) - Math.min(...all);
      if (spread < score) {
        score = spread;
        best = [...rows, rest];
      }
      return;
    }
    for (let i = 1; i < rest.length; i++)
      visit(rest.slice(i), [...rows, rest.slice(0, i)]);
  };
  visit(shots, []);
  return best;
}

export function Screens({
  id,
  name,
  opening,
}: {
  id: string;
  name: string;
  /** The page already opens on the first capture, so the wall starts after it. */
  opening: boolean;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const shots = screensOf(id);
  const wall = opening ? shots.slice(1) : shots;
  if (!wall.length) return null;
  return (
    <section className="chapter screens">
      <h3 className="sr-only">Project screens</h3>
      {rowsOf(wall).map((row) => (
        <div
          className="screen-row"
          key={row[0].src}
          style={{ "--total": total(row) } as CSSProperties}
        >
          {row.map((shot) => (
            <figure
              key={shot.src}
              data-rise
              data-tall={ratio(shot) < 0.9 || undefined}
              style={{ "--ratio": ratio(shot) } as CSSProperties}
            >
              <button
                onClick={() => setOpen(shots.indexOf(shot))}
                aria-label={"Enlarge: " + shot.caption}
                aria-haspopup="dialog"
              >
                <Image
                  src={shot.src}
                  alt=""
                  width={shot.width}
                  height={shot.height}
                  unoptimized
                />
              </button>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      ))}
      {open !== null && (
        <Lightbox
          label={name + " screens"}
          photos={shots.map((shot) => ({
            src: shot.src,
            alt: name + ": " + shot.caption,
            title: shot.caption,
          }))}
          index={open}
          close={() => setOpen(null)}
        />
      )}
    </section>
  );
}
