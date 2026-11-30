import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import { Stagger, StaggerItem } from "./motion";
import type { WorkflowStep } from "@/types";

interface WorkflowStepsProps {
  steps: WorkflowStep[];
  /** "cards" for the compact home strip, "line" for the full solution workflow. */
  variant?: "cards" | "line";
  className?: string;
}

/**
 * Numbered process. The numbers are structural here: the content is a
 * genuine sequence from sealing to review, so steps enter in order.
 */
export function WorkflowSteps({ steps, variant = "cards", className }: WorkflowStepsProps) {
  if (variant === "line") {
    return (
      <Stagger as="ol" stagger={0.12} className={cn("relative grid gap-8 md:grid-cols-3 xl:grid-cols-6", className)}>
        {steps.map((s, i) => (
          <StaggerItem as="li" key={s.step} className="relative flex gap-4 md:block">
            <div className="relative flex shrink-0 flex-col items-center md:mb-5 md:flex-row">
              <span className="relative z-10 inline-flex size-11 items-center justify-center rounded-full border border-brand/60 bg-bg text-sm font-semibold text-rose shadow-(--shadow-glow)">
                {s.step}
              </span>
              {i < steps.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute left-1/2 top-11 h-[calc(100%+2rem)] w-px -translate-x-1/2 bg-gradient-to-b from-brand/60 to-line md:left-11 md:top-1/2 md:h-px md:w-[calc(100%-2.75rem+2rem)] md:translate-x-0 md:-translate-y-1/2 md:bg-gradient-to-r"
                />
              ) : null}
            </div>
            <div className="min-w-0 pb-2">
              <span className="text-rose">
                <Icon name={s.icon} size={20} />
              </span>
              <h3 className="mt-2 text-base font-semibold leading-snug text-fg">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-2">{s.description}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    );
  }

  return (
    <Stagger as="ol" stagger={0.1} className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-5", className)}>
      {steps.map((s, i) => (
        <StaggerItem as="li" key={s.step} effect="scale" className="relative">
          <div className="relative h-full rounded-lg border border-line bg-card p-5 pt-6 shadow-(--shadow-card) transition-[border-color,box-shadow,transform] duration-(--duration-base) ease-(--ease-out-soft) hover:border-rose/40 hover:shadow-(--shadow-glow) motion-safe:hover:-translate-y-0.5">
            <span className="absolute -top-3 left-5 inline-flex size-7 items-center justify-center rounded-full bg-brand text-xs font-semibold text-fg shadow-[0_0_0_4px_var(--color-bg)]">
              {s.step}
            </span>
            <span className="text-rose">
              <Icon name={s.icon} size={24} />
            </span>
            <h3 className="mt-3 text-[1.0625rem] font-semibold leading-snug text-fg">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-2">{s.description}</p>
          </div>
          {i < steps.length - 1 ? (
            <span
              aria-hidden
              className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-fg-muted lg:block"
            >
              <Icon name="arrow-right" size={14} />
            </span>
          ) : null}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
