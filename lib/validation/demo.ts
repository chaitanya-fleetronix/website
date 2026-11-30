import type { DemoRequestPayload, FieldErrors } from "@/types";
import { demoFeatureOptions, industryOptions, timeWindowOptions, timeZoneOptions } from "@/data/forms";
import { compactErrors, consent, email, isBlank, isPastDate, maxLength, required, requiredChoice } from "./shared";

const industryValues = new Set(industryOptions.map((o) => o.value));
const featureValues = new Set(demoFeatureOptions.map((o) => o.value));
const windowValues = new Set(timeWindowOptions.map((o) => o.value));
const zoneValues = new Set(timeZoneOptions.map((o) => o.value));

export const emptyDemoRequest: DemoRequestPayload = {
  fullName: "",
  companyName: "",
  workEmail: "",
  industry: "",
  challenge: "",
  features: [],
  fleetSize: "",
  preferredDate: "",
  preferredTimeWindow: "",
  timeZone: "",
  notes: "",
  consent: false,
};

/** Shared by the client form and the API route. */
export function validateDemoRequest(values: DemoRequestPayload): FieldErrors<DemoRequestPayload> {
  const hasTimePreference = !isBlank(values.preferredDate) || !isBlank(values.preferredTimeWindow);

  let preferredDate: string | undefined;
  if (!isBlank(values.preferredDate)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.preferredDate!)) preferredDate = "Enter the date as YYYY-MM-DD.";
    else if (isPastDate(values.preferredDate!)) preferredDate = "Choose today or a future date.";
  }

  let preferredTimeWindow: string | undefined;
  if (!isBlank(values.preferredTimeWindow) && !windowValues.has(values.preferredTimeWindow!)) {
    preferredTimeWindow = "Select a time window from the list.";
  }

  let timeZone: string | undefined;
  if (hasTimePreference && isBlank(values.timeZone)) {
    timeZone = "Select your time zone so we can confirm a suitable slot.";
  } else if (!isBlank(values.timeZone) && !zoneValues.has(values.timeZone!)) {
    timeZone = "Select a time zone from the list.";
  }

  let features: string | undefined;
  if (!Array.isArray(values.features) || values.features.length === 0) {
    features = "Select at least one feature you would like to see.";
  } else if (values.features.some((f) => !featureValues.has(f))) {
    features = "Select features from the list.";
  }

  return compactErrors({
    fullName: required(values.fullName, "full name") ?? maxLength(values.fullName, 120, "Full name"),
    companyName: required(values.companyName, "company name") ?? maxLength(values.companyName, 160, "Company name"),
    workEmail: email(values.workEmail),
    industry:
      requiredChoice(values.industry, "your industry") ??
      (industryValues.has(values.industry) ? undefined : "Select an industry from the list."),
    challenge:
      required(values.challenge, "main operational challenge") ??
      maxLength(values.challenge, 2000, "Main operational challenge"),
    features,
    fleetSize: maxLength(values.fleetSize, 80, "Approximate fleet size / monthly trips"),
    preferredDate,
    preferredTimeWindow,
    timeZone,
    notes: maxLength(values.notes, 3000, "Additional notes"),
    consent: consent(values.consent, "the demo"),
  });
}

/** Coerces unknown JSON into a typed payload before server validation. */
export function coerceDemoRequest(input: unknown): DemoRequestPayload {
  const o = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return {
    fullName: str(o.fullName),
    companyName: str(o.companyName),
    workEmail: str(o.workEmail),
    industry: str(o.industry),
    challenge: str(o.challenge),
    features: Array.isArray(o.features) ? o.features.filter((f): f is string => typeof f === "string") : [],
    fleetSize: str(o.fleetSize),
    preferredDate: str(o.preferredDate),
    preferredTimeWindow: str(o.preferredTimeWindow),
    timeZone: str(o.timeZone),
    notes: str(o.notes),
    consent: o.consent === true,
  };
}
