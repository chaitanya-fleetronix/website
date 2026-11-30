import { Section, SectionHeader } from "@/components/ui/Section";
import { WorkflowSteps } from "@/components/ui/WorkflowSteps";
import { homeWorkflow } from "@/data/home";

export function HowItWorks() {
  return (
    <Section aria-labelledby="how-heading">
      <SectionHeader
        id="how-heading"
        title="How it works"
        description="Five steps, one record: from the seal applied at loading to the report reviewed after delivery."
      />
      <WorkflowSteps steps={homeWorkflow} variant="cards" className="mt-2" />
    </Section>
  );
}
