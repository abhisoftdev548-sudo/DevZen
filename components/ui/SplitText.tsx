import type { ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Seconds to wait before the reveal runs. */
  delay?: number;
};

/**
 * Splits text into masked words for the GSAP reveal handled by RevealController.
 * Prefix a word with "~" to render it in the violet accent colour.
 * Server-rendered: plain readable text is in the HTML even before JS runs.
 */
export default function SplitText({ text, as: Tag = "span", className = "", delay = 0 }: Props) {
  const words = text.split(" ");
  const plain = text.replace(/~/g, "");
  return (
    <Tag data-split="" data-delay={delay || undefined} className={className} aria-label={plain}>
      {words.map((raw, i) => {
        const accent = raw.startsWith("~");
        const word = accent ? raw.slice(1) : raw;
        return (
          <span key={i} aria-hidden="true">
            <span className="w-o">
              <span className={`w-i ${accent ? "text-violet" : ""}`}>{word}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}
