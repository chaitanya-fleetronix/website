import Image from "next/image";
import { IconTile } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductSectionsProps {
  products: Product[];
}

/**
 * Long-form product sections for the solutions page. Alternating image and
 * copy; each product is an in-page anchor linked from the home page cards.
 */
export function ProductSections({ products }: ProductSectionsProps) {
  return (
    <div className="divide-y divide-line/60">
      {products.map((p, i) => {
        const flipped = i % 2 === 1;
        return (
          <article
            key={p.id}
            id={p.id}
            className="scroll-mt-24 py-12 first:pt-0 last:pb-0 sm:py-14"
            aria-labelledby={`${p.id}-title`}
          >
            <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12", flipped && "lg:[&>*:first-child]:order-2")}>
              <FadeIn trigger="view" from={flipped ? "left" : "right"} distance={28} className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-card">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 460px, 100vw"
                    className="object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
                </div>
              </FadeIn>
              <FadeIn trigger="view" from={flipped ? "right" : "left"} distance={28} delay={0.1} className="lg:col-span-7">
                <IconTile name={p.icon} size="lg" />
                <p className="mt-5 text-sm font-medium text-rose">{p.tagline}</p>
                <h3 id={`${p.id}-title`} className="mt-2 text-h2 font-semibold text-fg">
                  {p.name}
                </h3>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-fg-2">{p.description}</p>
                <Stagger as="dl" stagger={0.06} className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  {p.benefits.map((b) => (
                    <StaggerItem key={b.title} className="border-t border-line pt-3">
                      <dt className="text-[0.9375rem] font-semibold text-fg">{b.title}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-fg-2">{b.description}</dd>
                    </StaggerItem>
                  ))}
                </Stagger>
                <div className="mt-7">
                  <Button href="/book-demo" variant="secondary" arrow>
                    See {p.name} in a demo
                  </Button>
                </div>
              </FadeIn>
            </div>
          </article>
        );
      })}
    </div>
  );
}
