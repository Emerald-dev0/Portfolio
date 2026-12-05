import type { Metadata } from "next";
import PaperBackground from "@/components/materials/PaperBackground";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import SectionHeader from "@/components/ui/SectionHeader";
import DesignWall, { ChallengeStrip } from "@/components/design/DesignWall";
import { design, designPieces } from "@/lib/design";

export const metadata: Metadata = {
  title: "Design, thirty days of learning to see",
  description:
    "A 30-day design challenge by Daniel 'Emerald' Oluwadare: a piece a night, posters and cards and logos, shown in progress rather than only the best of them.",
  alternates: { canonical: "/design" },
  openGraph: {
    title: "Design, thirty days of learning to see",
    description:
      "A piece a night for thirty nights. Posters, cards, covers and logos.",
    url: "/design",
    type: "website",
  },
};

/**
 * The design room.
 *
 * Its own page rather than another home-page section. Thirty images would have
 * made the main page heavier, which is the exact thing that was just fixed, and
 * it would have sat the pictures against the production systems as though they
 * were the same kind of work. They are not: one is engineering, one is craft.
 */
export default function DesignPage() {
  return (
    <>
      <Nav />
      <PaperBackground ruled marginRule className="relative z-10">
        <main className="mx-auto w-full max-w-5xl px-5 pb-28 pt-24 sm:px-8 sm:pt-28">
          <SectionHeader
            tag={design.tag}
            heading={design.heading}
            tagColor="pink"
            scribble="underline"
          />

          <p className="mt-5 max-w-2xl font-body text-[15px] leading-relaxed text-ink-muted">
            {design.intro}
          </p>

          <div className="mt-7 max-w-sm">
            <ChallengeStrip {...design.challenge} />
          </div>

          {designPieces.length > 0 ? (
            <DesignWall pieces={designPieces} className="mt-10" />
          ) : (
            <p className="mt-10 font-pen text-lg text-accent-2">
              The wall goes up as the nights go by.
            </p>
          )}
        </main>
      </PaperBackground>
      <Footer />
    </>
  );
}
