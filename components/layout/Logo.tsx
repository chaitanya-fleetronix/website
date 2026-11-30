import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Renders as a plain span (for the footer heading) instead of a home link. */
  asLink?: boolean;
}

/**
 * Wordmark. Replace the text with an approved SVG logo in /public/logos when
 * supplied; keep the accessible name "Fleetronix".
 */
export function Logo({ className, asLink = true }: LogoProps) {
  const mark = (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden
        className="relative inline-flex size-6 items-center justify-center rounded-full border border-rose/70"
      >
        <span className="absolute inset-[3px] rounded-full border border-brand/60" />
        <span className="size-1.5 rounded-full bg-rose" />
      </span>
      <span className="text-[1.375rem] font-semibold tracking-[-0.03em] text-fg">fleetronix</span>
    </span>
  );

  if (!asLink) return mark;
  return (
    <Link href="/" aria-label="Fleetronix home" className="rounded-sm">
      {mark}
    </Link>
  );
}
