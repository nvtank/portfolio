import { SplitText } from "@/components/reactbits/SplitText";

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
      <p className="eyebrow" data-reveal suppressHydrationWarning>
        <span aria-hidden="true">✦</span> {eyebrow}
      </p>
      <SplitText
        id={id}
        tag="h2"
        text={title}
        className={`section-heading-title${float ? " is-float" : ""}`}
        splitType="chars"
        delay={18}
        duration={0.82}
        from={{ opacity: 0, y: 38, rotate: 2 }}
        to={{ opacity: 1, y: 0, rotate: 0 }}
        threshold={0.12}
        rootMargin="-60px"
        textAlign="left"
      />
      {intro ? (
        <SplitText
          tag="p"
          text={intro}
          className="section-intro section-intro-split"
          splitType="words"
          delay={11}
          duration={0.62}
          from={{ opacity: 0, y: 16 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-40px"
          textAlign="left"
        />
      ) : null}
    </header>
  );
}
