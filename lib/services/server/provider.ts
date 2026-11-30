import "server-only";

import type { DemoRequestPayload, EnquiryPayload, SubmissionKind, SubmissionResult } from "@/types";
import { makeReference } from "@/lib/utils";

/**
 * Server-side submission provider.
 *
 * SUBMISSION_MODE=mock    -> accepts validated payloads without delivering them
 *                            (the UI labels this as a preview).
 * SUBMISSION_MODE=webhook -> forwards the payload to ENQUIRY_WEBHOOK_URL /
 *                            DEMO_WEBHOOK_URL with an optional bearer token.
 *
 * Add further providers (CRM, email API, database) by implementing
 * `SubmissionProvider` and returning it from `getProvider()`.
 * Credentials stay in server environment variables only.
 */
export interface SubmissionProvider {
  readonly mode: "mock" | "live";
  deliverEnquiry(payload: EnquiryPayload): Promise<SubmissionResult>;
  deliverDemoRequest(payload: DemoRequestPayload): Promise<SubmissionResult>;
}

const mockProvider: SubmissionProvider = {
  mode: "mock",
  async deliverEnquiry() {
    return { ok: true, kind: "enquiry", mode: "mock", reference: makeReference("ENQ") };
  },
  async deliverDemoRequest() {
    return { ok: true, kind: "demo", mode: "mock", reference: makeReference("DEMO") };
  },
};

async function forward(kind: SubmissionKind, url: string | undefined, payload: unknown): Promise<SubmissionResult> {
  if (!url) {
    return { ok: false, kind, error: "This form is not connected to a submission service yet." };
  }
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = process.env.SUBMISSION_WEBHOOK_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({ kind, receivedAt: new Date().toISOString(), payload }),
      cache: "no-store",
    });
    if (!res.ok) {
      return { ok: false, kind, error: "The submission service did not accept the request. Please try again." };
    }
    return { ok: true, kind, mode: "live", reference: makeReference(kind === "enquiry" ? "ENQ" : "DEMO") };
  } catch {
    return { ok: false, kind, error: "The submission service could not be reached. Please try again shortly." };
  }
}

const webhookProvider: SubmissionProvider = {
  mode: "live",
  deliverEnquiry: (payload) => forward("enquiry", process.env.ENQUIRY_WEBHOOK_URL, payload),
  deliverDemoRequest: (payload) => forward("demo", process.env.DEMO_WEBHOOK_URL, payload),
};

export function getProvider(): SubmissionProvider {
  return process.env.SUBMISSION_MODE === "webhook" ? webhookProvider : mockProvider;
}
