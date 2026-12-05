/* ---------------------------------------------------------------------------
 * DESIGN WORK — the 30-day design challenge, plus the odd commissioned piece.
 *
 * A separate surface from `curatedProjects` on purpose. Those are shipped
 * products with a URL and a job to do; these are pieces made to learn a craft,
 * and they are judged as pictures rather than as systems. Putting them in the
 * same grid flattened both.
 *
 * The rule for adding a piece: the file goes in `public/design/`, and one entry
 * appears below. Nothing generated, nothing that is a mockup of a thing which
 * does not exist.
 * ------------------------------------------------------------------------- */

import type { Crayon } from "./content";

export type DesignPiece = {
  /** Stable id, also the alt-text hook. */
  id: string;
  /** Path under /public. WebP, 1600px on the long edge. */
  src: string;
  /** Intrinsic size, so next/image reserves the box and never reflows. */
  width: number;
  height: number;
  /** What the piece is. Two words where possible. */
  title: string;
  /** One line. No adjectives doing work the picture should do. */
  note: string;
  /** Day number in the challenge. Omitted for pieces outside it. */
  day?: number;
  /** ISO date. Rendered as "3 Dec", so the wall reads as dated entries. */
  date: string;
  /** Crayon for the tag, so the wall has rhythm instead of one flat colour. */
  crayon: Crayon;
  /** Rough category, printed as a small label. */
  kind: "poster" | "card" | "cover" | "logo" | "ui" | "type";
};

export const design = {
  tag: "DESIGN",
  heading: "Thirty days of learning to see.",
  intro:
    "A piece a night, starting 26 November. Some are good, some taught me what not to do, and they are all here rather than only the winners.",
  challenge: {
    label: "30 days of design",
    total: 30,
    /** Highest day number reached. Keep in step with the pieces below. */
    reached: 12,
    started: "26 November 2026",
  },
} as const;

/**
 * Newest first, which is how the wall reads: the most recent thing you made is
 * the thing worth showing first.
 *
 * Day numbers come from the challenge itself; the date is the night each piece
 * was finished, taken from the file timestamps rather than guessed.
 */
export const designPieces: DesignPiece[] = [];
