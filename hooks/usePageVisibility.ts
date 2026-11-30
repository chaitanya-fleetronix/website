"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * True only while the browser tab is visible AND the referenced element is
 * within the viewport. Used to pause the 3D render loop when it is not seen.
 */
export function usePageVisibility(ref: RefObject<Element | null>): boolean {
  const [tabVisible, setTabVisible] = useState(true);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    function onVisibility() {
      setTabVisible(document.visibilityState === "visible");
    }
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return tabVisible && inView;
}
