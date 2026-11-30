"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { aboutSectionLinks } from "@/data/site";

/**
 * Sticky in-page navigation for the About page. Highlights the section
 * currently in view; plain anchor links so it works without JavaScript.
 */
export function SectionNav() {
  const [active, setActive] = useState<string>(aboutSectionLinks[0].href);

  useEffect(() => {
    const ids = aboutSectionLinks.map((l) => l.href.slice(1));
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (elements.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.5] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 border-b border-line/60 bg-bg/85 backdrop-blur">
      <div className="container-page">
        <ul className="hide-scrollbar -mx-1 flex snap-x gap-1 overflow-x-auto py-2 [-webkit-overflow-scrolling:touch]">
          {aboutSectionLinks.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href} className="shrink-0 snap-start">
                <a
                  href={l.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "inline-flex h-10 items-center rounded-md px-4 text-sm font-medium transition-[color,background-color,transform] duration-(--duration-base) ease-(--ease-out-soft) active:scale-95",
                    isActive ? "bg-brand-deep/50 text-rose" : "text-fg-2 hover:bg-white/5 hover:text-fg",
                  )}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
