import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { industries } from "@/data/home";

export function Industries() {
  return (
    <Section tone="alt" aria-labelledby="industries-heading">
      <SectionHeader
        id="industries-heading"
        title="Industries we serve"
        description="Built for high-value, high-volume material movement between ports, mines and plants."
        link={{ label: "Learn more about our solution", href: "/solutions#use-cases" }}
      />
      <Stagger as="ul" stagger={0.07} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {industries.map((ind) => (
          <StaggerItem
            as="li"
            key={ind.id}
            effect="scale"
            className="group relative overflow-hidden rounded-lg border border-line bg-card transition-[border-color,box-shadow,transform] duration-(--duration-base) ease-(--ease-out-soft) hover:border-rose/40 hover:shadow-(--shadow-glow) motion-safe:hover:-translate-y-0.5"
          >
            <div className="relative aspect-[16/9] w-full sm:aspect-[4/3]">
              {ind.image ? (
                <Image
                  src={ind.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 220px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover opacity-80 transition-[opacity,transform] duration-(--duration-slow) ease-(--ease-out-soft) group-hover:scale-105 group-hover:opacity-100"
                  loading="lazy"
                />
              ) : (
                <div className="tracking-grid absolute inset-0" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
            </div>
            <div className="relative -mt-10 p-4">
              <h3 className="text-base font-semibold text-fg">{ind.name}</h3>
              <p className="mt-1 text-sm text-fg-2">{ind.description}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
