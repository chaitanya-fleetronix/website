import type { DemoRequestPayload, EnquiryPayload, SubmissionResult } from "@/types";

/**
 * Client-side submission service.
 *
 * Forms never talk to a third party directly: they post to the site's own
 * API routes, which validate the payload again and hand it to the configured
 * server-side provider (mock or webhook). Swap the provider in
 * `lib/services/server/provider.ts` to connect a real service.
 */

async function post(url: string, body: unknown, kind: SubmissionResult["kind"]): Promise<SubmissionResult> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return { ok: false, kind, error: "We could not reach the server. Check your connection and try again." };
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    // Non-JSON response; handled below.
  }

  if (isSubmissionResult(data)) return data;

  return {
    ok: false,
    kind,
    error:
      response.status >= 500
        ? "The server could not process your request right now. Please try again in a moment."
        : "Your request could not be processed. Please check the form and try again.",
  };
}

function isSubmissionResult(value: unknown): value is SubmissionResult {
  return !!value && typeof value === "object" && "ok" in value && "kind" in value;
}

export interface SubmissionService {
  submitEnquiry(payload: EnquiryPayload): Promise<SubmissionResult>;
  submitDemoRequest(payload: DemoRequestPayload): Promise<SubmissionResult>;
}

export const submissionService: SubmissionService = {
  submitEnquiry: (payload) => post("/api/enquiry", payload, "enquiry"),
  submitDemoRequest: (payload) => post("/api/demo", payload, "demo"),
};

/** Exposed so the UI can label the experience as a preview when mocked. */
export const isPreviewMode = process.env.NEXT_PUBLIC_SUBMISSION_MODE !== "live";
