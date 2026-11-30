import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { IconTile } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { products } from "@/data/solutions";

/** Compact product trio on the home page; each card links to its section on the solutions page. */
export function Products() {
  return (
    <Section aria-labelledby="products-heading">
      <SectionHeader
        id="products-heading"
        title="Our products"
        description="Three product lines, one platform: fleet tracking for growing fleets, enterprise administration for complex operations, and fuel management for every litre."
        link={{ label: "Explore all products", href: "/solutions#products" }}
      />
      <Stagger as="ul" stagger={0.14} className="grid gap-5 lg:grid-cols-3">
        {products.map((p) => (
          <StaggerItem as="li" key={p.id} effect="scale" className="h-full">
            <Link
              href={`/solutions#${p.id}`}
              className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-card shadow-(--shadow-card) transition-[border-color,box-shadow,transform] duration-(--duration-base) ease-(--ease-out-soft) hover:border-rose/40 hover:shadow-(--shadow-glow) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus motion-safe:hover:-translate-y-0.5"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="object-cover opacity-90 transition-transform duration-[900ms] ease-(--ease-out-soft) group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              </div>
              <div className="relative -mt-7 flex flex-1 flex-col p-5 sm:p-6">
                <IconTile name={p.icon} className="glass" />
                <h3 className="mt-4 text-h3 font-semibold text-fg">{p.name}</h3>
                <p className="mt-1 text-sm font-medium text-rose">{p.tagline}</p>
                <ul className="mt-4 flex flex-col gap-2 text-sm text-fg-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <span className="mt-0.5 shrink-0 text-rose">
                        <Icon name="check" size={16} />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-rose">
                  Learn more
                  <Icon
                    name="arrow-right"
                    size={14}
                    className="transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
