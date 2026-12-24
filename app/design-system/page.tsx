import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Design system",
  description:
    "Visual and motion guidelines for Nguyen Van Tuan Anh’s portfolio.",
};
export default function DesignSystemPage() {
  return (
    <main className="notebook design-notes">
      <nav className="label">
        <Link href="/">← Featured work</Link>
        <Link href="/#full">Full index</Link>
      </nav>
      <h1>Design system</h1>
      <article>
        <small className="label">01 / Colour</small>
        <h3>Black, white, project colour.</h3>
        <p>
          A black stage keeps the surrounding interface quiet. Project pages
          open on paper white. Photography supplies the colour.
        </p>
        <div className="chips">
          {["#000000", "#717171", "#fafafa", "#ff430f"].map((color) => (
            <span
              key={color}
              style={{
                backgroundColor: color,
                color: color === "#fafafa" ? "#000" : "white",
              }}
            >
              {color}
            </span>
          ))}
        </div>
      </article>
      <article>
        <small className="label">02 / Typography</small>
        <h3>Inter. Nguyễn Văn Tuấn Anh.</h3>
        <p>
          Compact uppercase labels frame the gallery. Larger titles use close
          spacing. Case study text stays within a short reading column.
        </p>
      </article>
      <article>
        <small className="label">03 / Interaction</small>
        <h3>Scroll, drag or use the arrow keys.</h3>
        <p>
          Wheel speed bends the ribbon. Select any cover to open its project.
          Escape returns to the same position. The mobile gallery uses vertical
          scrolling. Reduced motion keeps covers flat.
        </p>
      </article>
    </main>
  );
}
