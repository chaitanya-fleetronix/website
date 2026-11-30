import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/motion";

interface PageHeroProps {
  kicker?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  /** Optional backdrop image: full-bleed on the right on wide screens, a dimmed backdrop on small ones. */
  image?: { src: string; alt: string };
  /** Content rendered beside the copy instead of an image (e.g. a form). */
  aside?: ReactNode;
  className?: string;
  children?: ReactNode;
}

/** Shared page opener for the inner pages. Copy enters line by line on load. */
export function PageHero({ kicker, title, description, actions, image, aside, className, children }: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden border-b border-line/60 bg-bg ambient-burgundy", className)}>
      {image ? (
        <FadeIn
          from="none"
          duration={1.3}
          className="pointer-events-none absolute inset-0 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[52%]"
        >
          <div className="absolute inset-0" aria-hidden>
            <Image
              src={image.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              priority
              className="object-cover object-center opacity-40 lg:opacity-90"
            />
            {/* Small screens: heavy vertical fade so the copy stays legible over the image. */}
            <div className="absolute inset-0 bg-gradient-to-b from-bg/90 via-bg/75 to-bg lg:hidden" />
            {/* Wide screens: fade the image into the page on its left edge. */}
            <div className="absolute inset-0 hidden bg-gradient-to-r from-bg via-bg/40 to-transparent lg:block" />
            <div className="absolute inset-0 hidden bg-gradient-to-t from-bg/80 via-transparent to-bg/30 lg:block" />
          </div>
        </FadeIn>
      ) : null}

      <div
        className={cn(
          "container-page relative grid gap-10 py-14 sm:py-20 lg:py-24",
          aside ? "lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-14" : "lg:grid-cols-[minmax(0,34rem)_1fr]",
        )}
      >
        <Stagger trigger="mount" stagger={0.15}>
          {kicker ? (
            <StaggerItem as="p" className="mb-4 text-sm font-medium text-rose">
              {kicker}
            </StaggerItem>
          ) : null}
          <StaggerItem>
            <h1 className="text-h1 font-semibold text-fg">{title}</h1>
          </StaggerItem>
          {description ? (
            <StaggerItem>
              <p className="mt-5 max-w-xl text-lead text-fg-2">{description}</p>
            </StaggerItem>
          ) : null}
          {actions ? (
            <StaggerItem className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:w-full sm:[&>a]:w-auto">
              {actions}
            </StaggerItem>
          ) : null}
          {children}
        </Stagger>
        {aside ? (
          <FadeIn delay={0.35} from="up" distance={24} className="min-w-0">
            {aside}
          </FadeIn>
        ) : null}
      </div>
    </section>
  );
}
