import type { Metadata } from "next";
import { IconTile } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/motion";
import { DemoRequestForm } from "@/components/forms/DemoRequestForm";
import { demoForm, demoOverview } from "@/data/forms";

export const metadata: Metadata = {
  title: "Book a Demo",
  description:
    "Request a Fleetronix demonstration covering sealing workflows, tracking, alerts, control-tower visibility and reporting.",
};

export default function BookDemoPage() {
  return (
    <section className="relative overflow-hidden border-b border-line/60 bg-bg ambient-burgundy">
      <div className="pointer-events-none absolute inset-0 tracking-grid opacity-60" aria-hidden />
      <div className="container-page relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-24">
        {/* Demo overview: above the form on mobile, beside it on desktop */}
        <div>
          <Stagger trigger="mount" stagger={0.15}>
            <StaggerItem as="p" className="text-sm font-medium text-rose">
              Personalised product walkthrough
            </StaggerItem>
            <StaggerItem>
              <h1 className="mt-4 text-h1 font-semibold text-fg">{demoOverview.headline}</h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-5 max-w-lg text-lead text-fg-2">{demoOverview.supporting}</p>
            </StaggerItem>
          </Stagger>

          <FadeIn trigger="view" distance={10}>
            <h2 className="mt-10 text-sm font-semibold text-fg">What the demo covers</h2>
          </FadeIn>
          <Stagger as="ul" stagger={0.06} className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {demoOverview.covers.map((c) => (
              <StaggerItem
                as="li"
                key={c.label}
                effect="scale"
                className="flex flex-col items-start gap-3 rounded-lg border border-line bg-card p-4 transition-[border-color] duration-(--duration-base) hover:border-rose/40"
              >
                <IconTile name={c.icon} size="sm" />
                <span className="text-sm font-medium leading-snug text-fg">{c.label}</span>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeIn trigger="view" distance={10}>
            <h2 className="mt-10 text-sm font-semibold text-fg">What to expect</h2>
          </FadeIn>
          <Stagger as="ul" stagger={0.08} className="mt-3 flex flex-col gap-3">
            {demoOverview.expectations.map((e) => (
              <StaggerItem as="li" key={e} className="flex items-start gap-3 text-sm text-fg-2">
                <span className="mt-0.5 shrink-0 text-rose">
                  <Icon name="check" size={18} />
                </span>
                {e}
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Form */}
        <FadeIn delay={0.35} distance={24}>
          <div className="rounded-xl border border-line bg-card p-5 shadow-(--shadow-card) sm:p-8">
            <h2 className="text-h2 font-semibold text-fg">{demoForm.heading}</h2>
            <p className="mt-2 text-base text-fg-2">{demoForm.intro}</p>
            <div className="mt-8">
              <DemoRequestForm />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
