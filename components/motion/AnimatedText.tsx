import type { CSSProperties } from "react";

export type TextEffect =
  | "characters"
  | "words"
  | "lines"
  | "rotation"
  | "flip"
  | "explode"
  | "blur"
  | "highlight"
  | "perspective"
  | "spacing"
  | "weight"
  | "stretch"
  | "wave"
  | "gradient";

/** Render readable HTML first; motion enhances it after hydration. */
export function AnimatedText({
  text,
  as: Tag = "h2",
  effect = "characters",
  className = "",
  id,
  style,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  effect?: TextEffect;
  className?: string;
  id?: string;
  style?: CSSProperties;
}) {
  return (
    <Tag
      id={id}
      className={`animated-text text-${effect} ${className}`}
      data-text-effect={effect}
      aria-label={text.replaceAll("\n", " ")}
      style={style}
    >
      {text.split("\n").map((line, lineIndex) => (
        <span className="text-line" aria-hidden="true" key={lineIndex}>
          <span className="text-line-inner">
            {line.split(" ").map((word, wordIndex) => (
              <span className="text-word" key={wordIndex}>
                {Array.from(word).map((char, charIndex) => (
                  <span className="text-char" key={charIndex}>
                    {char}
                  </span>
                ))}
                {wordIndex < line.split(" ").length - 1 && (
                  <span className="text-space"> </span>
                )}
              </span>
            ))}
          </span>
        </span>
      ))}
    </Tag>
  );
}
