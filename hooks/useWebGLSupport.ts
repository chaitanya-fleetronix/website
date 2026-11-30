"use client";

import { useEffect, useState } from "react";

export type WebGLSupport = "unknown" | "supported" | "unsupported";

/**
 * Detects WebGL availability on the client. Also reports "unsupported" on
 * clearly constrained devices (Save-Data, very low core count) so the 3D
 * scene is replaced by the static fallback.
 */
export function useWebGLSupport(): WebGLSupport {
  const [support, setSupport] = useState<WebGLSupport>("unknown");

  useEffect(() => {
    try {
      const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
      const constrained =
        nav.connection?.saveData === true ||
        (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) ||
        (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2);
      if (constrained) {
        setSupport("unsupported");
        return;
      }
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      setSupport(gl ? "supported" : "unsupported");
    } catch {
      setSupport("unsupported");
    }
  }, []);

  return support;
}
