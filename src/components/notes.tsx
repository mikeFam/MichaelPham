import Link from "next/link";
import { formatNoteDate, type Note } from "@/data/notes";
import { ArrowRightIcon } from "@/components/icons";

export function ChapterHeading({
  number,
  title,
  allHref,
}: {
  number: string;
  title: string;
  allHref?: string;
}) {
  return (
    <div className="flex items-baseline justify-between">
      <h2 className="font-serif text-2xl font-semibold">
        <span className="mr-3 font-mono text-sm font-normal text-clay">
          Ch. {number}
        </span>
        {title}
      </h2>
      {allHref && (
        <Link
          href={allHref}
          className="text-sm text-ink-soft transition hover:text-clay"
        >
          All entries →
        </Link>
      )}
    </div>
  );
}

export function NoteList({ items }: { items: Note[] }) {
  return (
    <ol className="mt-2 flex flex-col divide-y divide-line/70">
      {items.map((note, i) => (
        <li key={note.slug}>
          <Link
            href={`/${note.category}/${note.slug}`}
            className="group flex gap-5 py-6"
          >
            <span className="pt-1 font-mono text-sm text-line transition group-hover:text-clay">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex-1">
              <h3 className="font-serif text-xl font-medium transition group-hover:text-clay">
                {note.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
                {note.excerpt}
              </p>
              <p className="mt-2 font-mono text-xs text-ink-soft/80">
                {formatNoteDate(note.date)} · {note.readMinutes} min read ·{" "}
                <span className="text-sage">stable</span>
                {note.tags.map((tag) => (
                  <span key={tag} className="ml-2 text-clay/80">
                    #{tag}
                  </span>
                ))}
              </p>
            </div>
            <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-ink-soft/50 transition group-hover:translate-x-1 group-hover:text-clay" />
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function NoteArticle({ note, next }: { note: Note; next?: Note }) {
  return (
    <article className="mx-auto max-w-2xl px-6 py-16 sm:py-20">
      <Link
        href={`/${note.category}`}
        className="text-sm text-ink-soft transition hover:text-clay"
      >
        ← {note.category === "tech" ? "Tech notes" : "Life notes"}
      </Link>

      <p className="mt-8 font-mono text-xs text-ink-soft">
        {formatNoteDate(note.date)} · {note.readMinutes} min read ·{" "}
        <span className="text-sage">stable</span>
      </p>

      <h1 className="mt-3 text-balance font-serif text-4xl leading-tight font-semibold sm:text-5xl">
        {note.title}
      </h1>

      <p className="mt-4 font-mono text-xs">
        {note.tags.map((tag) => (
          <span key={tag} className="mr-3 text-clay/80">
            #{tag}
          </span>
        ))}
      </p>

      <div className="mt-10 flex flex-col gap-6">
        {note.content.map((paragraph, i) => (
          <p key={i} className="text-lg leading-relaxed text-ink-soft">
            {paragraph}
          </p>
        ))}
      </div>

      <p className="mt-12 text-center font-mono text-xs text-ink-soft/60">
        {"// end of transmission"}
      </p>

      {next && (
        <Link
          href={`/${next.category}/${next.slug}`}
          className="group mt-10 flex items-center justify-between rounded-xl border border-line bg-paper-raised/60 p-6 transition hover:border-clay"
        >
          <div>
            <p className="font-mono text-xs tracking-wide text-ink-soft uppercase">
              Next up
            </p>
            <p className="mt-2 font-serif text-xl">{next.title}</p>
          </div>
          <ArrowRightIcon className="h-5 w-5 shrink-0 text-clay transition group-hover:translate-x-1" />
        </Link>
      )}
    </article>
  );
}
