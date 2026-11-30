"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface LegalTableOfContentsProps {
  sections: { id: string; label: string }[];
}

/**
 * Sticky "On this page" list for long legal documents. Highlights the section
 * currently in view; plain anchor links so it works without JavaScript.
 * Collapses to a horizontal scroller on small screens.
 */
export function LegalTableOfContents({ sections }: LegalTableOfContentsProps) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    if (elements.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 1] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="On this page" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
      <p className="text-sm font-semibold text-fg">On this page</p>
      <ul className="hide-scrollbar mt-3 -mx-1 flex snap-x gap-1 overflow-x-auto pb-1 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:border-l lg:border-line lg:pb-0">
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id} className="shrink-0 snap-start lg:shrink">
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "inline-flex h-9 items-center whitespace-nowrap rounded-md px-3 text-sm transition-[color,background-color,border-color] duration-(--duration-base) ease-(--ease-out-soft) lg:-ml-px lg:h-auto lg:whitespace-normal lg:rounded-none lg:border-l-2 lg:py-1.5 lg:pl-4",
                  isActive
                    ? "bg-brand-deep/50 text-rose lg:border-brand lg:bg-transparent"
                    : "text-fg-2 hover:bg-white/5 hover:text-fg lg:border-transparent lg:hover:bg-transparent",
                )}
              >
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
