import { ReactNode } from "react";
import { RevealOnScroll } from "./RevealOnScroll";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  dark = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "text-center mx-auto" : ""} ${className}`}
    >
      <RevealOnScroll>
        <span className={dark ? "eyebrow-on-dark" : "eyebrow"}>{eyebrow}</span>
      </RevealOnScroll>
      <RevealOnScroll delay={0.08}>
        <h2
          className={`mt-4 font-display font-light leading-[1.05] text-4xl sm:text-5xl lg:text-6xl ${
            dark ? "text-ivory" : "text-charcoal"
          }`}
        >
          {title}
        </h2>
      </RevealOnScroll>
    </div>
  );
}
