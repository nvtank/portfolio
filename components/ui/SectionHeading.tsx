type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  light = false,
}: SectionHeadingProps) {
  return (
    <header
      className={`section-heading${light ? " section-heading--light" : ""}`}
    >
      <p className="eyebrow">
        <span aria-hidden="true">✦</span> {eyebrow}
      </p>
      <h2 id={id}>{title}</h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </header>
  );
}
