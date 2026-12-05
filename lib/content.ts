/**
 * ============================================================================
 * CONTENT, every word on the site, in one place.
 * ============================================================================
 * Links and socials live in `lib/config.ts`. This file is the copy: hero,
 * services, projects, about, process, content pillars, contact, footer.
 *
 * The project copy is written from each project's own README or live site, and
 * it says plainly where something is still in progress. Accuracy beats hype.
 *
 * No em dashes anywhere in this file. Commas, colons and full stops only.
 * ============================================================================
 */

/* --------------------------------------------------------------------------
 * HERO
 * ------------------------------------------------------------------------ */
export const hero = {
  greeting: "Hey, I'm Daniel.",
  headline: "I design with code.",
  intro: [
    "I'm a software engineer at TestFlow. I build the backend, and I build the interface in the same sitting, so the thing people touch and the thing that runs underneath are designed together.",
    "Every poster and illustration on this page is drawn in code, not in Figma. That is how I work: the design is the software.",
  ],
  ctaWork: "Explore my work",
  ctaContact: "Let's work together",
  badge: "Open to freelance projects and interesting collaborations.",
  location: "Ile-Ife, Nigeria",
  dragHint: "Drag me",
  scrollNote: "Scroll to explore",
  posters: [
    { name: "Lumo", note: "Live", crayon: "lagoon" as const, index: "05" },
    { name: "Calder", note: "In development", crayon: "grape" as const, index: "01" },
    { name: "Kivo", note: "Live", crayon: "tang" as const, index: "06" },
  ],
};

/* --------------------------------------------------------------------------
 * MARQUEE, the stack strip.
 * ------------------------------------------------------------------------ */
export const marquee = {
  items: [
    "TypeScript",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Tailwind CSS",
    "Python",
    "Kotlin",
    "MCP",
    "Neon",
    "Vercel",
    "Framer Motion",
    "Groq",
  ],
  note: "software engineer at TestFlow, building Calder",
  projects: [
    "Calder",
    "TestFlow",
    "ORREI",
    "Intake",
    "Blueprint",
    "Cypher",
  ],
};

/* --------------------------------------------------------------------------
 * WHAT I DO
 * ------------------------------------------------------------------------ */
export type Service = {
  icon: "code" | "database" | "wrench" | "sparkles";
  title: string;
  copy: string;
  chips: string[];
  color: "leaf" | "tang" | "grape" | "lagoon";
  rotate: number;
};

export const servicesHeading = {
  label: "What I do",
  heading: "Things I can help you build.",
  intro:
    "I work across different parts of software development, depending on what a project needs. Here are some areas I spend most of my time working in.",
  cta: "Have something in mind? Let's talk.",
};

export const services: Service[] = [
  {
    icon: "database",
    title: "Backend Development & APIs",
    copy: "I enjoy working on the parts of an application that users don't necessarily see but depend on every day. From authentication and database design to APIs, background jobs and third-party integrations, I focus on building systems that are reliable, maintainable and make sense as a project grows.",
    chips: ["Node.js", "TypeScript", "PostgreSQL", "Prisma", "Neon", "Queues"],
    color: "leaf",
    rotate: -1,
  },
  {
    icon: "code",
    title: "Full-stack Development",
    copy: "I build web applications from the ground up, working across the frontend and backend to make sure everything fits together. That means thinking about the data, application logic, user experience and all the little details that make a product enjoyable to use.",
    chips: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    color: "tang",
    rotate: 1,
  },
  {
    icon: "wrench",
    title: "Developer Tools & Automation",
    copy: "I like finding ways to make repetitive work less repetitive. I've worked on bots, integrations and automation tools that connect services and simplify everyday development workflows. I'm also exploring how AI can fit into the tools developers already use.",
    chips: ["Python", "Telegram Bot API", "MCP", "GitHub API", "CI/CD"],
    color: "grape",
    rotate: -1,
  },
  {
    icon: "sparkles",
    title: "Frontend & Interface Development",
    copy: "I care about how software feels to use, not just whether it works. I enjoy building clean interfaces, thoughtful interactions and responsive layouts. Things like loading states, transitions, accessibility and small usability details matter just as much as the main functionality.",
    chips: ["React", "Next.js", "Framer Motion", "Tailwind CSS", "Design Systems"],
    color: "lagoon",
    rotate: 1,
  },
];

/* --------------------------------------------------------------------------
 * SELECTED WORK
 * `repo` is the GitHub repo name used for live stats; `null` = no public repo.
 * ------------------------------------------------------------------------ */
export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  repo: string | null;
  liveUrl: string | null;
  role: string;
  color: "leaf" | "tang" | "grape" | "lagoon";
  status: string;
  note: string;
  /**
   * A real screenshot of the product, from /public/projects/ui. Shown instead
   * of the drawn plate so a visitor sees the interface before clicking. When
   * there is none, the drawn plate is used rather than a stock image or a
   * generated illustration.
   */
  shot?: string;
  /** Honest footnote: pending work, scope limits, or current state. */
  footnote?: string;
};

export const workHeading = {
  label: "Selected work",
  heading: "Six things worth clicking.",
  intro: "Products I build and the parts I own.",
  closing: "Real interfaces, not mockups.",
  count: "6 featured",
  archiveCount: "9 other projects and experiments",
};

export const featuredProjects: Project[] = [
  {
    name: "Calder",
    tagline: "Transactional email without the infrastructure.",
    description:
      "One API call to send application email. Queues, background workers and AWS SES are already behind it.",
    stack: ["TypeScript", "Next.js", "PostgreSQL", "AWS SES"],
    repo: "Calder",
    liveUrl: "https://calder.click",
    role: "Solo developer: API, worker and dashboard.",
    color: "leaf",
    status: "In development",
    note: "communication infrastructure",
    shot: "/projects/ui/calder.webp",
    footnote: "Email delivery works end to end. Billing and published SDKs are still in progress.",
  },
  {
    name: "Intake",
    tagline: "Describe a form, get a form.",
    description:
      "Say what you need in plain language. It drafts the structure, you approve it, and it builds it in your Google Forms account.",
    stack: ["TypeScript", "Next.js", "Neon", "Groq"],
    repo: "Intake",
    liveUrl: "https://intake.calder.click",
    role: "Solo developer: full stack and AI pipeline.",
    color: "tang",
    status: "Live",
    note: "describe, review, create",
    shot: "/projects/ui/intake.webp",
  },
  {
    name: "TestFlow",
    tagline: "Exam practice for Nigerian students.",
    description:
      "Timed practice across 1,500+ questions. I own the exam engine: delivery, scoring and study progress.",
    stack: ["Next.js", "Node.js", "PostgreSQL"],
    repo: null,
    liveUrl: "https://testflow.com.ng",
    role: "Software engineer, backend.",
    color: "leaf",
    status: "Live",
    note: "in students' hands",
    footnote: "1,300+ students. Public product, private source.",
  },
  {
    name: "ORREI",
    tagline: "Property presentations, not forwarded PDFs.",
    description:
      "Turns scattered property details into a shareable pitch deck for buyers. Every fact keeps its source, and nothing publishes without approval.",
    stack: ["TypeScript", "Next.js", "PostgreSQL RLS", "Cloudflare R2"],
    repo: "Orvn-labs2",
    liveUrl: "https://orvnlabs.com",
    role: "Platform engineering and publishing workflow.",
    color: "grape",
    status: "Private beta",
    note: "ORVN Labs",
    shot: "/projects/ui/orrei.webp",
    footnote: "Private beta in Florida. The public site uses sample property data.",
  },
  {
    name: "Lumo",
    tagline: "Learn to code with an AI tutor that remembers.",
    description:
      "Browser lessons with a tutor that hints before it answers, and starts the next session where you got stuck. I work on the backend.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "AI"],
    repo: null,
    liveUrl: "https://uselumo.dev",
    role: "Backend engineer.",
    color: "lagoon",
    status: "Live",
    note: "learning, remembered",
    footnote: "Lessons, streaks and the hint engine ship today. Paid tiers are in progress.",
  },
  {
    name: "Kivo",
    tagline: "Logos and app icons you can still edit.",
    description:
      "Draw a shape or describe one, adjust it a layer at a time, then export SVG, PNG or a full icon set. I work on the backend.",
    stack: ["TypeScript", "Next.js", "SVG", "AI"],
    repo: null,
    liveUrl: "https://usekivo.cc",
    role: "Backend engineer.",
    color: "tang",
    status: "Live",
    note: "every shape editable",
    footnote: "Editor and exports are live. Team sharing is in progress.",
  },
];

export type ArchiveProject = {
  name: string;
  blurb: string;
  stack: string[];
  repo: string | null;
  liveUrl: string | null;
  color: "leaf" | "tang" | "grape" | "lagoon";
  status: string;
};

export const archiveHeading = {
  label: "And the rest of the wall",
  description: "Client work, experiments and open source.",
  cta: "Every repository on GitHub",
  note: "Or tell me what to build next.",
};

export const moreProjects: ArchiveProject[] = [
  {
    name: "Rasterly",
    blurb:
      "Turns HTML, React and Next.js components into PNG, JPEG or WebP using a real Chromium. MIT licensed.",
    stack: ["TypeScript", "Chromium", "Open source"],
    repo: "rasterly",
    liveUrl: null,
    color: "grape",
    status: "Open source",
  },
  {
    name: "Cypher",
    blurb:
      "Control a Windows PC from your phone over the local network. Screen, clipboard and files, no cloud.",
    stack: ["Node.js", "Android"],
    repo: "Cypher",
    liveUrl: "https://cypher-one-omega.vercel.app",
    color: "tang",
    status: "Shipped",
  },
  {
    name: "Blueprint",
    blurb:
      "An AI engineering workspace that reads a codebase and keeps the architecture decisions next to it.",
    stack: ["TypeScript", "Tauri", "Rust"],
    repo: "Blueprint",
    liveUrl: null,
    color: "grape",
    status: "Alpha",
  },
  {
    name: "PhoneDock",
    blurb: "Screen sharing, files and clipboard between a phone and a computer.",
    stack: ["Kotlin", "Android"],
    repo: "PhoneDock",
    liveUrl: null,
    color: "grape",
    status: "In development",
  },
  {
    name: "Attack on Titan",
    blurb: "A cinematic web experience built to push animation and scroll direction.",
    stack: ["TypeScript", "Framer Motion"],
    repo: "AOT",
    liveUrl: "https://aot-verse.vercel.app",
    color: "tang",
    status: "Live",
  },
  {
    name: "LIFELINK",
    blurb: "A health identity card for when someone cannot speak for themselves.",
    stack: ["TypeScript", "Next.js"],
    repo: "lifelink-emergency-twin",
    liveUrl: "https://lifelink-rho.vercel.app",
    color: "lagoon",
    status: "Prototype",
  },
  {
    name: "Formak",
    blurb: "A study in claymorphism: soft shadows, rounded surfaces, playful depth.",
    stack: ["TypeScript", "CSS"],
    repo: "Formak",
    liveUrl: "https://forma-kappa-orcin.vercel.app",
    color: "leaf",
    status: "Experiment",
  },
  {
    name: "Noma Form",
    blurb: "A form where typography does the work and decoration stays out of the way.",
    stack: ["TypeScript", "Typography"],
    repo: "Noma-Form",
    liveUrl: "https://noma.pxxl.click",
    color: "tang",
    status: "Experiment",
  },
  {
    name: "This Portfolio",
    blurb: "Drawn in code. Every poster, sticker and doodle on this page is SVG.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    repo: "Portfolio",
    liveUrl: "https://oluwadaredaniel.me",
    color: "lagoon",
    status: "Live",
  },
];

/* --------------------------------------------------------------------------
 * GITHUB
 * ------------------------------------------------------------------------ */
export const githubSection = {
  label: "GitHub",
  heading: "A look at what I've been building.",
  body: [
    "I enjoy sharing my work publicly, whether it's a finished project, a small experiment or something I'm still trying to figure out.",
    "My GitHub is where most of that work lives. You'll find applications, experiments, utilities and the occasional idea that got a little out of hand.",
  ],
  statsLabel: "Synced from GitHub",
  cta: "Follow me on GitHub",
  note: "New projects and repositories appear here automatically.",
};

/* --------------------------------------------------------------------------
 * ABOUT
 * ------------------------------------------------------------------------ */
export const about = {
  label: "About",
  heading: "Mostly backend. Also the drawing.",
  body: [
    "I write software, mostly on the server side: databases, APIs and background workers, the parts that have to stay standing when a product gets busy.",
    "I do not design in a separate tool and hand it over. The posters and shapes on this page are written as SVG, so the design ships with the code and behaves like it.",
    "I build my own products too, because nobody hands you the requirements and nobody tells you when to stop.",
  ],
  currentlyLabel: "Currently",
  facts: [
    { label: "Software engineer", sub: "Backend, APIs and data" },
    { label: "Ile-Ife, Nigeria", sub: "UTC+1" },
    {
      label: "Building in public",
      sub: "Projects, decisions and things I got wrong.",
    },
    { label: "Open to freelance", sub: "Backend and full-stack work." },
  ],
  signature: "a human, not a résumé",
  currently: {
    building: "Calder, Intake, Lumo, Kivo and Rasterly.",
    learning: "System design and distributed systems.",
    reading: "Designing Data-Intensive Applications.",
    listening: "Whatever happens to be playing on Spotify.",
  },
};

/* --------------------------------------------------------------------------
 * SPOTIFY
 * ------------------------------------------------------------------------ */
export const spotifySection = {
  label: "Currently listening",
  heading: "What I'm listening to while building.",
  body: "A little soundtrack to the projects, late-night debugging sessions and everything in between.",
  note: "Pulled live from Spotify.",
};

/* --------------------------------------------------------------------------
 * PROCESS
 * ------------------------------------------------------------------------ */
export const processHeading = {
  label: "Process",
  heading: "From an idea to something people can use.",
  intro:
    "I like keeping projects straightforward. Good communication, clear expectations and regular progress make a huge difference.",
};

export const processSteps = [
  {
    title: "Understand the problem",
    copy: "Before jumping into code, I'd like to understand what you're trying to achieve, who you're building it for and what success actually looks like. Sometimes the best first step is figuring out what doesn't need to be built.",
    deliverable: "A clear scope and agreed direction.",
  },
  {
    title: "Work out the approach",
    copy: "Once we understand the problem, I'll work through the structure, technical decisions and user experience. If there's something particularly important or uncertain, I'd rather test it early than discover problems halfway through development.",
    deliverable: "A practical plan and an early look at the solution.",
  },
  {
    title: "Build and share progress",
    copy: "I prefer working in smaller, manageable steps rather than disappearing for weeks and returning with a surprise. You'll have something to review as development progresses, and we can address feedback along the way.",
    deliverable: "Regular updates and working features.",
  },
  {
    title: "Get it live",
    copy: "We'll get the application deployed, check that everything works as expected and take care of the final details. I'm also happy to help with fixes and improvements after launch.",
    deliverable: "A deployed product and a proper handover.",
  },
];

/* --------------------------------------------------------------------------
 * CONTENT
 * ------------------------------------------------------------------------ */
export const contentHeading = {
  label: "Content",
  heading: "I share what I'm learning along the way.",
  intro:
    "I enjoy documenting my experiences as a developer. Not just the finished projects, but the decisions, mistakes, tools and lessons that come with building software.",
  note: "Everything I write ends up on the blog first.",
  cta: "Read the blog",
  ctaSecondary: "See the code",
};

export const contentPillars = [
  {
    title: "Building in public",
    copy: "Updates from projects I'm working on, things I've shipped and the occasional bug that took far longer to fix than it should have.",
  },
  {
    title: "Learning as I go",
    copy: "Notes on concepts I'm working through, things I got wrong the first time and what I'd do differently now.",
  },
  {
    title: "Tools and technology",
    copy: "Honest thoughts on developer tools, frameworks and technologies I've tried. What worked, what didn't and what I'd recommend to other developers.",
  },
];

/* --------------------------------------------------------------------------
 * BLOG
 * ------------------------------------------------------------------------ */
export const blogHeading = {
  label: "Blog",
  heading: "Notes from things I've built and learned.",
  intro:
    "I write about projects, technical decisions, interesting problems and lessons from working through them.",
  note:
    "These aren't meant to be perfect technical papers. They're my way of documenting what I've learned, hopefully in a way that's useful to someone else.",
  cta: "Read all posts",
};

/* --------------------------------------------------------------------------
 * CONTACT
 * ------------------------------------------------------------------------ */
export const contact = {
  label: "Contact",
  heading: "Have something you'd like to build?",
  copy: [
    "Maybe you have an idea you've been thinking about, an existing product that needs some work or a technical problem you're trying to solve.",
    "I'm always open to interesting projects, freelance opportunities and conversations with people building useful things.",
    "Tell me a little about what you're working on. We can take it from there.",
  ],
  emailCta: "oluwadare458@gmail.com",
  successTitle: "Message sent.",
  successCopy:
    "Thanks for reaching out. I'll get back to you within 24 hours. If it's urgent, the email button is right there.",
  form: {
    name: "Name",
    email: "Email",
    message: "What are we building?",
    submit: "Send message",
    placeholders: {
      name: "Your name",
      email: "Your email address",
      message:
        "Tell me a little about your project, idea or the problem you're trying to solve...",
    },
  },
};

/* --------------------------------------------------------------------------
 * FOOTER
 * ------------------------------------------------------------------------ */
export const footer = {
  brand: "Emerald",
  tagline: "Still curious. Still building.",
  copyright: "© 2026 Daniel Oluwadare. All rights reserved.",
  builtNote: "Built with Next.js, React & Tailwind CSS. No templates were harmed.",
  location: "Ile-Ife, Nigeria",
  availability: "Usually around · Replies within a day.",
};

/* --------------------------------------------------------------------------
 * CRAYONS AND INK FIGURES
 * The illustration system: a fixed box of crayons, each with the ink colour it
 * fills and a matching text colour that stays legible on top of it.
 * ------------------------------------------------------------------------ */
export type Crayon =
  | "oxblood"
  | "teal"
  | "mustard"
  | "blue"
  | "green"
  | "purple"
  | "orange"
  | "pink";

export type CharacterId = "dash" | "pip" | "nova" | "biscuit" | "moss";
