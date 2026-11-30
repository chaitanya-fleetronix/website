import { Section, SectionHeader } from "@/components/ui/Section";
import { ProfileCard } from "@/components/ui/ProfileCard";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { founders } from "@/data/about";

export function Founders() {
  return (
    <Section id="founders" aria-labelledby="founders-heading">
      <SectionHeader
        id="founders-heading"
        title="Founders and leadership"
        description="The women entrepreneurs who founded Fleetronix bring together finance, technology and operations expertise."
      />
      <Stagger as="ul" stagger={0.12} className="grid gap-5 lg:grid-cols-3">
        {founders.map((f) => (
          <StaggerItem as="li" key={f.id} className="h-full">
            <ProfileCard profile={f} className="h-full" />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
