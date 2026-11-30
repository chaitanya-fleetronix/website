import { Section, SectionHeader } from "@/components/ui/Section";
import { Timeline } from "@/components/ui/Timeline";
import { milestones } from "@/data/about";

export function Journey() {
  return (
    <Section id="journey" tone="alt" className="scroll-mt-28" aria-labelledby="journey-heading">
      <SectionHeader
        id="journey-heading"
        title="Our journey"
        description="From a four-person founding team to 100,000 monitored trips: the milestones that shaped Fleetronix."
      />
      <Timeline items={milestones} />
    </Section>
  );
}
