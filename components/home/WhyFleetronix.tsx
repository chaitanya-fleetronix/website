import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { pillars } from "@/data/home";

/** "Reasons to partner with Fleetronix": what we do, who we do it for, why Fleetronix. */
export function WhyFleetronix() {
  return (
    <Section tone="alt" aria-labelledby="why-heading">
      <SectionHeader
        id="why-heading"
        title="Reasons to partner with Fleetronix"
        description="Where safety meets excellence: solutions that protect your cargo, optimise efficiency and drive innovation for a secure, successful partnership."
        link={{ label: "About Fleetronix", href: "/about" }}
      />
      <Stagger as="ul" stagger={0.14} className="grid gap-5 lg:grid-cols-3">
        {pillars.map((p) => (
          <StaggerItem
            as="li"
            key={p.id}
            effect="scale"
            className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-card shadow-(--shadow-card) transition-[border-color,box-shadow] duration-(--duration-base) hover:border-rose/40"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 380px, 100vw"
                className="object-cover opacity-85 transition-transform duration-[900ms] ease-(--ease-out-soft) group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
            </div>
            <div className="relative -mt-8 flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="text-h3 font-semibold text-fg">{p.title}</h3>
              <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-fg-2">
                {p.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
