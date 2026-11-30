import { NextResponse } from "next/server";
import { coerceDemoRequest, validateDemoRequest } from "@/lib/validation/demo";
import { getProvider } from "@/lib/services/server/provider";
import type { SubmissionResult } from "@/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    const result: SubmissionResult = { ok: false, kind: "demo", error: "The request body could not be read." };
    return NextResponse.json(result, { status: 400 });
  }

  // Server-side validation runs regardless of the client.
  const payload = coerceDemoRequest(body);
  const errors = validateDemoRequest(payload);
  if (Object.keys(errors).length > 0) {
    const result: SubmissionResult = {
      ok: false,
      kind: "demo",
      error: "Some details need correcting before we can accept your demo request.",
      fieldErrors: errors as Record<string, string>,
    };
    return NextResponse.json(result, { status: 422 });
  }

  const result = await getProvider().deliverDemoRequest(payload);
  return NextResponse.json(result, { status: result.ok ? 200 : 502 });
}
