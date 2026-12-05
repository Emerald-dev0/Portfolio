import fs from "node:fs";
import path from "node:path";
import { InkPlate } from "../ui/InkPoster";
import Link from "next/link";
import { ArrowUpRight01Icon, StarIcon } from "@hugeicons/core-free-icons";
import { site } from "../../lib/config";
import {
  featuredProjects,
  moreProjects,
  workHeading,
  archiveHeading,
  type ArchiveProject,
  type Project,
} from "../../lib/content";
import type { GithubSnapshot } from "../../lib/github";
import { Reveal } from "../motion/Reveal";
import { PreviewFrame } from "./PreviewFrame";

import { Button } from "../ui/Button";
import { Doodle } from "../ui/Doodle";
import { Icon } from "../ui/Icon";
import { Section, SectionHeader } from "../ui/Section";

/**
 * WORK, the biggest section on the page.
 *
 * Featured: a real screenshot of each product inside a drawn browser window,
 * two short lines of copy, the part I own, and the links. Archive: the sticker
 * card grid, one line each. The screenshot does the explaining, so the copy
 * stays out of its way.
 *
 * No invented URLs. A project without a repo simply has no GitHub link.
 */

const COLOR_BG: Record<Project["color"], string> = {
  leaf: "bg-leaf",
  tang: "bg-tang",
  grape: "bg-grape",
  lagoon: "bg-lagoon",
};

const COLOR_TEXT: Record<Project["color"], string> = {
  leaf: "text-bone",
  tang: "text-night",
  grape: "text-bone",
  lagoon: "text-night",
};

/**
 * Where a project's screenshot lives, if there is one.
 *
 * `shot` in content wins. Otherwise any file dropped at
 * `public/projects/ui/<name>.webp` is picked up automatically, so adding a
 * screenshot for the next project is a file copy, not a code change. When
 * neither exists the card falls back to the drawn plate.
 */
const SHOT_DIR = "public/projects/ui";

function shotFor(p: Project): string | undefined {
  if (p.shot) return p.shot;
  const slug = p.name.toLowerCase().replace(/\s+/g, "-");
  try {
    if (fs.existsSync(path.join(process.cwd(), SHOT_DIR, `${slug}.webp`))) {
      return `/projects/ui/${slug}.webp`;
    }
  } catch {
    // A read-only or bundled filesystem just means no extra shot, not an error.
  }
  return undefined;
}

function findRepo(snapshot: GithubSnapshot, name: string | null) {
  if (!name) return null;
  const all = [...(snapshot.pins ?? []), ...(snapshot.recent ?? [])];
  return all.find((r) => r.name.toLowerCase() === name.toLowerCase()) ?? null;
}

function repoUrl(snapshot: GithubSnapshot, name: string | null): string | null {
  if (!name) return null;
  const repo = findRepo(snapshot, name);
  if (repo?.url) return repo.url;
  return `${site.github}/${name}`;
}

function LinkPill({
  href,
  children,
  filled = false,
}: {
  href: string;
  children: string;
  filled?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3.5 py-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.1em] transition hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--color-ink)] ${
        filled ? "bg-ink text-paper" : "bg-paper"
      }`}
    >
      {children}
      <Icon icon={ArrowUpRight01Icon} size={13} />
    </a>
  );
}

export function Work({ snapshot }: { snapshot: GithubSnapshot }) {
  return (
    <Section id="work" className="bg-paper">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeader
            pill={workHeading.label}
            title={workHeading.heading}
            copy={`${workHeading.intro} ${workHeading.closing}`}
          />
          <Reveal delay={0.2}>
            <div className="hidden rotate-[-3deg] flex-col items-end gap-2 sm:flex">
              <span className="label-pill">{workHeading.count}</span>
              <span className="label-pill">{workHeading.archiveCount}</span>
            </div>
          </Reveal>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Featured, screenshot first                                       */}
        {/* ---------------------------------------------------------------- */}
        <div className="mt-16 flex flex-col gap-16 lg:gap-24">
          {featuredProjects.map((p, i) => {
            const repo = findRepo(snapshot, p.repo);
            const url = repoUrl(snapshot, p.repo);
            const flip = i % 2 === 1;

            return (
              <Reveal key={p.name}>
                <article className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
                  {/* The product, before the words */}
                  <a
                    href={p.liveUrl ?? url ?? "#work"}
                    target={p.liveUrl || url ? "_blank" : undefined}
                    rel={p.liveUrl || url ? "noreferrer noopener" : undefined}
                    aria-label={`Open ${p.name}`}
                    className={`group relative block lg:col-span-7 ${
                      flip ? "lg:order-2" : ""
                    }`}
                  >
                    <PreviewFrame
                      shot={shotFor(p)}
                      name={p.name}
                      url={p.liveUrl}
                      priority={i === 0}
                      sizes="(min-width: 1024px) 58vw, 92vw"
                      className="transition duration-200 group-hover:-translate-y-1 group-hover:shadow-[8px_8px_0_var(--color-ink)]"
                    >
                      <div className="absolute inset-0">
                        <InkPlate
                          name={p.name}
                          role={p.note}
                          crayon={p.color}
                        />
                      </div>
                    </PreviewFrame>

                    <span
                      className={`absolute -left-2 -top-3 z-10 inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.12em] ${COLOR_BG[p.color]} ${COLOR_TEXT[p.color]}`}
                    >
                      <span className="size-1.5 rounded-full bg-current" />
                      {p.status}
                    </span>
                  </a>

                  {/* The point */}
                  <div
                    className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.14em] muted-soft">
                        0{i + 1}
                      </span>
                      <h3 className="display-section text-[clamp(1.9rem,4vw,2.9rem)]">
                        {p.name}
                      </h3>
                    </div>

                    <p className="mt-1.5 font-hand text-[1.4rem] leading-snug">
                      {p.tagline}
                    </p>

                    <p className="mt-3 text-[0.98rem] leading-relaxed muted">
                      {p.description}
                    </p>

                    <p className="mt-4 border-t-2 border-ink/15 pt-3 text-[0.8rem] font-semibold muted-soft">
                      {p.role}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 4).map((s) => (
                        <span key={s} className="chip px-2 py-0.5 text-[0.6rem]">
                          {s}
                        </span>
                      ))}
                    </div>

                    {p.footnote ? (
                      <p className="mt-4 max-w-md border-l-2 border-ink/25 pl-3 text-xs leading-relaxed muted-soft">
                        {p.footnote}
                      </p>
                    ) : null}

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {p.liveUrl ? (
                        <LinkPill href={p.liveUrl} filled>
                          Live site
                        </LinkPill>
                      ) : null}
                      {url ? <LinkPill href={url}>Source</LinkPill> : null}
                      {repo ? (
                        <span className="ml-1 flex items-center gap-3 font-mono text-[0.62rem] font-bold uppercase tracking-[0.1em] muted-soft">
                          <span className="inline-flex items-center gap-1">
                            <Icon icon={StarIcon} size={12} />
                            {repo.stars}
                          </span>
                        </span>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Archive                                                           */}
        {/* ---------------------------------------------------------------- */}
        <Reveal className="mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="display-section text-[clamp(2rem,4.5vw,3.2rem)]">
                {archiveHeading.label}
              </h3>
              <p className="mt-1.5 max-w-lg text-[0.95rem] muted">
                {archiveHeading.description}
              </p>
            </div>
            <Doodle name="squiggle" className="mb-2 hidden w-24 text-tang sm:block" strokeWidth={5} />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((p: ArchiveProject) => {
            const url = repoUrl(snapshot, p.repo);
            const href = p.liveUrl ?? url;
            return (
              <Reveal key={p.name}>
                <article className="sticker group flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1.5">
                  <a
                    href={href ?? site.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="relative block aspect-[16/10] shrink-0 overflow-hidden border-b-[2.5px] border-ink"
                  >
                    <InkPlate name={p.name} role={p.stack[0] ?? "project"} crayon={p.color} />
                    <span
                      className={`absolute left-3 top-3 rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[0.55rem] font-bold uppercase tracking-[0.1em] ${COLOR_BG[p.color]} ${COLOR_TEXT[p.color]}`}
                    >
                      {p.status}
                    </span>
                  </a>

                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="font-display text-xl font-extrabold leading-tight">
                      {p.name}
                    </h4>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed muted">
                      {p.blurb}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 3).map((s) => (
                        <span key={s} className="chip px-2 py-0.5 text-[0.58rem]">
                          {s}
                        </span>
                      ))}
                    </div>
                    {url || p.liveUrl ? (
                      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 pt-4">
                        {p.liveUrl ? <LinkPill href={p.liveUrl}>Live</LinkPill> : null}
                        {url ? <LinkPill href={url}>Code</LinkPill> : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <Button href={site.github} variant="ink" external>
            Every repo on GitHub
            <Icon icon={ArrowUpRight01Icon} size={16} />
          </Button>
          <Link
            href="/#contact"
            className="font-mono text-xs font-bold uppercase tracking-[0.14em] underline decoration-2 underline-offset-4 transition hover:text-leaf"
          >
            or tell me what to build next
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
