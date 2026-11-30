"use client";

import Link from "next/link";
import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { privacyNotice } from "@/data/site";

/** Inline link that opens the approved privacy information in an accessible dialog. */
export function PrivacyDisclosure({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`text-link text-sm font-medium ${className ?? ""}`}>
        Privacy information
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title={privacyNotice.title}>
        <div className="flex flex-col gap-3 leading-relaxed">
          {privacyNotice.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            Read the full{" "}
            <Link href="/privacy-policy" className="text-link">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms-conditions" className="text-link">
              Terms &amp; Conditions
            </Link>
            .
          </p>
        </div>
      </Dialog>
    </>
  );
}
