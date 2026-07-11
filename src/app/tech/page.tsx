import type { Metadata } from "next";
import { techNotes } from "@/data/notes";
import { profile } from "@/data/experience";
import { ChapterHeading, NoteList } from "@/components/notes";

export const metadata: Metadata = {
  title: `Tech notes — ${profile.name}`,
  description:
    "Notes on data engineering: Airflow, Spark, dbt, and running platforms in production.",
};

export default function TechPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <ChapterHeading number="01" title="Tech notes" />
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
        Mostly Airflow, Spark, and the unglamorous parts of running data
        platforms at scale — written up when there&apos;s a lesson worth
        keeping. Stable builds, patched occasionally.
      </p>
      <div className="mt-8 border-t border-line">
        <NoteList items={techNotes} />
      </div>
    </div>
  );
}
