import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import type { IconName } from "@/types";

type Status = "success" | "warning" | "error" | "info";

/**
 * Status is communicated through a label, an icon and structure rather than
 * through colour alone, so all four states sit inside the burgundy palette.
 */
const config: Record<Status, { icon: IconName; label: string; ring: string }> = {
  success: { icon: "check", label: "Success", ring: "border-rose/40" },
  warning: { icon: "warning", label: "Warning", ring: "border-line-input" },
  error: { icon: "alert", label: "Error", ring: "border-brand" },
  info: { icon: "info", label: "Note", ring: "border-line" },
};

interface StatusMessageProps {
  status: Status;
  title?: string;
  children: ReactNode;
  className?: string;
  /** Announced to assistive technology. Use "assertive" for errors. */
  live?: "polite" | "assertive" | "off";
  action?: ReactNode;
}

export function StatusMessage({ status, title, children, className, live = "polite", action }: StatusMessageProps) {
  const c = config[status];
  return (
    <div
      role={status === "error" ? "alert" : "status"}
      aria-live={live}
      className={cn("flex gap-3 rounded-md border bg-card p-4 text-sm", c.ring, className)}
    >
      <span className="mt-0.5 shrink-0 text-rose">
        <Icon name={c.icon} size={20} title={c.label} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-fg">{title ?? c.label}</p>
        <div className="mt-1 text-fg-2">{children}</div>
        {action ? <div className="mt-3">{action}</div> : null}
      </div>
    </div>
  );
}
