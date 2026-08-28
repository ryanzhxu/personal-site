"use client";

import { useEffect, useRef } from "react";
import { CANVAS, DIAGRAM } from "@/lib/motion-constants";
import type { Diagram, DiagramEdge, DiagramNode } from "@/content/project-diagrams";

/** `#rrggbb` -> `rgba(r,g,b,a)`. Passes non-hex values straight through. */
function hexToRgba(hex: string, alpha: number): string {
  if (hex.charAt(0) !== "#") return hex;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** The same dot grid as the hero, at a smaller gap, so the box reads as ours. */
function drawField(ctx: CanvasRenderingContext2D, w: number, h: number, rgb: string) {
  const { fieldGap, fieldRadius, fieldAlpha } = DIAGRAM;
  ctx.fillStyle = `rgba(${rgb}, ${fieldAlpha})`;
  for (let x = fieldGap / 2; x < w; x += fieldGap) {
    for (let y = fieldGap / 2; y < h; y += fieldGap) {
      ctx.beginPath();
      ctx.arc(x, y, fieldRadius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawEdge(
  ctx: CanvasRenderingContext2D,
  a: { x: number; y: number },
  b: { x: number; y: number },
  kind: DiagramEdge["kind"],
  ink: string,
) {
  ctx.beginPath();
  ctx.setLineDash(kind === "dashed" ? DIAGRAM.dash : []);
  ctx.strokeStyle = hexToRgba(
    ink,
    kind === "faint" ? DIAGRAM.edgeFaintAlpha : DIAGRAM.edgeAlpha,
  );
  ctx.lineWidth = 1;

  const dx = b.x - a.x;
  const dy = b.y - a.y;
  // Curve only when the run is diagonal. A near-straight bezier looks like a
  // wobbly line, so those are drawn as plain segments.
  if (Math.abs(dy) > DIAGRAM.curveThreshold && Math.abs(dx) > DIAGRAM.curveThreshold) {
    ctx.moveTo(a.x, a.y);
    ctx.bezierCurveTo(a.x + dx * 0.5, a.y, b.x - dx * 0.5, b.y, b.x, b.y);
  } else {
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
  }
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawNode(
  ctx: CanvasRenderingContext2D,
  node: { x: number; y: number; kind: DiagramNode["kind"] },
  accent: string,
  ink: string,
) {
  const { x, y, kind } = node;

  if (kind === "dot") {
    ctx.beginPath();
    ctx.arc(x, y, DIAGRAM.dotRadius, 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(ink, DIAGRAM.dotAlpha);
    ctx.fill();
    return;
  }

  if (kind === "gate") {
    const s = DIAGRAM.gateSize;
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.lineTo(x + s, y);
    ctx.lineTo(x, y + s);
    ctx.lineTo(x - s, y);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(accent, DIAGRAM.accentFillAlpha);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = DIAGRAM.accentLineWidth;
    ctx.stroke();
    return;
  }

  const isAccent = kind === "accent";
  const { boxWidth: bw, boxHeight: bh, boxRadius: r } = DIAGRAM;
  ctx.beginPath();
  ctx.moveTo(x - bw / 2 + r, y - bh / 2);
  ctx.arcTo(x + bw / 2, y - bh / 2, x + bw / 2, y + bh / 2, r);
  ctx.arcTo(x + bw / 2, y + bh / 2, x - bw / 2, y + bh / 2, r);
  ctx.arcTo(x - bw / 2, y + bh / 2, x - bw / 2, y - bh / 2, r);
  ctx.arcTo(x - bw / 2, y - bh / 2, x + bw / 2, y - bh / 2, r);
  ctx.closePath();

  if (isAccent) {
    ctx.fillStyle = hexToRgba(accent, DIAGRAM.accentFillAlpha);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = DIAGRAM.accentLineWidth;
  } else {
    ctx.strokeStyle = hexToRgba(ink, DIAGRAM.boxAlpha);
    ctx.lineWidth = 1.1;
  }
  ctx.stroke();
}

/**
 * A project's flow diagram, for cards with no publishable screenshot.
 *
 * Occupies the same 16:9 box as `ProjectPreview`, so a card with a diagram and
 * a card with a screenshot are the same shape in the grid.
 *
 * Static — it paints once and then only on theme or size change, so there is
 * no rAF loop and nothing for reduced-motion to opt out of.
 */
export function ProjectDiagram({ diagram }: { diagram: Diagram }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const host = canvas.parentElement ?? canvas;
    let width = 0;
    let height = 0;

    // Colours come from CSS, never hardcoded, exactly as the hero canvas does:
    // both the accent and the ink differ between the two themes.
    let accent: string = DIAGRAM.fallbackAccent;
    let inkRgb: string = DIAGRAM.fallbackInkRgb;
    let ink: string = DIAGRAM.fallbackInk;
    const readTheme = () => {
      const style = getComputedStyle(host);
      accent = style.getPropertyValue("--accent").trim() || accent;
      inkRgb = style.getPropertyValue("--dot-rgb").trim() || inkRgb;
      ink = style.getPropertyValue("--color-foreground").trim() || ink;
    };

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
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);
      drawField(ctx, width, height, inkRgb);

      const points = diagram.nodes.map((node) => ({
        x: node.x * width,
        y: node.y * height,
        kind: node.kind,
      }));

      // Edges first, so a node always sits on top of the line reaching it.
      for (const edge of diagram.edges) {
        drawEdge(ctx, points[edge.from], points[edge.to], edge.kind, ink);
      }
      for (const point of points) {
        drawNode(ctx, point, accent, ink);
      }
    };

    const repaint = () => {
      readTheme();
      resize();
      paint();
    };

    // Paint on approach, not on load.
    //
    // Five canvases all painting during hydration pushed LCP from 1.6s to
    // 2.8s, because the main thread was busy drawing cards that were still
    // far below the fold. `rootMargin` starts the work a screen early, so a
    // card is always already drawn by the time it is scrolled to — the
    // deferral is invisible, it just stops competing with first paint.
    //
    // Once painted the observer is done: this is a static drawing, so there
    // is nothing to repeat on re-entry.
    let painted = false;
    const approach = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        painted = true;
        approach.disconnect();
        repaint();
      },
      { rootMargin: DIAGRAM.paintMargin },
    );
    approach.observe(host);

    // The toggle stamps data-theme on <html>.
    const onChange = () => {
      if (painted) repaint();
    };

    const themeObserver = new MutationObserver(onChange);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Unlike the hero canvas, this one is not redrawn every frame, so an OS
    // theme change with no data-theme stamp would otherwise leave it painted
    // in the previous theme's colours until something else forced a repaint.
    const media = window.matchMedia("(prefers-color-scheme: light)");
    media.addEventListener("change", onChange);

    const resizeObserver = new ResizeObserver(onChange);
    resizeObserver.observe(host);

    return () => {
      approach.disconnect();
      themeObserver.disconnect();
      media.removeEventListener("change", onChange);
      resizeObserver.disconnect();
    };
  }, [diagram]);

  return (
    // No background fill, unlike ProjectPreview. That box uses bg-black/20 as a
    // placeholder behind an opaque image; a diagram is mostly transparent, so
    // the same fill reads as a grey slab on the light card. The hairline border
    // and the dot field are enough to define the area in both themes.
    <div className="relative aspect-video overflow-hidden rounded-lg border border-hairline">
      {/* Decorative: the card's title and blurb already carry the meaning. */}
      <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full" />
    </div>
  );
}
