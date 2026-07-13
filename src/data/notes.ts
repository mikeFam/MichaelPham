export type Note = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  tags: string[];
  category: "tech" | "life";
  content: string[];
};

export const notes: Note[] = [
  {
    slug: "how-this-site-was-built",
    title: "Follow the white rabbit: how this site was built",
    excerpt:
      "The design decisions and implementation details behind this site — token-first theming, a WebGL globe, canvas rain, and the cobe v2 API surprise.",
    date: "2026-07-12",
    readMinutes: 8,
    tags: ["nextjs", "tailwind", "webgl", "design"],
    category: "tech",
    content: [
      "This site is a static Next.js 16 app styled with Tailwind CSS 4, wearing the Matrix as a skin. The short version of every design decision lives in the colophon (linked in the footer); this note is the longer version — what's actually under the hood, and what surprised me building it.",
      "The most important decision happened before any Matrix theming: token-first color. The entire site reads from five CSS variables — paper, ink, a soft ink, a line color, and an accent — defined in oklch and swapped wholesale by a data-theme attribute on the html element. This site went through five visual identities on the way here (warm editorial, an ember-industrial phase, field notes, two shades of green), and each rebrand cost roughly one block of tokens. oklch matters more than it looks: its lightness is perceptually uniform, so a palette of greens can share brightness levels and the hierarchy survives the theme swap. A tiny inline script in the head applies the stored theme before first paint, so there's no flash of the wrong world.",
      "Typography carries the concept: JetBrains Mono for anything the machine would say — headings, labels, metadata — and Newsreader, a serif built for long-form reading, for anything I say. The mono display font also quietly enables the scramble effect: cipher characters have the same width as the letters they replace, so text can decode without layout shift.",
      "The travel globe is cobe, a ~5KB WebGL globe. The surprise: cobe 2.0 removed the onRender callback that every tutorial on the internet uses. In v2, createGlobe renders one frame and hands you { update, destroy } — you drive the animation yourself with your own requestAnimationFrame loop calling update({ phi }). My first version rendered a beautiful, perfectly frozen globe. Read the type definitions of the package you actually installed, not the one in your head.",
      "Dragging the globe in two axes is just phi and theta with the tilt clamped so you can't flip the planet, plus a decaying velocity for momentum. One lesson from user testing (n=1): vertical drag must move the surface with the cursor, not the camera — I shipped it inverted first, and it felt wrong within seconds.",
      "The city labels are the part I'd show off. cobe v2 gives each marker an id and maintains invisible anchor elements at each marker's projected screen position, exposing them through CSS anchor positioning (position-anchor: --cobe-tokyo) plus a --cobe-visible-* custom property. Labels are plain spans that track a spinning WebGL globe with zero per-frame JavaScript — and the visibility trick is delightfully cursed: the property is set to an invalid value when the marker faces you, which makes the opacity declaration fall back to its initial value of 1. CSS as a boolean channel.",
      "The digital rain and the cursor glyph trail are both plain 2D canvas. The rain uses the classic fade trick — each frame paints the background color at low alpha instead of clearing, so glyphs leave phosphor trails — with the fill color read from the paper token so it works in both themes. The cursor trail is deliberately throttled: one glyph per ~28 pixels of travel with a 30ms floor, and its render loop stops entirely when the last particle dies. Ambience shouldn't cost battery while you read.",
      "The rest is restraint dressed as theatrics. The scanlines are one fixed repeating-linear-gradient overlay, dark mode only. The typewriter and scramble are setTimeout state machines. Everything respects prefers-reduced-motion — the rain freezes into a still frame, the typewriter just prints, the scramble skips — and every overlay is pointer-events: none, so no effect can ever intercept a click. No analytics, no trackers.",
      "If I could hand one lesson back to myself at v1: pick the boring architecture (tokens, static generation, data files) before the fun one, because the boring layer is what makes the fun layer cheap to change. The Matrix skin took an afternoon. It took five afternoons to earn an architecture where it only took one.",
      "Postscript, v4.1: after researching what actually distinguishes award-winning sites (Awwwards weighs usability and content at 40% combined against creativity's 20%), the site gained three things. A real terminal — hit ⌘K: typed commands, tab-autocomplete, ↑/↓ history — because in the terminal-portfolio genre, interaction is the differentiator, not the styling. A visible motion pause control in the header, because WCAG 2.2.2 requires a control for auto-playing motion, and a media query alone only covers users who found an OS setting. And the rain now renders in a Web Worker via OffscreenCanvas, shipped as a Blob so no bundler-specific worker support is needed — the canvas gets transferred once, the algorithm runs off-thread, and scrolling never competes with the weather.",
    ],
  },
  {
    slug: "airflow-patterns-that-survive-scale",
    title: "Airflow patterns that survive 300+ pipelines",
    excerpt:
      "The custom operators, alerting patterns, and on-call habits that kept our Airflow platform sane at scale.",
    date: "2026-05-12",
    readMinutes: 7,
    tags: ["airflow", "orchestration", "operations"],
    category: "tech",
    content: [
      "When a single Airflow deployment grows past a few hundred DAGs, the failure mode stops being 'a pipeline breaks' and becomes 'noise drowns out the signal of a pipeline breaking'. Most of the patterns that helped weren't clever — they were boring, consistent, and enforced everywhere.",
      "Standardising on a small set of custom operators — rather than letting every team write bespoke PythonOperators — turned out to be the highest-leverage change. It meant retries, alerting, and logging behaved the same way across every stakeholder team's DAGs, which made on-call rotations viable instead of miserable.",
      "The second big lever was routing failures somewhere a human could actually triage in seconds, not minutes. Wiring PagerDuty directly into DAG-level callbacks, with enough context in the payload to skip the 'which pipeline, which task, which run' scavenger hunt, cut incident detection time dramatically.",
      "None of this is exotic. It's the unglamorous work of making the 'good path' the only path.",
    ],
  },
  {
    slug: "jacking-in",
    title: "Jacking in",
    excerpt:
      "Why I'm writing in public, what I hope to find here, and the fear of the blank page.",
    date: "2026-06-01",
    readMinutes: 2,
    tags: ["writing", "reflection"],
    category: "life",
    content: [
      "I've read other people's field notes for years — the honest, unpolished kind that read like someone thinking out loud — and always told myself I'd start my own once I had something worth saying. That day never arrives on its own, so this is me forcing it.",
      "The plan is to treat this place like a live system rather than a publication. Notes ship small, get patched when I revisit them, and some will be deprecated — that's allowed. The alternative is a blog with three perfect posts and a four-year gap, and everyone has seen that site.",
      "If you're reading this: expect notes on data engineering, running, lifting, travel, and food. Mostly stable, occasionally beta.",
    ],
  },
];

export const techNotes = notes
  .filter((note) => note.category === "tech")
  .sort((a, b) => b.date.localeCompare(a.date));

export const lifeNotes = notes
  .filter((note) => note.category === "life")
  .sort((a, b) => b.date.localeCompare(a.date));

export function getNote(slug: string) {
  return notes.find((note) => note.slug === slug);
}

export function formatNoteDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
