import { Section, SectionHeader } from "@/components/ui/Section";
import { IconTile } from "@/components/ui/Card";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { coreValues } from "@/data/about";

export function CoreValues() {
  return (
    <Section id="values" className="scroll-mt-28" aria-labelledby="values-heading">
      <SectionHeader
        id="values-heading"
        title="Core values"
        description="Ten commitments that shape how we build, how we operate and how we work with the teams who trust us with their cargo."
      />
      <Stagger as="ul" stagger={0.07} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {coreValues.map((v) => (
          <StaggerItem
            as="li"
            key={v.id}
            effect="scale"
            className="h-full rounded-lg border border-line bg-card p-5 transition-[border-color] duration-(--duration-base) hover:border-rose/40"
          >
            <IconTile name={v.icon} size="sm" />
            <h3 className="mt-3 text-base font-semibold text-fg">{v.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-2">{v.description}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
