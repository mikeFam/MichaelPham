import Link from "next/link";
import { currently, heroStats } from "@/data/personal";
import { lifeNotes, techNotes } from "@/data/notes";
import { ChapterHeading, NoteList } from "@/components/notes";
import { CursorGlyphs } from "@/components/CursorGlyphs";
import { MatrixRain } from "@/components/MatrixRain";
import { Scramble } from "@/components/Scramble";
import { TypeLine } from "@/components/TypeLine";

const moreChapters = [
  {
    number: "03",
    title: "Expedition log",
    href: "/travel",
    description: "13 cities on a spinning globe, 4 routes from home.",
  },
  {
    number: "04",
    title: "Light studies",
    href: "/photos",
    description: "The world through my eyes, one frame at a time.",
  },
  {
    number: "05",
    title: "The longer version",
    href: "/about",
    description: "Experience, skills, and what fills the rest of the week.",
  },
];

export default function Home() {
  return (
    <>
      <CursorGlyphs />

      {/* hero — full first screen, rain behind */}
      <section className="relative">
        <MatrixRain />
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-9rem)] max-w-3xl flex-col justify-center px-6 py-16">
          <TypeLine className="min-h-5 font-mono text-sm text-ink-soft" />

          <h1 className="mt-6 text-balance font-serif text-5xl font-semibold tracking-tight sm:text-7xl">
            <Scramble text="There is no downtime" auto />
            <span className="text-clay">.</span>
          </h1>

          <p className="mt-5 font-mono text-sm text-ink-soft">
            &gt; currently:{" "}
            <span className="currently text-sage" style={{ minWidth: "18ch" }}>
              {currently.map((phrase) => (
                <span key={phrase} className="currently-word">
                  {phrase}
                </span>
              ))}
              {/* spacer keeps the line height */}
              <span className="invisible">{currently[0]}</span>
            </span>
            <span className="cursor-blink text-clay">▍</span>
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            <em className="font-medium text-ink not-italic">
              I&apos;m Michael — a data engineer with a platform soul
            </em>
            , building across Python, Spark, Airflow, and the modern data
            stack. These are my field notes: data, running, travel, and
            whatever else the simulation serves up.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/tech"
              className="rounded-full bg-ink px-5 py-2.5 font-mono text-sm font-medium text-paper transition hover:bg-clay"
            >
              Jack in →
            </Link>
            <Link
              href="/about"
              className="text-sm text-ink-soft underline decoration-line underline-offset-4 transition hover:text-clay"
            >
              About me
            </Link>
          </div>

          <p className="mt-14 font-mono text-xs text-ink-soft/60">
            scroll ↓
          </p>
        </div>
      </section>

      {/* stats band */}
      <section className="border-y border-line bg-paper-raised/50">
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-x-6 gap-y-8 px-6 py-10 sm:grid-cols-4">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-3xl text-clay">{stat.value}</p>
              <p className="mt-1 font-mono text-xs text-ink-soft">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 pb-20">
        {/* Ch. 01 — tech notes */}
        <section className="mt-14 rounded-2xl border border-line bg-paper-raised/30 p-6 sm:p-8">
          <ChapterHeading number="01" title="Tech notes" allHref="/tech" />
          <NoteList items={techNotes.slice(0, 3)} />
        </section>

        {/* Ch. 02 — life notes */}
        <section className="mt-10 rounded-2xl border border-line bg-paper-raised/30 p-6 sm:p-8">
          <ChapterHeading number="02" title="Life notes" allHref="/life" />
          <NoteList items={lifeNotes.slice(0, 2)} />
        </section>

        {/* the rest of the chapters */}
        <section className="mt-14">
          <p className="font-mono text-xs tracking-widest text-ink-soft uppercase">
            More chapters
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {moreChapters.map((chapter) => (
              <Link
                key={chapter.href}
                href={chapter.href}
                className="group rounded-xl border border-line p-5 transition hover:border-clay"
              >
                <p className="font-mono text-xs text-clay">
                  Ch. {chapter.number}
                </p>
                <h2 className="mt-2 font-serif text-lg font-medium transition group-hover:text-clay">
                  {chapter.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {chapter.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
