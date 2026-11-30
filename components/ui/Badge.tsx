import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "brand" | "outline";

const tones: Record<Tone, string> = {
  neutral: "bg-elevated text-fg-2 border border-line",
  brand: "bg-brand-deep/60 text-rose border border-brand/40",
  outline: "bg-transparent text-fg-2 border border-line-input/60",
};

interface BadgeProps {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = "neutral", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium leading-none",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * Marks development-only content that must be replaced or removed before
 * publication. Never rendered when the underlying data is confirmed.
 */
export function DevPlaceholder({ label = "Placeholder", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-dashed border-line-input/70 px-2.5 py-0.5 text-xs font-medium tracking-wide text-fg-muted",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-fg-muted" />
      {label}
    </span>
  );
}
