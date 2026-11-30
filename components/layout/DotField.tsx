"use client";

import { useEffect, useRef } from "react";

/** Distance between dots, in CSS pixels. */
const GAP = 28;
/** Dots inside this distance of the pointer are pushed away. */
const RADIUS = 130;
/** Furthest a dot travels from its resting place. */
const PUSH = 24;
const DOT_RADIUS = 1.1;
const REST_ALPHA = 0.14;
const HOT_ALPHA = 0.85;
/** Spring that carries a dot to its target and back home. */
const STIFFNESS = 0.11;
const DAMPING = 0.8;

/**
 * Site-wide backdrop: a grid of small dots that scatter away from the mouse
 * pointer and spring back once it has passed. The dots scroll with the page
 * (drawn on one viewport-sized canvas), sit behind all content and never
 * intercept input. The animation loop only runs while dots are moving; touch
 * devices and visitors who prefer reduced motion get the same grid as a still
 * texture.
 */
export function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const color =
      getComputedStyle(document.documentElement).getPropertyValue("--color-rose").trim() || "#e6a6b1";
    const interactive =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let colX = new Float32Array(0);
    // Per dot: offset x, offset y, velocity x, velocity y.
    let state = new Float32Array(0);
    // The grid belongs to the page, not the screen: rows are numbered from the
    // top of the document and `firstRow` is the one at the top of the viewport.
    let firstRow = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let frame = 0;

    /** Keep each dot's motion attached to its row as rows scroll in and out. */
    const shiftRows = (delta: number) => {
      const stride = cols * 4;
      if (Math.abs(delta) >= rows) {
        state.fill(0);
      } else if (delta > 0) {
        state.copyWithin(0, delta * stride);
        state.fill(0, (rows - delta) * stride);
      } else {
        state.copyWithin(-delta * stride, 0, (rows + delta) * stride);
        state.fill(0, 0, -delta * stride);
      }
    };

    const draw = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const top = Math.floor(scrollY / GAP);
      if (top !== firstRow) {
        shiftRows(top - firstRow);
        firstRow = top;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;

      let moving = false;
      const radiusSq = RADIUS * RADIUS;

      // Resting dots share one path; displaced dots are drawn individually.
      ctx.globalAlpha = REST_ALPHA;
      ctx.beginPath();
      for (let row = 0; row < rows; row++) {
        const by = (firstRow + row + 0.5) * GAP - scrollY;
        const dy = by - pointerY;
        for (let col = 0; col < cols; col++) {
          const bx = colX[col];
          const s = (row * cols + col) * 4;
          const dx = bx - pointerX;
          const distSq = dx * dx + dy * dy;

          let tx = 0;
          let ty = 0;
          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq) || 0.001;
            const falloff = 1 - dist / RADIUS;
            const force = PUSH * falloff * falloff;
            tx = (dx / dist) * force;
            ty = (dy / dist) * force;
          } else if (state[s] === 0 && state[s + 1] === 0) {
            ctx.moveTo(bx + DOT_RADIUS, by);
            ctx.arc(bx, by, DOT_RADIUS, 0, Math.PI * 2);
            continue;
          }

          let vx = (state[s + 2] + (tx - state[s]) * STIFFNESS) * DAMPING;
          let vy = (state[s + 3] + (ty - state[s + 1]) * STIFFNESS) * DAMPING;
          let ox = state[s] + vx;
          let oy = state[s + 1] + vy;

          // Snap home once the spring has all but settled.
          if (tx === 0 && ty === 0 && Math.abs(ox) + Math.abs(oy) + Math.abs(vx) + Math.abs(vy) < 0.05) {
            ox = oy = vx = vy = 0;
          } else {
            moving = true;
          }
          state[s] = ox;
          state[s + 1] = oy;
          state[s + 2] = vx;
          state[s + 3] = vy;
        }
      }
      ctx.fill();

      for (let row = 0; row < rows; row++) {
        const by = (firstRow + row + 0.5) * GAP - scrollY;
        for (let col = 0; col < cols; col++) {
          const s = (row * cols + col) * 4;
          const ox = state[s];
          const oy = state[s + 1];
          if (ox === 0 && oy === 0) continue;
          const heat = Math.min(1, Math.hypot(ox, oy) / (PUSH * 0.6));
          ctx.globalAlpha = REST_ALPHA + (HOT_ALPHA - REST_ALPHA) * heat;
          ctx.beginPath();
          ctx.arc(colX[col] + ox, by + oy, DOT_RADIUS + heat * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (moving) frame = requestAnimationFrame(draw);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.floor(width / GAP) + 1;
      // One spare row so a partly scrolled row is always covered.
      rows = Math.ceil(height / GAP) + 1;
      // Centre the columns so the side margins match.
      const startX = (width - (cols - 1) * GAP) / 2;
      colX = new Float32Array(cols);
      for (let col = 0; col < cols; col++) colX[col] = startX + col * GAP;
      state = new Float32Array(cols * rows * 4);
      firstRow = Math.floor(window.scrollY / GAP);
      schedule();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      schedule();
    };
    const onLeave = () => {
      pointerX = pointerY = -9999;
      schedule();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", schedule, { passive: true });
    if (interactive) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("blur", onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 -z-10 size-full" />;
}
