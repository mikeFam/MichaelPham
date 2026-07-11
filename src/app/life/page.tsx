import type { Metadata } from "next";
import { lifeNotes } from "@/data/notes";
import { profile } from "@/data/experience";
import { ChapterHeading, NoteList } from "@/components/notes";

export const metadata: Metadata = {
  title: `Life notes — ${profile.name}`,
  description:
    "Notes on running, lifting, moving countries, and writing in public.",
};

export default function LifePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <ChapterHeading number="02" title="Life notes" />
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
        Life outside the terminal — running, lifting, moving countries, and
        learning to write in public.
      </p>
      <div className="mt-8 border-t border-line">
        <NoteList items={lifeNotes} />
      </div>
    </div>
  );
}
