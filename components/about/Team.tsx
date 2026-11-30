import { Section, SectionHeader } from "@/components/ui/Section";
import { TeamCard } from "@/components/ui/ProfileCard";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { teamFunctions } from "@/data/about";

export function Team() {
  return (
    <Section id="team" tone="alt" className="scroll-mt-28" aria-labelledby="team-heading">
      <SectionHeader
        id="team-heading"
        title="Our team"
        description="Different roles, a common focus: keeping material movement secure, visible and moving."
      />
      <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {teamFunctions.map((t) => (
          <StaggerItem as="li" key={t.id} effect="scale" className="h-full">
            <TeamCard team={t} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
