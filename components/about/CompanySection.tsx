import { Section, SectionHeader } from "@/components/ui/Section";
import { companySection } from "@/data/about";

export function CompanySection() {
  return (
    <Section id="company" className="scroll-mt-28" aria-labelledby="company-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeader id="company-heading" title={companySection.headline} className="mb-0" />
        </div>
        <div className="lg:col-span-7">
          <div className="flex flex-col gap-5 text-base leading-relaxed text-fg-2 sm:text-lg">
            {companySection.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {companySection.mission || companySection.vision ? (
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {companySection.mission ? (
                <div className="rounded-lg border border-line bg-card p-5">
                  <dt className="text-sm font-semibold text-rose">Mission</dt>
                  <dd className="mt-2 text-sm text-fg">{companySection.mission}</dd>
                </div>
              ) : null}
              {companySection.vision ? (
                <div className="rounded-lg border border-line bg-card p-5">
                  <dt className="text-sm font-semibold text-rose">Vision</dt>
                  <dd className="mt-2 text-sm text-fg">{companySection.vision}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
