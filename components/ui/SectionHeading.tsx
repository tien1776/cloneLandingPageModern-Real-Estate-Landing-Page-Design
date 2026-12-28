import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  dark = false,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col ${
        align === "center" ? "items-center text-center" : "items-start"
      } ${className}`}
    >
      <p
        className={`flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] ${
          dark ? "text-brand-pale" : "text-copy"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${
            dark ? "bg-brand-pale" : "bg-brand"
          }`}
        />
        <span>{index}</span>
        <span className="opacity-40">/</span>
        <span>{eyebrow}</span>
      </p>
      <h2
        className={`mt-4 max-w-[18ch] font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.035em] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 max-w-xl text-[15px] leading-7 ${
            dark ? "text-white/60" : "text-copy"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
