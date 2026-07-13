import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/experience";
import { ChapterHeading } from "@/components/notes";

export const metadata: Metadata = {
  title: `Colophon — ${profile.name}`,
  description:
    "The Architect's notes: every design decision behind this site, documented.",
};

const swatches = [
  { name: "paper", varName: "--color-paper", note: "background" },
  { name: "ink", varName: "--color-ink", note: "text" },
  { name: "clay", varName: "--color-clay", note: "accent" },
  { name: "sage", varName: "--color-sage", note: "secondary" },
  { name: "gold", varName: "--color-gold", note: "tertiary" },
];

const interactions = [
  {
    name: "Digital rain",
    where: "home hero",
    detail:
      "A canvas of falling half-width katakana behind the opening screen. Columns near your cursor glow and fall faster; a click sends a pulse of drops through the rain.",
  },
  {
    name: "Cursor glyph trail",
    where: "home page",
    detail:
      "Glyphs shed off the pointer as it moves — one per ~28px of travel, fading within a second. Distance-gated on purpose: a whisper, not a storm.",
  },
  {
    name: "Scramble decode",
    where: "headline & navigation",
    detail:
      "Text resolves out of cipher characters, left to right — the headline decodes on load, nav links on hover. A nod to the film's opening title treatment.",
  },
  {
    name: "Typewriter boot line",
    where: "above the headline",
    detail:
      "Types, holds, and erases the movie's opening messages on loop: Wake up, Neo... The Matrix has you... Follow the white rabbit.",
  },
  {
    name: "The globe",
    where: "travel page",
    detail:
      "A full-screen WebGL globe (cobe) pinned behind the expedition log. Thirteen visited cities as dots, four routes radiating from Melbourne to each country's main city, draggable in every direction.",
  },
  {
    name: "CRT scanlines & phosphor glow",
    where: "dark mode, site-wide",
    detail:
      "A fixed scanline overlay and a soft green glow on headings — the site renders like an old terminal. The light theme drops both; there are no CRTs in the Construct.",
  },
  {
    name: "Red pill / blue pill",
    where: "header",
    detail:
      "The theme toggle. Inside the Matrix (dark), you're offered the blue pill back to the white Construct (light). Out there, the red pill returns you.",
  },
  {
    name: "The operator console",
    where: "⌘K, anywhere",
    detail:
      "A real terminal, not just the styling: typed commands with tab-autocomplete and ↑/↓ history. cd between chapters, cat the resume, toggle the rain, or ask whoami. In the terminal-portfolio genre, interaction — not aesthetics — is the proven differentiator.",
  },
  {
    name: "The motion kill-switch",
    where: "header",
    detail:
      "A visible pause control freezes the rain and every looping animation — WCAG 2.2.2 (Pause, Stop, Hide) honored with an actual button, not just the reduced-motion media query. Your choice persists between visits.",
  },
];

const iterations = [
  {
    version: "v1 — Warm editorial",
    detail:
      "Cream paper, a soft serif, big travel-photo energy. Pleasant, safe, forgettable.",
  },
  {
    version: "v2 — The Data Forge",
    detail:
      "Ember-on-coal industrial theme where lifting met data engineering: stamped-steel headlines, an animated bench press pressing database-cylinder plates.",
  },
  {
    version: "v3 — Field notes",
    detail:
      "Rebuilt as a chaptered notes site — numbered chapters, note lists with tags, a stat block, a quieter voice. The structure that survived every restyle since.",
  },
  {
    version: "v3.5 — Green detours",
    detail:
      "A neon green pass (too electric), then forest green (too polite). Both taught the same lesson: the color wanted to mean something.",
  },
  {
    version: "v4 — The Matrix",
    detail:
      "Phosphor green on black, terminal type, rain, scramble, scanlines. The color finally has a reason to be green.",
  },
  {
    version: "v4.1 — The Operator update",
    detail:
      "Research-driven: a working ⌘K terminal, a motion pause control, and the rain moved off the main thread. Awards rubrics weigh usability and content over spectacle, so the theatrics learned some manners. This is the version you're reading.",
  },
];

export default function ColophonPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <ChapterHeading number="06" title="The Architect's notes" />
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
        Every design decision behind this site, documented — so you know
        exactly how deep the rabbit hole goes.
      </p>

      {/* concept */}
      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold">01 · Concept</h2>
        <div className="mt-4 flex max-w-xl flex-col gap-4 text-[15px] leading-relaxed text-ink-soft">
          <p>
            The site is a set of personal field notes wearing a Matrix
            terminal as a skin. The structure is deliberately simple —
            numbered chapters for tech notes, life notes, travel, photos, and
            the longer version of me — so the theme can be loud where it
            matters and silent where you&apos;re actually reading.
          </p>
          <p>
            The guiding rule for every effect: it has to mean something in
            both worlds. Green is phosphor <em>and</em> the data stream;
            &quot;stable&quot; is a build status <em>and</em> a promise about
            the writing; the globe is a travel log <em>and</em> a map of the
            simulation.
          </p>
        </div>
      </section>

      {/* palette */}
      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold">02 · Palette</h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
          Two rooms, one system. Dark mode is the Matrix: phosphor green on
          near-black, defined in oklch so the greens stay uniform in
          brightness. Light mode is the Construct: the white loading room,
          same tokens, deeper green. Every component reads its colors from
          five CSS variables, which is why the whole site can change
          personality by swapping one block of tokens:
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {swatches.map((swatch) => (
            <div
              key={swatch.name}
              className="flex items-center gap-2 rounded-full border border-line py-1.5 pr-4 pl-2"
            >
              <span
                className="h-5 w-5 rounded-full border border-line"
                style={{ background: `var(${swatch.varName})` }}
              />
              <span className="font-mono text-xs">
                {swatch.name}
                <span className="text-ink-soft"> · {swatch.note}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* typography */}
      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold">03 · Typography</h2>
        <div className="mt-4 flex max-w-xl flex-col gap-4 text-[15px] leading-relaxed text-ink-soft">
          <p>
            <span className="font-mono text-ink">JetBrains Mono</span> carries
            the terminal: headings, labels, metadata, anything the machine
            would say. <span className="text-ink">Newsreader</span>, a serif
            built for long reading, carries everything I say. The pairing is
            the whole thesis — the interface is a computer, the writing is a
            person.
          </p>
        </div>
      </section>

      {/* interactions */}
      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold">
          04 · Interactive systems
        </h2>
        <div className="mt-6 flex flex-col gap-6">
          {interactions.map((item) => (
            <div key={item.name} className="border-l border-line pl-5">
              <h3 className="font-medium">
                {item.name}{" "}
                <span className="font-mono text-xs text-clay">
                  {item.where}
                </span>
              </h3>
              <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-soft">
          All of it respects{" "}
          <code className="rounded bg-paper-raised px-1.5 py-0.5 font-mono text-xs">
            prefers-reduced-motion
          </code>{" "}
          — the rain freezes, the typewriter prints, the scramble skips — and
          every overlay is pointer-transparent, so the theatrics never get
          between you and the text.
        </p>
      </section>

      {/* the road here */}
      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold">
          05 · The road here
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
          This site did not arrive at the Matrix in one step. The honest
          changelog:
        </p>
        <ol className="mt-6 flex flex-col gap-5">
          {iterations.map((iteration) => (
            <li key={iteration.version} className="border-l border-line pl-5">
              <p className="font-mono text-sm text-clay">
                {iteration.version}
              </p>
              <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                {iteration.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* stack & credits */}
      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold">
          06 · Stack &amp; credits
        </h2>
        <div className="mt-4 flex max-w-xl flex-col gap-4 text-[15px] leading-relaxed text-ink-soft">
          <p>
            Next.js 16 with static generation, Tailwind CSS 4 with a
            token-first setup,{" "}
            <Link
              href="https://cobe.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="text-clay underline decoration-line underline-offset-4"
            >
              cobe
            </Link>{" "}
            for the globe, and hand-rolled canvas and CSS for everything else
            that moves. The rain renders off the main thread — an
            OffscreenCanvas in a Web Worker — so it never fights your scroll.
            No analytics, no trackers — nobody is watching you read.
          </p>
          <p>
            The chaptered field-notes structure owes a debt to personal sites
            I admire, and the full-screen globe treatment was inspired by
            another Pham entirely. The Wachowskis own the rest of the
            vocabulary.
          </p>
          <p className="font-mono text-xs text-ink-soft/70">
            {"// end of transmission"}
          </p>
        </div>
      </section>
    </div>
  );
}
