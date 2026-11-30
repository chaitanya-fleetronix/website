"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Tag =
  | "div"
  | "section"
  | "ul"
  | "ol"
  | "li"
  | "span"
  | "p"
  | "figure"
  | "article"
  | "header"
  | "dl"
  | "dt"
  | "dd";

const container: Variants = {
  hidden: {},
  visible: (stagger: number = 0.15) => ({
    transition: { staggerChildren: stagger, delayChildren: 0.1 },
  }),
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE } },
};

const itemScale: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.15, ease: EASE } },
};

interface StaggerProps {
  children: ReactNode;
  className?: string;
  as?: Tag;
  /** Seconds between each child's entrance. */
  stagger?: number;
  /** "view" animates when scrolled into view; "mount" animates immediately (heroes). */
  trigger?: "view" | "mount";
  /** Extra props forwarded to the element (e.g. aria-label). */
  [key: `aria-${string}`]: string | undefined;
}

/**
 * Wraps a list or grid whose direct <StaggerItem> children enter one after
 * another. Use for card grids, feature lists and hero copy.
 */
export function Stagger({ children, className, as = "div", stagger = 0.15, trigger = "view", ...rest }: StaggerProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }
  const Tag = motion[as];
  const viewProps =
    trigger === "view"
      ? { whileInView: "visible" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } }
      : { animate: "visible" as const };
  return (
    <Tag className={className} variants={container} custom={stagger} initial="hidden" {...viewProps} {...rest}>
      {children}
    </Tag>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: Tag;
  /** "scale" adds a subtle zoom for cards and tiles. */
  effect?: "rise" | "scale";
}

export function StaggerItem({ children, className, as = "div", effect = "rise" }: StaggerItemProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  const Tag = motion[as];
  return (
    <Tag className={className} variants={effect === "scale" ? itemScale : item}>
      {children}
    </Tag>
  );
}

interface FadeInProps {
  children: ReactNode;
  className?: string;
  as?: Tag;
  delay?: number;
  /** Direction the content travels from. */
  from?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  /** Animate on mount (default) or when scrolled into view. */
  trigger?: "mount" | "view";
  duration?: number;
}

const offsets = {
  up: (d: number) => ({ y: d }),
  down: (d: number) => ({ y: -d }),
  left: (d: number) => ({ x: d }),
  right: (d: number) => ({ x: -d }),
  none: () => ({}),
};

/** Single element entrance. Use for hero copy, images and standalone blocks. */
export function FadeIn({
  children,
  className,
  as = "div",
  delay = 0,
  from = "up",
  distance = 20,
  trigger = "mount",
  duration = 0.9,
}: FadeInProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  const Tag = motion[as];
  const hidden = { opacity: 0, ...offsets[from](distance) };
  const visible = { opacity: 1, x: 0, y: 0 };
  const viewProps =
    trigger === "view"
      ? { whileInView: visible, viewport: { once: true, margin: "0px 0px -10% 0px" } }
      : { animate: visible };
  return (
    <Tag className={className} initial={hidden} {...viewProps} transition={{ duration, delay, ease: EASE }}>
      {children}
    </Tag>
  );
}
