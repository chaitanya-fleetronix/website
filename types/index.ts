export type IconName =
  | "shield"
  | "eye"
  | "clock"
  | "users"
  | "lock"
  | "scan"
  | "pin"
  | "monitor"
  | "bell"
  | "chart"
  | "box"
  | "truck"
  | "alert"
  | "inspect"
  | "report"
  | "calendar"
  | "plug"
  | "ship"
  | "mine"
  | "laptop"
  | "tower"
  | "helmet"
  | "headset"
  | "building"
  | "mail"
  | "map"
  | "quote"
  | "arrow-right"
  | "check"
  | "info"
  | "warning"
  | "close"
  | "menu";

export interface NavItem {
  label: string;
  href: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface Capability {
  id: string;
  title: string;
  summary: string;
  description: string;
  points: string[];
  icon: IconName;
}

export interface WorkflowStep {
  step: number;
  title: string;
  description: string;
  icon: IconName;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  image?: string;
}

export interface UseCase {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  image?: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  /** Path under /public/logos. Omit to render a labelled placeholder. */
  src?: string;
  width?: number;
  height?: number;
  /** Development-only placeholder; never published as a real client. */
  placeholder?: boolean;
}

export interface Milestone {
  id: string;
  date?: string;
  title: string;
  description: string;
  placeholder?: boolean;
}

export interface Profile {
  id: string;
  name: string;
  designation: string;
  bio: string;
  photo?: string;
  link?: { label: string; href: string };
  placeholder?: boolean;
}

export interface TeamFunction {
  id: string;
  name: string;
  description: string;
  icon: IconName;
}

export interface Testimonial {
  id: string;
  quote: string;
  name?: string;
  designation?: string;
  company?: string;
  placeholder?: boolean;
}

export interface ProductPreview {
  id: string;
  title: string;
  caption: string;
  /** Path under /public/images. Omit to render a labelled placeholder frame. */
  src?: string;
  icon: IconName;
}

export interface SelectOption {
  value: string;
  label: string;
}

/** Headline figure shown in the "Fleetronix is" strip, e.g. 100K trips. */
export interface Stat {
  id: string;
  label: string;
  value: number;
  /** Displayed after the number, e.g. "K" or "+". */
  suffix?: string;
}

/** "What we do / Who we do it for / Why Fleetronix" panel. */
export interface Pillar {
  id: string;
  title: string;
  paragraphs: string[];
  image: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Short bullet summary used on the home page cards. */
  highlights: string[];
  /** Named benefits shown on the solutions page. */
  benefits: { title: string; description: string }[];
  icon: IconName;
  image: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

/* ------------------------------------------------------------------ */
/* Legal documents (privacy policy, terms)                             */
/* ------------------------------------------------------------------ */

export type LegalBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string; emphasis?: boolean }
  | { type: "list"; items: string[] }
  | { type: "definitions"; items: { term: string; description: string }[] };

export interface LegalDocument {
  slug: string;
  title: string;
  description: string;
  /** As published on the source page, e.g. "2022-08-24". */
  effectiveDate?: string;
  /** Page the text was copied from. */
  sourceUrl: string;
  /** Opening paragraph shown before the first heading. */
  intro?: string;
  blocks: LegalBlock[];
}

/* ------------------------------------------------------------------ */
/* Form payloads                                                       */
/* ------------------------------------------------------------------ */

export interface EnquiryPayload {
  fullName: string;
  companyName: string;
  workEmail: string;
  industry: string;
  areaOfInterest: string;
  cityState?: string;
  monthlyTrips?: string;
  message: string;
  consent: boolean;
}

export interface DemoRequestPayload {
  fullName: string;
  companyName: string;
  workEmail: string;
  industry: string;
  challenge: string;
  features: string[];
  fleetSize?: string;
  preferredDate?: string;
  preferredTimeWindow?: string;
  timeZone?: string;
  notes?: string;
  consent: boolean;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export interface ValidationResult<T> {
  ok: boolean;
  errors: FieldErrors<T>;
}

export type SubmissionKind = "enquiry" | "demo";

export type SubmissionResult =
  | { ok: true; kind: SubmissionKind; mode: "mock" | "live"; reference: string }
  | { ok: false; kind: SubmissionKind; error: string; fieldErrors?: Record<string, string> };
