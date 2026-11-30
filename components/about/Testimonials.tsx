import { Section, SectionHeader } from "@/components/ui/Section";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { testimonials } from "@/data/about";

export function Testimonials() {
  return (
    <Section id="testimonials" className="scroll-mt-28" aria-labelledby="testimonials-heading">
      <SectionHeader
        id="testimonials-heading"
        title="Client testimonials"
        description="What logistics, security and procurement teams say after running their routes on Fleetronix."
      />
      <Stagger as="ul" stagger={0.12} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((t) => (
          <StaggerItem as="li" key={t.id} className="h-full">
            <TestimonialCard testimonial={t} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
