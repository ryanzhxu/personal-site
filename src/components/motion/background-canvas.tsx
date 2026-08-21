"use client";

import { useEffect, useRef } from "react";
import { CANVAS, DOTS, RADAR } from "@/lib/motion-constants";
import { useMotionPreference } from "./use-motion-preference";

/** `#rrggbb` -> `rgba(r,g,b,a)`. Passes non-hex values straight through. */
function hexToRgba(hex: string, alpha: number): string {
  if (hex.charAt(0) !== "#") return hex;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** Dot grid that brightens and swells toward the pointer. */
function drawDots(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  mx: number,
  my: number,
  rgb: string,
) {
  const { gap, baseRadius, radiusBoost, influenceRadius, baseAlpha, alphaBoost } =
    DOTS;
  for (let x = gap / 2; x < w; x += gap) {
    for (let y = gap / 2; y < h; y += gap) {
      const d = Math.hypot(x - mx, y - my);
      const boost = Math.max(0, 1 - d / influenceRadius);
      ctx.beginPath();
      ctx.arc(x, y, baseRadius + boost * radiusBoost, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${baseAlpha + boost * alphaBoost})`;
      ctx.fill();
    }
  }
}

/** GPS-style scanning sweep in the upper right. */
function drawRadar(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  accent: string,
) {
  const cx = w * RADAR.centerXFactor;
  const cy = h * RADAR.centerYFactor;
  const maxR = Math.min(w, h) * RADAR.maxRadiusFactor;

  for (let i = 1; i <= RADAR.rings; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, (maxR / RADAR.rings) * i, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba(accent, RADAR.ringAlpha);
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  const angle = (t * RADAR.sweepSpeed) % (Math.PI * 2);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, maxR, angle, angle + RADAR.sweepArc);
  ctx.closePath();
  ctx.fillStyle = hexToRgba(accent, RADAR.sweepAlpha);
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(cx, cy - maxR);
  ctx.lineTo(cx, cy + maxR);
  ctx.moveTo(cx - maxR, cy);
  ctx.lineTo(cx + maxR, cy);
  ctx.strokeStyle = hexToRgba(accent, RADAR.crosshairAlpha);
  ctx.stroke();
}

/**
 * The Signal background: a cursor-reactive dot grid with a rotating radar
 * sweep over it. Fills its nearest positioned ancestor, so the parent needs
 * `position: relative`.
 *
 * The animation loop is paused whenever the canvas scrolls off screen, and
 * reduced-motion gets one static frame instead of a loop.
 */
export function BackgroundCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const preference = useMotionPreference();
  const reduceMotion = preference?.reduceMotion ?? false;

  useEffect(() => {
    // Wait until the media queries have actually been read.
    if (!preference) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const host = canvas.parentElement ?? canvas;
    let raf: number | null = null;
    let active = false;
    let t = 0;
    let width = 0;
    let height = 0;
    let mx = CANVAS.pointerOffscreen;
    let my = CANVAS.pointerOffscreen;

    // Colours come from CSS, never hardcoded, and are re-read on every theme
    // change rather than once: both the accent and the dot colour differ
    // between light and dark, and a fixed light dot triple would be invisible
    // on the light ground.
    let accent = "#e8703c";
    let dotRgb: string = DOTS.fallbackRgb;
    const readTheme = () => {
      const style = getComputedStyle(host);
      accent = style.getPropertyValue("--accent").trim() || accent;
      dotRgb = style.getPropertyValue("--dot-rgb").trim() || DOTS.fallbackRgb;
    };
    readTheme();

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, CANVAS.maxDevicePixelRatio);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      drawDots(ctx, width, height, mx, my, dotRgb);
      drawRadar(ctx, width, height, t, accent);
    };

    const draw = () => {
      paint();
      t += 1;
      raf = active && !reduceMotion ? requestAnimationFrame(draw) : null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      mx = CANVAS.pointerOffscreen;
      my = CANVAS.pointerOffscreen;
    };

    resize();

    // The toggle flips data-theme on <html>; repaint so the canvas follows.
    const themeObserver = new MutationObserver(() => {
      readTheme();
      if (!active || reduceMotion) paint();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Redraw on container resize, not just window resize — the hero's height
    // changes with its own content reflow, which a window listener misses.
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!active || reduceMotion) paint();
    });
    resizeObserver.observe(host);

    const visibility = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          active = entry.isIntersecting;
          if (active && !reduceMotion) {
            if (raf === null) draw();
          } else if (raf !== null) {
            cancelAnimationFrame(raf);
            raf = null;
          }
        }
      },
      { threshold: CANVAS.visibilityThreshold },
    );
    visibility.observe(host);

    if (reduceMotion) {
      paint();
    } else {
      host.addEventListener("pointermove", onPointerMove);
      host.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      if (raf !== null) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibility.disconnect();
      themeObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [preference, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
