import { cn } from "@/lib/utils";
import { Card } from "./Card";
import { DevPlaceholder } from "./Badge";
import { Icon } from "./Icon";
import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  const attribution = [testimonial.designation, testimonial.company].filter(Boolean).join(", ");
  return (
    <Card className={cn("flex h-full flex-col p-5 sm:p-6", className)}>
      <span className="inline-flex size-10 items-center justify-center rounded-full border border-brand/40 bg-brand-deep/40 text-rose">
        <Icon name="quote" size={20} />
      </span>
      <blockquote className="mt-4 flex-1 text-base leading-relaxed text-fg">
        <p>{testimonial.quote}</p>
      </blockquote>
      {testimonial.name ? (
        <footer className="mt-5 border-t border-line pt-4 text-sm">
          <p className="font-semibold text-fg">{testimonial.name}</p>
          {attribution ? <p className="text-fg-2">{attribution}</p> : null}
        </footer>
      ) : null}
      {testimonial.placeholder ? <DevPlaceholder className="mt-5 self-start" label="Approved testimonial to be added" /> : null}
    </Card>
  );
}
