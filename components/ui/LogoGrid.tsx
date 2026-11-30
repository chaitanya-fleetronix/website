import Image from "next/image";
import { cn } from "@/lib/utils";
import { DevPlaceholder } from "./Badge";
import { Stagger, StaggerItem } from "./motion";
import type { ClientLogo } from "@/types";

interface LogoGridProps {
  logos: ClientLogo[];
  className?: string;
}

/**
 * Stable, balanced logo grid. Supplied client logos keep their own colours;
 * missing logos render as labelled placeholders that must be replaced before
 * publication.
 */
export function LogoGrid({ logos, className }: LogoGridProps) {
  return (
    <Stagger
      as="ul"
      stagger={0.05}
      className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7", className)}
      aria-label="Client logos"
    >
      {logos.map((logo) => (
        <StaggerItem
          as="li"
          key={logo.id}
          effect="scale"
          className={cn(
            "flex h-20 items-center justify-center rounded-md border px-4 transition-[border-color,opacity] duration-(--duration-base) sm:h-24",
            logo.src
              ? "border-white/70 bg-white opacity-90 hover:border-rose/60 hover:opacity-100"
              : "border-line bg-card hover:border-line-input/70",
          )}
        >
          {logo.src ? (
            <Image
              src={logo.src}
              alt={logo.name}
              width={logo.width ?? 160}
              height={logo.height ?? 80}
              className="h-12 w-auto max-w-full object-contain sm:h-14"
              loading="lazy"
            />
          ) : (
            <span className="flex flex-col items-center gap-2 text-center">
              <svg aria-hidden viewBox="0 0 24 24" className="size-6 text-fg-muted" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <rect x="3.5" y="5" width="17" height="14" rx="2" />
                <path d="M3.5 16l5-5 4 4 3-3 5 5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="16" cy="9" r="1.5" />
              </svg>
              <DevPlaceholder label={logo.placeholder ? "Client logo" : logo.name} />
            </span>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
