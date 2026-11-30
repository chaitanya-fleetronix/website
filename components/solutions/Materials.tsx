import { Badge } from "@/components/ui/Badge";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { materials, solutionsIndustries } from "@/data/solutions";

/** Industries and materials are distinct: shown as two labelled groups. */
export function Materials() {
  return (
    <Stagger stagger={0.14} className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      <StaggerItem effect="scale" className="rounded-lg border border-line bg-card p-5 sm:p-6">
        <h3 className="text-h3 font-semibold text-fg">Industries</h3>
        <p className="mt-1 text-sm text-fg-2">The sectors whose inbound and outbound movement we protect.</p>
        <Stagger as="ul" stagger={0.04} className="mt-4 flex flex-wrap gap-2">
          {solutionsIndustries.map((i) => (
            <StaggerItem as="li" key={i} effect="scale">
              <Badge tone="outline">{i}</Badge>
            </StaggerItem>
          ))}
        </Stagger>
      </StaggerItem>
      <StaggerItem effect="scale" className="rounded-lg border border-line bg-card p-5 sm:p-6">
        <h3 className="text-h3 font-semibold text-fg">Materials</h3>
        <p className="mt-1 text-sm text-fg-2">Materials commonly sealed, tracked and inspected on our customers&rsquo; routes.</p>
        <Stagger as="ul" stagger={0.04} className="mt-4 flex flex-wrap gap-2">
          {materials.map((m) => (
            <StaggerItem as="li" key={m} effect="scale">
              <Badge tone="brand">{m}</Badge>
            </StaggerItem>
          ))}
        </Stagger>
      </StaggerItem>
    </Stagger>
  );
}
