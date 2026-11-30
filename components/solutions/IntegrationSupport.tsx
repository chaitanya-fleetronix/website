import { IconTile } from "@/components/ui/Card";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/motion";
import { integration } from "@/data/solutions";

export function IntegrationSupport() {
  return (
    <FadeIn trigger="view" distance={24} duration={1}>
      <div id="integration" className="scroll-mt-24 rounded-xl border border-line bg-card p-5 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <div>
            <IconTile name="plug" size="lg" />
            <h2 className="mt-5 text-h2 font-semibold text-fg">{integration.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-fg-2">{integration.description}</p>
          </div>
          <Stagger as="dl" stagger={0.09} className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {integration.points.map((p) => (
              <StaggerItem key={p.title} className="border-t border-line pt-4">
                <dt className="text-base font-semibold text-fg">{p.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-fg-2">{p.description}</dd>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </FadeIn>
  );
}
