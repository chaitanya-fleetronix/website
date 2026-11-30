"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { demoCta, navItems } from "@/data/site";
import { Logo } from "./Logo";
import { ScrollProgress } from "./ScrollProgress";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const reduceMotion = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu when the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Solidify the bar once the page has scrolled past the top.
  useEffect(() => {
    let frame = 0;
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Escape closes the menu and returns focus to the toggle; lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40">
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only-focusable fixed left-4 top-4 z-50 rounded-md bg-brand px-4 py-2 text-sm font-medium text-fg"
      >
        Skip to content
      </a>
      <div
        className={cn(
          "glass border-x-0 border-t-0 border-b transition-[border-color,box-shadow,background-color] duration-(--duration-slow) ease-(--ease-out-soft)",
          scrolled || open ? "border-line/90 shadow-[0_12px_32px_-16px_rgb(0_0_0_/_0.8)]" : "border-line/40",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative inline-flex h-10 items-center rounded-md px-3.5 text-sm font-medium transition-colors duration-(--duration-fast)",
                        active ? "text-rose" : "text-fg-2 hover:text-fg",
                      )}
                    >
                      {item.label}
                      {/* Hover hint: soft underline that grows from the centre. */}
                      {!active ? (
                        <span
                          aria-hidden
                          className="absolute inset-x-3.5 -bottom-[13px] h-0.5 origin-center scale-x-0 rounded-full bg-fg-muted/60 transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover:scale-x-100"
                        />
                      ) : null}
                      {/* Active indicator slides between links on page change. */}
                      {active ? (
                        <motion.span
                          aria-hidden
                          layoutId="nav-active"
                          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 34 }}
                          className="absolute inset-x-3.5 -bottom-[13px] h-0.5 rounded-full bg-brand"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button href={demoCta.href} size="sm" className="hidden sm:inline-flex">
              {demoCta.label}
            </Button>
            <button
              ref={toggleRef}
              type="button"
              className="relative inline-flex size-11 items-center justify-center rounded-md text-fg-2 transition-colors duration-(--duration-fast) hover:bg-white/5 hover:text-fg active:bg-white/10 md:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={open ? "close" : "menu"}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="inline-flex"
                >
                  <Icon name={open ? "close" : "menu"} size={22} />
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            {/* Backdrop: dims and blurs the page, closes the menu on tap. */}
            <motion.button
              key="mobile-backdrop"
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 top-16 z-[-1] bg-bg/70 backdrop-blur-sm md:hidden"
            />
            <motion.div
              id={menuId}
              key="mobile-menu"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: EASE }}
              className="glass absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-x-0 border-t-0 border-b border-line/70 shadow-(--shadow-elevated) md:hidden"
            >
              <nav aria-label="Mobile" className="container-page py-3">
                <motion.ul
                  className="flex flex-col"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.08, delayChildren: 0.06 } },
                  }}
                >
                  {navItems.map((item) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <motion.li
                        key={item.href}
                        variants={{
                          hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 },
                          visible: { opacity: 1, x: 0, transition: { duration: 0.42, ease: EASE } },
                        }}
                      >
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex h-12 items-center justify-between rounded-md px-3 text-base font-medium transition-colors duration-(--duration-fast) active:bg-white/10",
                            active ? "bg-brand-deep/40 text-rose" : "text-fg hover:bg-white/5",
                          )}
                        >
                          {item.label}
                          <span className={cn("text-fg-muted", active && "text-rose")}>
                            <Icon name="arrow-right" size={16} />
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                  <motion.li
                    className="mt-2 border-t border-line pt-3"
                    variants={{
                      hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: EASE } },
                    }}
                  >
                    <Button href={demoCta.href} className="w-full">
                      {demoCta.label}
                    </Button>
                  </motion.li>
                </motion.ul>
              </nav>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
