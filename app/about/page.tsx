import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { DevPlaceholder } from "@/components/ui/Badge";
import { SectionNav } from "@/components/about/SectionNav";
import { CompanySection } from "@/components/about/CompanySection";
import { Journey } from "@/components/about/Journey";
import { Founders } from "@/components/about/Founders";
import { CoreValues } from "@/components/about/CoreValues";
import { Team } from "@/components/about/Team";
import { Testimonials } from "@/components/about/Testimonials";
import { aboutHero } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Fleetronix Systems Private Limited combines technology, field execution and control-tower support to protect cargo and improve material logistics visibility.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Fleetronix"
        title={aboutHero.headline}
        description={aboutHero.supporting}
        aside={
          <figure className="relative overflow-hidden rounded-xl border border-line bg-card">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/company-building.jpg"
                alt="Placeholder photograph standing in for an approved Fleetronix company image"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                priority
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 p-4 text-sm text-fg-2">
              Company photograph
              <DevPlaceholder label="Approved image to be added" />
            </figcaption>
          </figure>
        }
      />
      <SectionNav />
      <CompanySection />
      <Journey />
      <Founders />
      <CoreValues />
      <Team />
      <Testimonials />
      <CtaBand
        title="Built around your logistics operations."
        description="Talk to our team about your routes, materials and vehicle mix."
        primary={{ label: "Talk to our team", href: "/contact#enquiry" }}
        secondary={{ label: "Book a Demo", href: "/book-demo" }}
      />
    </>
  );
}
