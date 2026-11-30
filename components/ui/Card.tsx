import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import type { IconName } from "@/types";

type Surface = "card" | "elevated" | "glass" | "outline";

const surfaces: Record<Surface, string> = {
  card: "bg-card border border-line shadow-(--shadow-card)",
  elevated: "bg-elevated border border-line shadow-(--shadow-elevated)",
  glass: "glass shadow-(--shadow-card)",
  outline: "bg-transparent border border-line",
};

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  surface?: Surface;
  /** Adds a soft rose edge light on the top border. */
  edge?: boolean;
  /** Enables a hover state; use only for cards that are links or contain a primary action. */
  interactive?: boolean;
  children: ReactNode;
}

export function Card({ surface = "card", edge = false, interactive = false, className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg",
        surfaces[surface],
        edge && "edge-light",
        interactive &&
          "transition-[border-color,box-shadow,transform] duration-(--duration-base) ease-(--ease-out-soft) hover:border-rose/40 hover:shadow-(--shadow-glow) motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.985]",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

interface IconTileProps {
  name: IconName;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const tileSizes = {
  sm: "size-9 rounded-sm [&>svg]:size-[18px]",
  md: "size-11 rounded-md [&>svg]:size-[22px]",
  lg: "size-14 rounded-md [&>svg]:size-7",
};

/** Consistent icon badge used across feature, team and step cards. */
export function IconTile({ name, size = "md", className }: IconTileProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center border border-brand/40 bg-brand-deep/40 text-rose",
        tileSizes[size],
        className,
      )}
    >
      <Icon name={name} />
    </span>
  );
}
