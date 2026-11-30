import { Section, SectionHeader } from "@/components/ui/Section";
import { ScreenshotFrame } from "@/components/ui/ScreenshotFrame";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { productPreviews } from "@/data/home";

export function ProductPreview() {
  return (
    <Section aria-labelledby="preview-heading">
      <SectionHeader
        id="preview-heading"
        title="Product preview"
        description="A closer look at the control tower and the reporting your team works from."
        link={{ label: "Explore Our Solution", href: "/solutions" }}
      />
      <Stagger stagger={0.14} className="grid gap-6 lg:grid-cols-2">
        {productPreviews.map((p) => (
          <StaggerItem key={p.id} effect="scale">
            <ScreenshotFrame preview={p} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
