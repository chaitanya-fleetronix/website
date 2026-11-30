import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/motion";

interface CtaBandProps {
  title: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  className?: string;
}

/** Closing call to action used at the end of every page. */
export function CtaBand({
  title,
  description,
  primary = { label: "Book a Demo", href: "/book-demo" },
  secondary,
  className,
}: CtaBandProps) {
  return (
    <section className={cn("border-t border-line/60 bg-bg py-16 sm:py-20", className)}>
      <div className="container-page">
        <FadeIn trigger="view" distance={28} duration={1}>
          <div className="edge-light relative overflow-hidden rounded-xl border border-line bg-gradient-to-br from-brand-deep/70 via-card to-card p-6 sm:p-10 lg:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand/20 blur-3xl motion-safe:animate-[cta-glow_9s_ease-in-out_infinite]"
            />
            <Stagger
              stagger={0.12}
              className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
            >
              <StaggerItem className="max-w-xl">
                <h2 className="text-h2 font-semibold text-fg">{title}</h2>
                {description ? <p className="mt-3 text-base text-fg-2 sm:text-lg">{description}</p> : null}
              </StaggerItem>
              <StaggerItem className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button href={primary.href} size="lg" className="w-full sm:w-auto">
                  {primary.label}
                </Button>
                {secondary ? (
                  <Button href={secondary.href} size="lg" variant="secondary" className="w-full sm:w-auto">
                    {secondary.label}
                  </Button>
                ) : null}
              </StaggerItem>
            </Stagger>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
