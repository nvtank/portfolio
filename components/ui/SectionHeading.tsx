import { ScrollFloat } from "@/components/reactbits/ScrollFloat";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
  /** Reveals the title character by character as the section scrolls in. */
  float?: boolean;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  light = false,
  float = false,
}: SectionHeadingProps) {
  return (
    <header
      className={`section-heading${light ? " section-heading--light" : ""}`}
    >
      <p className="eyebrow">
        <span aria-hidden="true">✦</span> {eyebrow}
      </p>
      {float ? (
        <ScrollFloat id={id} containerClassName="section-heading-float">
          {title}
        </ScrollFloat>
      ) : (
        <h2 id={id}>{title}</h2>
      )}
      {intro ? <p className="section-intro">{intro}</p> : null}
    </header>
  );
}
