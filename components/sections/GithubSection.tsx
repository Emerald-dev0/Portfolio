import { ArrowUpRight01Icon, Github01Icon } from "@hugeicons/core-free-icons";
import { site } from "../../lib/config";
import { githubSection } from "../../lib/content";
import { type GithubSnapshot } from "../../lib/github";
import { Reveal } from "../motion/Reveal";
import { Button } from "../ui/Button";
import { Doodle } from "../ui/Doodle";
import { Icon } from "../ui/Icon";
import { Section, SectionHeader } from "../ui/Section";
import { NumberTicker } from "../motion/Motion";

/** The fork mark, drawn in the same stroke language as the doodles. */
function ForkMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-3" fill="none" aria-hidden>
      <path
        d="M8 5v5a4 4 0 0 0 4 4a4 4 0 0 0 4-4V5M12 14v5M8 5V3M16 5V3"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * GITHUB, proof of work. A dark panel with the pinned repos as sticker cards
 * and one Follow CTA. There is deliberately no contribution heatmap: a wall of
 * green squares says how often I commit, not what I build.
 * Data comes from the server snapshot (live API → committed snapshot →
 * fallback), so this section never breaks and never shows stale claims
 * without saying so (see the provenance note).
 */
export function GithubSection({ snapshot }: { snapshot: GithubSnapshot }) {
  const { stats, pins } = snapshot;

  return (
    <Section id="github" className="pattern-dots-light bg-night text-bone">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 sm:pb-36 sm:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeader
            pill={githubSection.label}
            title={githubSection.heading}
            copy={githubSection.body.join(" ")}
          />
          <Reveal>
            <div className="flex flex-wrap gap-3">
              <span className="chip">
                <NumberTicker value={stats.publicRepos} /> public repositories
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pins.map((r) => (
            <Reveal key={r.slug}>
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer noopener"
                className="sticker group block h-full p-6 text-ink transition duration-200 hover:-translate-y-1.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-extrabold">{r.name}</h3>
                  <Icon
                    icon={ArrowUpRight01Icon}
                    size={17}
                    className="shrink-0 muted-on-dark-soft transition group-hover:opacity-100"
                  />
                </div>
                <p
                  className={`mt-2 line-clamp-2 text-sm leading-relaxed ${
                    r.description ? "muted-on-dark" : "font-hand text-base muted-on-dark-soft"
                  }`}
                >
                  {r.description ?? "No description yet, the code speaks."}
                </p>
                {/* Stats as labelled facts, not a row of loose numbers. The old
                    line read "HTML 0 0 forks", where the zeros looked like a
                    rendering fault; these name each count. */}
                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.6rem] font-bold uppercase tracking-[0.1em]">
                  {r.language ? (
                    <span className="chip inline-flex items-center gap-1.5 px-2 py-0.5 text-[0.58rem]">
                      <span
                        className="size-2 rounded-full border border-ink/40"
                        style={{ background: r.languageColor ?? "var(--color-ink)" }}
                      />
                      {r.language}
                    </span>
                  ) : null}

                  <span className="inline-flex items-center gap-1 muted-on-dark">
                    <Doodle name="star" className="w-3" strokeWidth={8} />
                    {r.stars}
                    <span className="muted-on-dark-soft">star{r.stars === 1 ? "" : "s"}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 muted-on-dark">
                    <ForkMark />
                    {r.forks}
                    <span className="muted-on-dark-soft">fork{r.forks === 1 ? "" : "s"}</span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col items-center gap-4 text-center">
          <Button href={site.github} variant="leaf" external>
            <Icon icon={Github01Icon} size={18} />
            {githubSection.cta}: {site.githubHandle}
          </Button>
          <p className="font-hand text-2xl muted-on-dark">new pins appear here automatically</p>
        </Reveal>
      </div>
    </Section>
  );
}
