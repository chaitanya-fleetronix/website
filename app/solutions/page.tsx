import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { WorkflowSteps } from "@/components/ui/WorkflowSteps";
import { CapabilitySections } from "@/components/solutions/CapabilitySections";
import { ProductSections } from "@/components/solutions/ProductSections";
import { IntegrationSupport } from "@/components/solutions/IntegrationSupport";
import { UseCases } from "@/components/solutions/UseCases";
import { Materials } from "@/components/solutions/Materials";
import { capabilities, products, solutionWorkflow, solutionsHero } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Our Solution",
  description:
    "Cargo sealing and seal scanning, real-time GPS/SIM tracking, control-tower monitoring, alerts and escalation, scheduled trips, performance analytics, and integration support.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        kicker={solutionsHero.kicker}
        title={solutionsHero.headline}
        description={solutionsHero.supporting}
        image={{ src: "/images/solutions-hero.jpg", alt: "" }}
        actions={
          <Button href="/book-demo" size="lg" arrow>
            Book a Demo
          </Button>
        }
      />

      <Section aria-labelledby="capabilities-heading">
        <SectionHeader
          id="capabilities-heading"
          title="A connected platform for safer, smarter material movement"
          description="Six capabilities that share one trip record, so what was sealed, tracked, flagged and inspected is always the same story."
        />
        <CapabilitySections capabilities={capabilities} />
      </Section>

      <Section id="products" tone="alt" aria-labelledby="products-heading" className="scroll-mt-24">
        <SectionHeader
          id="products-heading"
          title="Our products"
          description="Three product lines built on the same platform: choose the one that fits your fleet size, operating model and fuel footprint, or combine them."
        />
        <ProductSections products={products} />
      </Section>

      <Section compact>
        <IntegrationSupport />
      </Section>

      <Section id="workflow" aria-labelledby="workflow-heading" className="scroll-mt-24">
        <SectionHeader
          id="workflow-heading"
          title="Every trip, one connected workflow"
          description="From origin to destination, the same six steps keep material movement secure, visible and accountable."
        />
        <WorkflowSteps steps={solutionWorkflow} variant="line" />
      </Section>

      <Section id="use-cases" tone="alt" aria-labelledby="use-cases-heading" className="scroll-mt-24">
        <SectionHeader
          id="use-cases-heading"
          title="Port to plant. Mine to plant."
          description="Built for the two movements where material value, distance and vehicle mix make visibility hardest."
        />
        <UseCases />
      </Section>

      <Section aria-labelledby="materials-heading">
        <SectionHeader
          id="materials-heading"
          title="Industries and materials"
          description="Industries describe who we work with; materials describe what moves on their routes."
        />
        <Materials />
      </Section>

      <CtaBand
        title="Ready to connect your logistics?"
        description="See how Fleetronix can secure and simplify your material movement."
        secondary={{ label: "Discuss Your Requirements", href: "/contact#enquiry" }}
      />
    </>
  );
}
