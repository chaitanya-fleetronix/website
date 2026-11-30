import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, IconTile } from "./Card";
import { Icon } from "./Icon";
import type { IconName } from "@/types";

interface FeatureCardProps {
  icon: IconName;
  title: string;
  description: string;
  /** When set the whole card becomes a link. */
  href?: string;
  className?: string;
  align?: "left" | "center";
}

export function FeatureCard({ icon, title, description, href, className, align = "left" }: FeatureCardProps) {
  const body = (
    <>
      <IconTile name={icon} className={align === "center" ? "mx-auto" : undefined} />
      <h3 className="mt-4 text-[1.0625rem] font-semibold leading-snug text-fg">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-fg-2">{description}</p>
      {href ? (
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-rose">
          Learn more
          <Icon name="arrow-right" size={14} />
        </span>
      ) : null}
    </>
  );

  const classes = cn("h-full p-5 sm:p-6", align === "center" && "text-center", className);

  if (href) {
    return (
      <Card interactive className={cn(classes, "focus-within:border-rose/50")}>
        <Link href={href} className="block h-full focus-visible:outline-none">
          {body}
        </Link>
      </Card>
    );
  }
  return <Card className={classes}>{body}</Card>;
}
