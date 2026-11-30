import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TextLink } from "./Button";
import { Reveal } from "./Reveal";

type Tone = "default" | "alt" | "brand";

/**
 * Sections stay see-through so the site-wide dot field (DotField) shows
 * behind them. "alt" lifts the page colour with a faint white wash, which
 * lands on the same shade as --color-bg-alt.
 */
const tones: Record<Tone, string> = {
  default: "",
  alt: "bg-white/3",
  brand: "ambient-burgundy",
};

interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: Tone;
  /** Tighter vertical rhythm for stacked supporting sections. */
  compact?: boolean;
  children: ReactNode;
}

export function Section({ tone = "default", compact = false, className, children, ...rest }: SectionProps) {
  return (
    <section
      className={cn(
        "relative border-t border-line/60",
        tones[tone],
        compact ? "py-14 sm:py-16" : "py-16 sm:py-20 lg:py-24",
        className,
      )}
      {...rest}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  description?: string;
  /** Optional link shown at the end of the header row on wide screens. */
  link?: { label: string; href: string };
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeader({
  title,
  description,
  link,
  as: Heading = "h2",
  align = "left",
  className,
  id,
}: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        "mb-10 flex flex-col gap-4 sm:mb-12",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <Heading id={id} className="text-h2 font-semibold text-fg">
          {title}
        </Heading>
        {description ? <p className="mt-3 text-base text-fg-2 sm:text-lg">{description}</p> : null}
      </div>
      {link ? (
        <TextLink href={link.href} arrow className="shrink-0">
          {link.label}
        </TextLink>
      ) : null}
    </Reveal>
  );
}
