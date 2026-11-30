/** Validation helpers shared by the client forms and the API routes. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isBlank(value: unknown): boolean {
  return typeof value !== "string" || value.trim().length === 0;
}

export function isEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function required(value: unknown, label: string): string | undefined {
  return isBlank(value) ? `Enter your ${label}.` : undefined;
}

export function requiredChoice(value: unknown, label: string): string | undefined {
  return isBlank(value) ? `Select ${label}.` : undefined;
}

export function email(value: unknown): string | undefined {
  if (isBlank(value)) return "Enter your work email address.";
  if (!isEmail(value as string)) return "Enter a valid email address, for example name@company.com.";
  return undefined;
}

export function maxLength(value: unknown, max: number, label: string): string | undefined {
  if (typeof value === "string" && value.length > max) return `${label} must be ${max} characters or fewer.`;
  return undefined;
}

export function consent(value: unknown, label: string): string | undefined {
  return value === true ? undefined : `Tick the box to confirm we may contact you about ${label}.`;
}

/** Returns YYYY-MM-DD for today in the given time zone (defaults to server local). */
export function todayISO(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isPastDate(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return true;
  return iso < todayISO();
}

/** Removes undefined entries so an empty object means "no errors". */
export function compactErrors<T extends Record<string, string | undefined>>(errors: T): Partial<Record<keyof T, string>> {
  const out: Partial<Record<keyof T, string>> = {};
  for (const key of Object.keys(errors) as Array<keyof T>) {
    if (errors[key]) out[key] = errors[key];
  }
  return out;
}

export function trimStrings<T extends Record<string, unknown>>(values: T): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(values)) out[k] = typeof v === "string" ? v.trim() : v;
  return out as T;
}
