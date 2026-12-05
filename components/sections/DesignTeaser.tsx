import Link from "next/link";
import { StickyTab } from "@/components/materials/StickyNote";
import { Reveal } from "@/components/motion/Reveal";
import { design, designPieces, type DesignPiece } from "@/lib/design";

/**
 * Design teaser — three prints and a door.
 *
 * Deliberately small. Thirty pieces belong on their own page; putting them here
 * would undo the work of making this page feel light. This shows enough to make
 * someone want the rest, and gives the header a reason to be a link.
 */
export default function DesignTeaser() {
  // Three, chosen for contrast in shape rather than for being the newest: a wide
  // one, a tall one, and whatever comes next. Falls back to the first three.
  const picks = pickThree(designPieces);
  if (picks.length === 0) return null;

  return (
    <section id="design" className="section-pad relative !pt-0">
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <Reveal dir="up">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <StickyTab color="pink">{design.tag}</StickyTab>
              <h2 className="mt-3 font-marker text-[clamp(1.5rem,3.4vw,2.2rem)] leading-[1.05] text-ink">
                {design.heading}
              </h2>
            </div>
            <Link
              href="/design"
              className="group inline-flex items-center gap-1.5 font-mono text-[12px] lowercase tracking-wide text-accent-2 underline decoration-wavy decoration-accent/50 underline-offset-4 transition-colors hover:text-ink"
            >
              see the wall
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {picks.map((piece, i) => (
            <Reveal key={piece.id} dir="up" delay={i * 0.06}>
              <Link
                href="/design"
                className="ink-edge--soft group block bg-paper-raised p-1.5 transition-transform duration-300 hover:-translate-y-1"
              >
                {/* A plain <img> here is deliberate: these are small teasers of
                    art that is already optimised WebP, they sit above the fold
                    on a page we are trying to keep light, and routing three of
                    them through the image optimiser buys nothing. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={piece.src}
                  alt={`${piece.title}, a ${piece.kind} piece from the 30-day design challenge`}
                  width={piece.width}
                  height={piece.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-[2px]"
                />
                <span className="mt-1.5 flex items-baseline justify-between px-0.5 pb-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
                    {piece.day ? `day ${piece.day}` : piece.kind}
                  </span>
                  <span className="font-pen text-[14px] leading-none text-accent-2">
                    {piece.title}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Wide, tall, wide. Different silhouettes read better side by side. */
function pickThree(all: DesignPiece[]): DesignPiece[] {
  if (all.length <= 3) return all;
  const wide = all.filter((p) => p.width > p.height);
  const tall = all.filter((p) => p.height >= p.width);
  const out: DesignPiece[] = [];
  if (wide[0]) out.push(wide[0]);
  if (tall[0]) out.push(tall[0]);
  const rest = all.filter((p) => !out.includes(p));
  if (rest[0]) out.push(rest[0]);
  return out;
}
