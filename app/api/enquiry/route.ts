import { NextResponse } from "next/server";
import { coerceEnquiry, validateEnquiry } from "@/lib/validation/enquiry";
import { getProvider } from "@/lib/services/server/provider";
import type { SubmissionResult } from "@/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    const result: SubmissionResult = { ok: false, kind: "enquiry", error: "The request body could not be read." };
    return NextResponse.json(result, { status: 400 });
  }

  // Server-side validation runs regardless of the client.
  const payload = coerceEnquiry(body);
  const errors = validateEnquiry(payload);
  if (Object.keys(errors).length > 0) {
    const result: SubmissionResult = {
      ok: false,
      kind: "enquiry",
      error: "Some details need correcting before we can accept your enquiry.",
      fieldErrors: errors as Record<string, string>,
    };
    return NextResponse.json(result, { status: 422 });
  }

  const result = await getProvider().deliverEnquiry(payload);
  return NextResponse.json(result, { status: result.ok ? 200 : 502 });
}
