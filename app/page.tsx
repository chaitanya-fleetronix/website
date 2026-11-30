import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustedClients } from "@/components/home/TrustedClients";
import { Stats } from "@/components/home/Stats";
import { Challenges } from "@/components/home/Challenges";
import { Products } from "@/components/home/Products";
import { SolutionOverview } from "@/components/home/SolutionOverview";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyFleetronix } from "@/components/home/WhyFleetronix";
import { Industries } from "@/components/home/Industries";
import { ProductPreview } from "@/components/home/ProductPreview";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { CtaBand } from "@/components/layout/CtaBand";
import { stats } from "@/data/site";

export const metadata: Metadata = {
  title: "Fleetronix — Protect your cargo. Stay in control of every trip.",
  description:
    "Cargo sealing, seal scanning, GPS/SIM tracking, control-tower monitoring, alerts and analytics for inbound and outbound material logistics. Trusted by 45+ clients across 100,000+ trips.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedClients />
      <Stats stats={stats} />
      <Challenges />
      <Products />
      <SolutionOverview />
      <HowItWorks />
      <WhyFleetronix />
      <Industries />
      <ProductPreview />
      <CompanyIntro />
      <CtaBand
        title="Take control of your cargo journey."
        description="Stronger protection. Greater visibility. Smoother operations."
        secondary={{ label: "Discuss Your Requirements", href: "/contact#enquiry" }}
      />
    </>
  );
}
