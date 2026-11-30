import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { termsAndConditions } from "@/data/legal";

export const metadata: Metadata = {
  title: termsAndConditions.title,
  description: termsAndConditions.description,
};

export default function TermsConditionsPage() {
  return <LegalDocument document={termsAndConditions} />;
}
