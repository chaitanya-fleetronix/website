"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Page transition: on every route change the new page fades in and settles
 * upward a few pixels. Content renders immediately (nothing is delayed), and
 * visitors who prefer reduced motion get an instant swap.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        // Clear the leftover filter/transform so fixed-position descendants
        // (dialogs) are positioned against the viewport again.
        const el = ref.current;
        if (!el) return;
        el.style.filter = "";
        el.style.transform = "";
        el.style.willChange = "auto";
      }}
    >
      {children}
    </motion.div>
  );
}
