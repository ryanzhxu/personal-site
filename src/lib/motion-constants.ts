/**
 * Every tuned numeric constant for the Signal motion system, in one place.
 *
 * These are ported verbatim from the interactive prototype that was reviewed
 * and approved — they are not defaults to be re-guessed. The cursor, magnetic
 * buttons, and background canvas all import from here so the same value is
 * never re-declared (and quietly drifted) in three files.
 */

/**
 * Two-part cursor: an exact-tracking dot, plus a ring that trails the pointer
 * and snaps onto interactive elements.
 */
export const CURSOR = {
  /** Per-frame easing toward the pointer while free. Lower trails further. */
  ringLerp: 0.15,
  /** Faster easing while locked, so the snap reads as decisive, not floaty. */
  snapLerp: 0.3,
  dotSize: 6,
  ringSize: 34,
  /** Breathing room added around a snapped element's bounds, in px. */
  snapPadding: 8,
} as const;

/** Proximity pull on CTAs. */
export const MAGNETIC = {
  /** Activation radius = max(width, height) * this. */
  radiusFactor: 1.6,
  /** Fraction of the pointer offset the element travels at full strength. */
  pullFactor: 0.35,
} as const;

/** Cursor-reactive dot grid. */
export const DOTS = {
  gap: 36,
  baseRadius: 1.1,
  /** Added to baseRadius at the pointer, tapering to 0 at influenceRadius. */
  radiusBoost: 1.8,
  influenceRadius: 180,
  baseAlpha: 0.08,
  alphaBoost: 0.5,
  /**
   * Fallback only. The live value is read from the --dot-rgb CSS custom
   * property so the grid follows the theme — light dots on the dark ground,
   * dark dots on the light one. A hardcoded light triple is invisible on a
   * light background.
   */
  fallbackRgb: "243, 241, 234",
} as const;

/** GPS-style scanning sweep, upper right. */
export const RADAR = {
  centerXFactor: 0.82,
  centerYFactor: 0.35,
  /** maxRadius = min(width, height) * this. */
  maxRadiusFactor: 0.4,
  rings: 3,
  ringAlpha: 0.15,
  /** Radians per frame. */
  sweepSpeed: 0.02,
  /** Angular width of the sweep wedge, in radians. */
  sweepArc: 0.5,
  sweepAlpha: 0.12,
  crosshairAlpha: 0.08,
} as const;

/** Shared canvas plumbing. */
export const CANVAS = {
  /** Retina cap — past 2x the cost is real and the gain is not visible. */
  maxDevicePixelRatio: 2,
  /** Pause the rAF loop once this little of the canvas remains on screen. */
  visibilityThreshold: 0.05,
  /** Sentinel meaning "pointer is not over the canvas". */
  pointerOffscreen: -9999,
} as const;

/** Scroll-triggered entrance. */
export const REVEAL = {
  offsetY: 24,
  duration: 0.6,
  /** Seconds added per sibling index, for the stagger. */
  staggerStep: 0.08,
  /** Fraction visible before firing. */
  viewportAmount: 0.2,
} as const;

/**
 * Flow diagrams on project cards that have no publishable screenshot.
 * Sized for the card's 16:9 box at roughly 346px wide, which is what the
 * three-column grid gives at desktop.
 */
export const DIAGRAM = {
  /** Backdrop dot grid. Tighter than the hero's, since the box is small. */
  fieldGap: 13,
  fieldRadius: 0.9,
  fieldAlpha: 0.055,

  boxWidth: 26,
  boxHeight: 15,
  boxRadius: 3.5,
  boxAlpha: 0.5,

  gateSize: 8.5,
  dotRadius: 2.6,
  dotAlpha: 0.45,

  accentFillAlpha: 0.15,
  accentLineWidth: 1.5,

  edgeAlpha: 0.34,
  edgeFaintAlpha: 0.16,
  dash: [3, 3],
  /** Below this px delta on either axis, draw a straight line, not a curve. */
  curveThreshold: 4,

  /** How early to draw, relative to the viewport. One screen of warning. */
  paintMargin: "100% 0px",

  /** Fallbacks only; the live values are read from CSS. */
  fallbackAccent: "#e8703c",
  fallbackInk: "#f3f1ea",
  fallbackInkRgb: "243, 241, 234",
} as const;

/** Hover-to-preview clips on project cards. */
export const CLIP = {
  /**
   * How long a pointer must rest on a card before its clip loads. Guards
   * against a pointer crossing the grid pulling every video down at once.
   */
  hoverIntentMs: 180,
} as const;
