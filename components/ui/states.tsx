import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import { Button } from "./Button";

/** Shimmer-free skeleton: a quiet placeholder block that reserves layout. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-md bg-elevated", className)} />;
}

export function Spinner({ className, label = "Loading" }: { className?: string; label?: string }) {
  return (
    <span role="status" aria-label={label} className={cn("inline-flex", className)}>
      <svg viewBox="0 0 24 24" className="size-5 motion-safe:animate-spin" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
        <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}

interface StateProps {
  title: string;
  description?: string;
  action?: { label: string; href?: string; onClick?: () => void };
  className?: string;
  children?: ReactNode;
}

export function EmptyState({ title, description, action, className, children }: StateProps) {
  return (
    <div className={cn("rounded-lg border border-dashed border-line-input/60 p-8 text-center", className)}>
      <span className="mx-auto inline-flex size-11 items-center justify-center rounded-md border border-line bg-card text-fg-muted">
        <Icon name="info" size={22} />
      </span>
      <p className="mt-4 font-semibold text-fg">{title}</p>
      {description ? <p className="mx-auto mt-1 max-w-md text-sm text-fg-2">{description}</p> : null}
      {children}
      {action ? (
        <div className="mt-5">
          {action.href ? (
            <Button variant="secondary" size="sm" href={action.href}>
              {action.label}
            </Button>
          ) : (
            <Button variant="secondary" size="sm" onClick={action.onClick}>
              {action.label}
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}

export function ErrorState({ title, description, action, className }: StateProps) {
  return (
    <div role="alert" className={cn("rounded-lg border border-brand/60 bg-card p-8 text-center", className)}>
      <span className="mx-auto inline-flex size-11 items-center justify-center rounded-md border border-brand/50 bg-brand-deep/40 text-rose">
        <Icon name="alert" size={22} />
      </span>
      <p className="mt-4 font-semibold text-fg">{title}</p>
      {description ? <p className="mx-auto mt-1 max-w-md text-sm text-fg-2">{description}</p> : null}
      {action ? (
        <div className="mt-5">
          {action.href ? (
            <Button size="sm" href={action.href}>
              {action.label}
            </Button>
          ) : (
            <Button size="sm" onClick={action.onClick}>
              {action.label}
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}
