import Image from "next/image";
import { StickyTab } from "@/components/materials/StickyNote";
import { Reveal } from "@/components/motion/Reveal";
import type { DesignPiece } from "@/lib/design";

/**
 * The wall.
 *
 * Not a uniform grid, because a uniform grid makes thirty different pieces look
 * like one repeated thing. Each piece gets a fixed rotation and flows down a
 * masonry column, so the page reads as prints taped to a wall.
 *
 * The tilt is index-based rather than random: a random value would differ
 * between the server render and the client, and the whole wall would jump on
 * hydration.
 */

/** Fixed tilts, cycled. Never Math.random(): this renders on the server. */
const TILT = ["-1.4deg", "0.9deg", "-0.6deg", "1.6deg", "-1deg", "0.4deg"];

/** "2026-12-03" -> "3 Dec". Deterministic, never locale-dependent. */
export function shortDate(iso: string): string {
  const [, month, day] = iso.split("-");
  const names = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${Number(day)} ${names[Number(month) - 1] ?? ""}`.trim();
}

export default function DesignWall({
  pieces,
  className = "",
}: {
  pieces: DesignPiece[];
  className?: string;
}) {
  return (
    <ul
      className={`columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4 ${className}`}
    >
      {pieces.map((piece, i) => (
        <li key={piece.id} className="break-inside-avoid">
          <Reveal dir="up" delay={Math.min(i, 6) * 0.04}>
            <figure
              className="ink-edge--soft group relative bg-paper-raised p-2 transition-transform duration-300 hover:rotate-0"
              style={{ transform: `rotate(${TILT[i % TILT.length]})` }}
            >
              <div className="relative overflow-hidden rounded-[3px] bg-ink/5">
                <Image
                  src={piece.src}
                  alt={`${piece.title}, a ${piece.kind} piece${
                    piece.day ? ` from day ${piece.day}` : ""
                  } of the 30-day design challenge`}
                  width={piece.width}
                  height={piece.height}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                  className="h-auto w-full"
                />
                {piece.day !== undefined && (
                  <span className="absolute left-1.5 top-1.5 rounded-[4px] bg-ink/85 px-1.5 py-0.5 font-mono text-[10px] leading-none tracking-wide text-paper">
                    day {piece.day}
                  </span>
                )}
              </div>

              <figcaption className="flex items-baseline justify-between gap-2 px-1 pb-0.5 pt-2">
                <span className="font-marker text-[15px] leading-none text-ink">
                  {piece.title}
                </span>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
                  {shortDate(piece.date)}
                </span>
              </figcaption>
              <p className="px-1 pb-1 font-pen text-[15px] leading-tight text-accent-2">
                {piece.note}
              </p>
            </figure>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/** The challenge strip. Honest about being unfinished, which is the point. */
export function ChallengeStrip({
  label,
  reached,
  total,
  started,
}: {
  label: string;
  reached: number;
  total: number;
  started: string;
}) {
  const done = Math.min(reached, total);
  const pct = Math.round((done / total) * 100);
  return (
    <div className="ink-edge--soft card-tilt bg-paper-raised p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <StickyTab color="purple">{label}</StickyTab>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
          began {started}
        </span>
      </div>

      <p className="mt-3 font-marker text-[clamp(1.5rem,4vw,2rem)] leading-none text-ink">
        Day {reached}
        <span className="text-ink-faint"> / {total}</span>
      </p>

      {/* a pencil line that fills in, not a gradient progress bar */}
      <div
        className="relative mt-3 h-[7px] w-full overflow-hidden rounded-full bg-ink/10"
        role="img"
        aria-label={`${done} of ${total} days complete`}
      >
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-accent"
          style={{ width: `${pct}%` }}
        />
      </div>

      <p className="mt-2 font-pen text-[15px] leading-tight text-accent-2">
        {total - done} nights to go
      </p>
    </div>
  );
}
