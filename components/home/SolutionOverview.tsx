import { Section, SectionHeader } from "@/components/ui/Section";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { capabilities } from "@/data/solutions";

export function SolutionOverview() {
  return (
    <Section tone="alt" aria-labelledby="solution-heading">
      <SectionHeader
        id="solution-heading"
        title="One connected logistics solution"
        description="From origin to destination, a single approach to cargo protection and movement visibility."
        link={{ label: "See how it works", href: "/solutions" }}
      />
      <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c) => (
          <StaggerItem as="li" key={c.id} effect="scale" className="h-full">
            <FeatureCard icon={c.icon} title={c.title} description={c.summary} href={`/solutions#${c.id}`} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
