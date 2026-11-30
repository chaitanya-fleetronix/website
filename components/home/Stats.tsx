"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import type { Stat } from "@/types";

function formatValue(value: number): string {
  return value.toLocaleString("en-IN");
}

/** Number that counts up from zero the first time it scrolls into view. */
function CountUp({ value, suffix, delay = 0 }: { value: number; suffix?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setDisplay(value);
      return;
    }
    // Slow, steady climb: a long duration with a gentle ease so every digit is seen ticking.
    const controls = animate(0, value, {
      duration: 4.5,
      delay,
      ease: [0.33, 0.1, 0.25, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {formatValue(display)}
      {suffix ? <span className="text-rose">{suffix}</span> : null}
    </span>
  );
}

interface StatsProps {
  stats: Stat[];
  heading?: string;
}

/** "Fleetronix is" strip of headline figures. */
export function Stats({ stats, heading = "Fleetronix is" }: StatsProps) {
  return (
    <section className="relative overflow-hidden border-t border-line/60 bg-bg ambient-burgundy py-14 sm:py-16" aria-labelledby="stats-heading">
      <div className="pointer-events-none absolute inset-0 tracking-grid opacity-50" aria-hidden />
      <div className="container-page relative">
        <h2 id="stats-heading" className="text-sm font-medium uppercase tracking-[0.18em] text-rose">
          {heading}
        </h2>
        <Stagger as="dl" stagger={0.18} className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <StaggerItem key={s.id} className="flex flex-col border-l border-line pl-4 sm:pl-5">
              <dt className="order-2 mt-2 text-sm text-fg-2">{s.label}</dt>
              <dd className="order-1 text-[2rem] font-semibold leading-none tracking-[-0.03em] text-fg sm:text-[2.5rem]">
                <CountUp value={s.value} suffix={s.suffix} delay={i * 0.25} />
              </dd>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
