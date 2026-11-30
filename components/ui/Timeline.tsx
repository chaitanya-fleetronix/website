import { cn } from "@/lib/utils";
import { DevPlaceholder } from "./Badge";
import { Stagger, StaggerItem } from "./motion";
import type { Milestone } from "@/types";

interface TimelineProps {
  items: Milestone[];
  className?: string;
}

/** Compact horizontal timeline on wide screens; vertical on small screens. Milestones enter in order. */
export function Timeline({ items, className }: TimelineProps) {
  return (
    <Stagger as="ol" stagger={0.16} className={cn("relative grid gap-8 md:grid-cols-2 xl:grid-cols-4", className)}>
      <span
        aria-hidden
        className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-brand/60 via-line to-line md:hidden xl:left-0 xl:top-[11px] xl:block xl:h-px xl:w-full xl:bg-gradient-to-r"
      />
      {items.map((m) => (
        <StaggerItem as="li" key={m.id} className="relative pl-9 xl:pl-0 xl:pt-9">
          <span
            aria-hidden
            className="absolute left-0 top-0.5 inline-flex size-6 items-center justify-center rounded-full border border-brand/60 bg-bg xl:top-0"
          >
            <span className="size-2 rounded-full bg-rose motion-safe:animate-[pulse-dot_2.4s_ease-in-out_infinite]" />
          </span>
          {m.date ? <time className="block text-sm font-medium text-rose">{m.date}</time> : null}
          <h3 className="mt-1 text-base font-semibold text-fg">{m.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-fg-2">{m.description}</p>
          {m.placeholder ? <DevPlaceholder className="mt-3" label="Milestone to be confirmed" /> : null}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
