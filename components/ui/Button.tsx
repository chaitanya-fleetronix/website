import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "btn-press group/btn relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-md font-medium whitespace-nowrap select-none transition-[background-color,border-color,color,box-shadow,transform] duration-(--duration-fast) ease-(--ease-out-soft) disabled:cursor-not-allowed disabled:opacity-60 motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary:
    "btn-shine bg-brand text-fg shadow-[0_1px_0_0_rgb(255_255_255_/_0.12)_inset] hover:bg-brand-hover hover:shadow-(--shadow-glow) disabled:bg-disabled disabled:text-fg-muted disabled:shadow-none",
  secondary:
    "border border-line-input/70 bg-transparent text-fg hover:border-rose/70 hover:bg-white/[0.03] disabled:border-line disabled:text-fg-muted",
  ghost: "bg-transparent text-rose hover:bg-white/[0.04]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-12 px-6 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };

type ButtonAsLink = CommonProps & { href: string; target?: string; rel?: string; "aria-label"?: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", arrow = false, className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {children}
      {arrow ? (
        <Icon
          name="arrow-right"
          size={16}
          className="-mr-0.5 transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover/btn:translate-x-0.5"
        />
      ) : null}
    </>
  );

  if (props.href !== undefined) {
    const { href, target, rel, "aria-label": ariaLabel } = props;
    return (
      <Link href={href} target={target} rel={rel} aria-label={ariaLabel} className={classes}>
        {content}
      </Link>
    );
  }

  const { variant: _v, size: _s, arrow: _a, className: _c, children: _ch, type = "button", ...rest } = props;
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}

interface TextLinkProps {
  href: string;
  children: ReactNode;
  arrow?: boolean;
  className?: string;
}

/** Rose-coloured inline link for dark surfaces. */
export function TextLink({ href, children, arrow = false, className }: TextLinkProps) {
  return (
    <Link href={href} className={cn("text-link group/link inline-flex items-center gap-1.5 text-sm font-medium", className)}>
      {children}
      {arrow ? (
        <Icon
          name="arrow-right"
          size={14}
          className="transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover/link:translate-x-1"
        />
      ) : null}
    </Link>
  );
}
