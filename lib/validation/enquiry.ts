import type { EnquiryPayload, FieldErrors } from "@/types";
import { areaOfInterestOptions, industryOptions } from "@/data/forms";
import { compactErrors, consent, email, maxLength, required, requiredChoice } from "./shared";

const industryValues = new Set(industryOptions.map((o) => o.value));
const areaValues = new Set(areaOfInterestOptions.map((o) => o.value));

export const emptyEnquiry: EnquiryPayload = {
  fullName: "",
  companyName: "",
  workEmail: "",
  industry: "",
  areaOfInterest: "",
  cityState: "",
  monthlyTrips: "",
  message: "",
  consent: false,
};

/** Shared by the client form and the API route. */
export function validateEnquiry(values: EnquiryPayload): FieldErrors<EnquiryPayload> {
  return compactErrors({
    fullName: required(values.fullName, "full name") ?? maxLength(values.fullName, 120, "Full name"),
    companyName: required(values.companyName, "company name") ?? maxLength(values.companyName, 160, "Company name"),
    workEmail: email(values.workEmail),
    industry:
      requiredChoice(values.industry, "your industry") ??
      (industryValues.has(values.industry) ? undefined : "Select an industry from the list."),
    areaOfInterest:
      requiredChoice(values.areaOfInterest, "an area of interest") ??
      (areaValues.has(values.areaOfInterest) ? undefined : "Select an area of interest from the list."),
    cityState: maxLength(values.cityState, 120, "City / state"),
    monthlyTrips: maxLength(values.monthlyTrips, 40, "Approximate monthly trips"),
    message:
      required(values.message, "requirement or message") ??
      maxLength(values.message, 3000, "Requirement / message"),
    consent: consent(values.consent, "this enquiry"),
  });
}

/** Coerces unknown JSON into a typed payload before server validation. */
export function coerceEnquiry(input: unknown): EnquiryPayload {
  const o = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return {
    fullName: str(o.fullName),
    companyName: str(o.companyName),
    workEmail: str(o.workEmail),
    industry: str(o.industry),
    areaOfInterest: str(o.areaOfInterest),
    cityState: str(o.cityState),
    monthlyTrips: str(o.monthlyTrips),
    message: str(o.message),
    consent: o.consent === true,
  };
}
