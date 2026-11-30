import { IconTile } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import type { Capability } from "@/types";

interface CapabilitySectionsProps {
  capabilities: Capability[];
}

/**
 * Long-form capability sections. Alternating layout keeps the reading rhythm
 * without resorting to identical cards; each section is an in-page anchor.
 * Copy and the points panel slide in from opposite sides as they scroll into view.
 */
export function CapabilitySections({ capabilities }: CapabilitySectionsProps) {
  return (
    <div className="divide-y divide-line/60">
      {capabilities.map((c, i) => {
        const flipped = i % 2 === 1;
        return (
          <article
            key={c.id}
            id={c.id}
            className="scroll-mt-24 py-12 first:pt-0 last:pb-0 sm:py-14"
            aria-labelledby={`${c.id}-title`}
          >
            <div className={cn("grid gap-8 lg:grid-cols-12 lg:gap-12", flipped && "lg:[&>*:first-child]:order-2")}>
              <FadeIn trigger="view" from={flipped ? "left" : "right"} distance={28} className="lg:col-span-7">
                <IconTile name={c.icon} size="lg" />
                <h2 id={`${c.id}-title`} className="mt-5 text-h2 font-semibold text-fg">
                  {c.title}
                </h2>
                <p className="mt-3 text-lead text-fg-2">{c.summary}</p>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-fg-2">{c.description}</p>
              </FadeIn>
              <FadeIn trigger="view" from={flipped ? "right" : "left"} distance={28} delay={0.12} className="lg:col-span-5">
                <Stagger as="ul" stagger={0.07} className="rounded-lg border border-line bg-card p-5 sm:p-6">
                  {c.points.map((p) => (
                    <StaggerItem
                      as="li"
                      key={p}
                      className="flex items-start gap-3 py-2.5 text-sm text-fg first:pt-0 last:pb-0"
                    >
                      <span className="mt-0.5 shrink-0 text-rose">
                        <Icon name="check" size={18} />
                      </span>
                      {p}
                    </StaggerItem>
                  ))}
                </Stagger>
              </FadeIn>
            </div>
          </article>
        );
      })}
    </div>
  );
}
