/**
 * Flow diagrams for the project cards that have no publishable screenshot.
 *
 * Four of these six are private tools, one is a headless worker, and one
 * (robofolio) is an autonomous trading system with no safe UI to show, so
 * there is no honest still to capture for any of them. A diagram shows how
 * the system is arranged without inventing a UI that does not exist.
 *
 * WHY NOT DERIVED FROM `stack`: the obvious approach — generate the picture
 * from each project's declared technologies — collapses. ai-learning-inbox,
 * personal-finance-hub, and position-lens all declare exactly
 * `TypeScript, Cloudflare Workers`, so three of the six cards would come out
 * near-identical. These are hand-placed from each system's SHAPE instead: what
 * it does to data on the way through. That is what actually differs.
 *
 * Each spec names one accent node — the mechanism that makes the tool worth
 * describing. Everything else is hairline weight.
 *
 * Coordinates are fractions of the box (0-1), origin top-left. Hand-placed on
 * purpose: six diagrams is far too few to justify a layout engine, and an
 * automatic one looked worse at this size.
 *
 * These are decorative. The card's title and blurb carry the meaning, so the
 * canvas is aria-hidden and nothing here is translated.
 */

/** Plain box, the accent box, a decision diamond, or a bare terminal dot. */
export type NodeKind = "box" | "accent" | "gate" | "dot";

/** Solid = the normal path. Dashed = conditional. Faint = the path not taken. */
export type EdgeKind = "solid" | "dashed" | "faint";

export type DiagramNode = { x: number; y: number; kind: NodeKind };
export type DiagramEdge = { from: number; to: number; kind: EdgeKind };
export type Diagram = { nodes: DiagramNode[]; edges: DiagramEdge[] };

const n = (x: number, y: number, kind: NodeKind): DiagramNode => ({ x, y, kind });
const e = (from: number, to: number, kind: EdgeKind = "solid"): DiagramEdge => ({
  from,
  to,
  kind,
});

export const projectDiagrams: Record<string, Diagram> = {
  /**
   * Many sources fan in, every item passes one summarising step, and what
   * comes out is an ordered queue. The accent is the summariser: the thing
   * that turns a feed into something reviewable.
   */
  "ai-learning-inbox": {
    nodes: [
      n(0.1, 0.24, "dot"),
      n(0.1, 0.5, "dot"),
      n(0.1, 0.76, "dot"),
      n(0.34, 0.5, "box"),
      n(0.56, 0.5, "accent"),
      n(0.8, 0.28, "box"),
      n(0.8, 0.5, "box"),
      n(0.8, 0.72, "box"),
    ],
    edges: [e(0, 3), e(1, 3), e(2, 3), e(3, 4), e(4, 5), e(4, 6), e(4, 7)],
  },

  /**
   * The gate sits BEFORE the scorer, and rejected rows drop out rather than
   * being ranked. That ordering is the product decision, so it is the picture.
   */
  "career-intel": {
    nodes: [
      n(0.12, 0.42, "box"),
      n(0.36, 0.42, "gate"),
      n(0.6, 0.42, "box"),
      n(0.84, 0.42, "accent"),
      n(0.36, 0.8, "dot"),
      n(0.5, 0.86, "dot"),
    ],
    edges: [e(0, 1), e(1, 2), e(2, 3), e(1, 4, "dashed"), e(4, 5, "faint")],
  },

  /** Owned above, owed below, converging on one net position. */
  "personal-finance-hub": {
    nodes: [
      n(0.13, 0.24, "box"),
      n(0.13, 0.44, "box"),
      n(0.13, 0.7, "box"),
      n(0.13, 0.88, "box"),
      n(0.45, 0.34, "box"),
      n(0.45, 0.79, "box"),
      n(0.74, 0.56, "accent"),
    ],
    edges: [e(0, 4), e(1, 4), e(2, 5), e(3, 5), e(4, 6), e(5, 6)],
  },

  /**
   * A linear pass from snapshot to report, with one conditional excursion for
   * outside research that most positions never take — hence the dashed branch.
   */
  "position-lens": {
    nodes: [
      n(0.11, 0.6, "box"),
      n(0.34, 0.6, "box"),
      n(0.56, 0.6, "gate"),
      n(0.82, 0.6, "accent"),
      n(0.56, 0.22, "box"),
    ],
    edges: [e(0, 1), e(1, 2), e(2, 3), e(2, 4, "dashed"), e(4, 3, "dashed")],
  },

  /**
   * A pipeline whose last stage is a valve. The solid path is the dry run that
   * returns without publishing; the faint path is the live one.
   */
  "threads-autoposter": {
    nodes: [
      n(0.11, 0.44, "box"),
      n(0.33, 0.44, "box"),
      n(0.55, 0.44, "gate"),
      n(0.82, 0.44, "box"),
      n(0.55, 0.8, "dot"),
    ],
    edges: [e(0, 1), e(1, 2), e(2, 3, "faint"), e(2, 4), e(4, 0)],
  },

  /**
   * Two strategies, two isolated accounts, drawn as two separate inputs that
   * never touch — but both run through the same shape of gate before an
   * order can go out. The gate is the drawdown kill switch; the dashed branch
   * is where a strategy that breached it actually goes: paused, not traded.
   */
  "robofolio": {
    nodes: [
      n(0.08, 0.26, "dot"),
      n(0.08, 0.74, "dot"),
      n(0.32, 0.26, "box"),
      n(0.32, 0.74, "box"),
      n(0.58, 0.5, "gate"),
      n(0.84, 0.5, "accent"),
      n(0.58, 0.86, "dot"),
    ],
    edges: [
      e(0, 2),
      e(1, 3),
      e(2, 4),
      e(3, 4),
      e(4, 5),
      e(4, 6, "dashed"),
    ],
  },
};
