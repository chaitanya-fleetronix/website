"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { usePageVisibility } from "@/hooks/usePageVisibility";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => null });

interface HeroSceneLoaderProps {
  className?: string;
}

/**
 * Mounts the 3D scene only when WebGL is available and the device is not
 * constrained. The truck photograph is always rendered underneath so the hero
 * has a complete static fallback and no layout shift. The backdrop drifts
 * slightly slower than the page (parallax) as the visitor scrolls away.
 */
export function HeroSceneLoader({ className }: HeroSceneLoaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const support = useWebGLSupport();
  const visible = usePageVisibility(ref);
  const reducedMotion = useReducedMotion() ?? false;

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 140]);
  const opacity = useTransform(scrollY, [0, 700], [1, 0.55]);

  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden>
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={reducedMotion ? undefined : { y, opacity }}
      >
        <Image
          src="/images/hero-truck.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-[1.12] object-cover object-[70%_center]"
        />
      </motion.div>
      {/* Darkening and brand light so text stays dominant */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/50" />
      <div className="absolute inset-0 ambient-burgundy opacity-80" />

      {support === "supported" ? (
        <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
          <HeroScene active={visible} reducedMotion={reducedMotion} />
        </div>
      ) : null}
    </div>
  );
}
