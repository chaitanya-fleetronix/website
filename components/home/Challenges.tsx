import { Section, SectionHeader } from "@/components/ui/Section";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { challenges } from "@/data/home";

export function Challenges() {
  return (
    <Section aria-labelledby="challenges-heading">
      <SectionHeader
        id="challenges-heading"
        title="Challenges we address"
        description="The everyday gaps between a loaded vehicle leaving the gate and the material arriving as expected."
        link={{ label: "Explore Our Solution", href: "/solutions" }}
      />
      <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {challenges.map((c) => (
          <StaggerItem as="li" key={c.id} effect="scale">
            <FeatureCard icon={c.icon} title={c.title} description={c.description} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
