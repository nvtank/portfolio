import Link from "next/link";
const colors = [
  ["Paper", "#f6f3eb"],
  ["Ink", "#25241f"],
  ["Orange", "#f45126"],
  ["Red", "#d93128"],
  ["Yellow", "#f6d44b"],
];
export function DesignSystemContent() {
  return (
    <main id="main-content" className="design-system-page">
      <header className="ds-hero section-pad">
        <h1>
          Bold by
          <br />
          <span className="orange">design.</span>
        </h1>
        <p>
          The foundations of NVT’s portfolio. Oversized typography, warm colors,
          purposeful motion, and room to breathe.
        </p>
        <Link className="text-link" href="/">
          BACK TO PORTFOLIO ↗
        </Link>
      </header>
      <section className="ds-section section-pad">
        <h2>01 / COLOR</h2>
        <div className="ds-swatches">
          {colors.map(([name, value]) => (
            <div
              className="ds-swatch"
              key={name}
              style={{
                background: value,
                color: name === "Ink" || name === "Red" ? "#f6f3eb" : "#25241f",
              }}
            >
              <span>{name}</span>
              <span>{value.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="ds-section section-pad">
        <h2>02 / TYPOGRAPHY</h2>
        <p className="ds-type">
          Space Grotesk.
          <br />
          <span className="orange">Big ideas.</span>
        </p>
        <p className="ds-mono">JETBRAINS MONO / THE SMALL DETAILS</p>
        <p style={{ marginTop: 24 }}>
          Be Vietnam Pro keeps the longer reads clear and comfortable.
        </p>
      </section>
      <section className="ds-section section-pad">
        <h2>03 / INTERACTION</h2>
        <p>
          An identity-led GSAP introduction, Lenis inertia, a morphing masthead,
          and a masked menu. Pinned perspective scenes, a rotating AWS service
          atlas, stacked cards, and magnetic surfaces with independent 3D tilt.
          A zoomable universe connects every chapter. Reduced motion is
          respected throughout.
        </p>
        <Link className="text-link" href="/#projects" style={{ marginTop: 30 }}>
          SEE IT IN MOTION ↗
        </Link>
      </section>
      <section className="ds-section section-pad">
        <h2>04 / DOCUMENTARY MATERIAL</h2>
        <p>
          Nine original photographs live in one archive, with a full-size
          viewer. Separate repository studies supply the perspective corridor,
          canvas sequence, and scroll-controlled film. A searchable source index
          adds fifteen more repositories.
        </p>
        <Link
          className="text-link"
          href="/#field-notes"
          style={{ marginTop: 30 }}
        >
          EXPLORE THE ARCHIVE ↗
        </Link>
      </section>
    </main>
  );
}
