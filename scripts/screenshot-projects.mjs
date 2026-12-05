#!/usr/bin/env node
/**
 * Takes a live screenshot of every project that has a URL, and writes it to
 * public/projects/ui/<slug>.webp, which is where the Work section looks.
 *
 * Run it where there is internet, usually the "project screenshots" GitHub
 * Action. Locally: npm i --no-save playwright && node scripts/screenshot-projects.mjs
 *
 * Decisions worth knowing:
 *  - 1440x900 at 1x. The cards render at most ~700px wide, and a 2x shot of a
 *    painted page is 4x the bytes for pixels nobody sees.
 *  - Conversion to WebP at quality 82, no resize: the browser already shot at
 *    1440 wide. Dense UI is mostly flat colour, so this lands near 40 to 90 KB.
 *  - `clip`, not `fullPage`. A full-page shot of a marketing site is 6000px
 *    tall and unreadable at card size; the top of the screen is what sells it.
 *  - Redirected to <project>.webp.partial and only renamed on success, so a
 *    timed-out page never replaces a good shot with a blank one.
 *  - A site that fails is reported and skipped. One broken deploy must not
 *    fail the whole run.
 */
import { chromium } from "playwright";
import { mkdir, rename, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = "public/projects/ui";
const VIEWPORT = { width: 1440, height: 900 };
const MIN_BYTES = 12000;

/**
 * The list is written out by hand rather than imported from lib/content.ts,
 * because plain Node cannot import a TypeScript module without a loader, and a
 * screenshot script should not need a build step. Keep it in step with the
 * featured projects: name is what the file is called (slugified), url is where
 * to look.
 *
 * `paths` are tried in order and the first that answers is the one shot. Some
 * products sit behind a marketing front door and the interesting screen is one
 * level in, which is what the extra paths are for.
 */
const PROJECTS = [
  { name: "Calder", url: "https://calder.click", paths: ["/", "/overview"] },
  { name: "Intake", url: "https://intake.calder.click", paths: ["/"] },
  { name: "TestFlow", url: "https://testflow.com.ng", paths: ["/", "/practice"] },
  { name: "ORREI", url: "https://orvnlabs.com", paths: ["/", "/platform"] },
  { name: "Lumo", url: "https://uselumo.dev", paths: ["/", "/learn", "/lessons"] },
  { name: "Kivo", url: "https://usekivo.cc", paths: ["/", "/editor", "/app"] },
];

function slug(name) {
  return name.toLowerCase().replace(/\s+/g, "-");
}

async function shoot(page, url) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  // Fonts and hero images arrive after DOMContentLoaded. Wait for the network
  // to settle, but never let a chatty analytics script hold the job hostage.
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  // Kill anything that moves, so two runs of this produce the same picture.
  await page.addStyleTag({
    content:
      "*,*::before,*::after{animation-play-state:paused!important;transition:none!important;caret-color:transparent!important}",
  });
  await page.waitForTimeout(1200);
  return page.screenshot({
    clip: { x: 0, y: 0, ...VIEWPORT },
    type: "png",
  });
}

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: VIEWPORT,
  deviceScaleFactor: 1,
  colorScheme: "light",
  reducedMotion: "reduce",
  locale: "en-NG",
});
const page = await context.newPage();

await mkdir(OUT, { recursive: true });

const failures = [];

for (const project of PROJECTS) {
  if (!project.liveUrl) {
    console.log(`skip  ${project.name}: no live URL`);
    continue;
  }

  const candidates = ENTRY_PATHS[project.liveUrl] ?? ["/"];
  const base = project.liveUrl.endsWith("/")
    ? project.liveUrl
    : `${project.liveUrl}/`;
  let png = null;
  let landedOn = null;

  for (const entry of candidates) {
    const url = new URL(entry.replace(/^\//, ""), base).toString();
    try {
      png = await shoot(page, url);
      landedOn = url;
      break;
    } catch (error) {
      console.log(`  miss ${url}: ${error.message.split("\n")[0]}`);
    }
  }

  if (!png) {
    failures.push(project.name);
    console.log(`FAIL  ${project.name}: every entry path failed`);
    continue;
  }

  const file = path.join(OUT, `${slug(project.name)}.webp`);
  const partial = `${file}.partial`;

  // The browser already shot at 1440 wide, so this only converts. `fit: cover`
  // is not needed and would crop, which is the opposite of what a screenshot
  // wants, so the default is left alone.
  await sharp(png).webp({ quality: 82 }).toFile(partial);

  const { size } = await stat(partial);
  if (size < MIN_BYTES) {
    await rm(partial, { force: true });
    failures.push(project.name);
    console.log(`FAIL  ${project.name}: shot was ${size} bytes, looks blank`);
    continue;
  }

  await rename(partial, file);
  console.log(`ok    ${project.name} <- ${landedOn} (${Math.round(size / 1024)} KB)`);
}

await browser.close();

if (failures.length) {
  console.log(`\n${failures.length} project(s) could not be shot: ${failures.join(", ")}`);
  console.log("Their previous screenshots were left untouched.");
}
