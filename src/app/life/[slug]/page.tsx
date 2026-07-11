import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNote, lifeNotes } from "@/data/notes";
import { profile } from "@/data/experience";
import { NoteArticle } from "@/components/notes";

export function generateStaticParams() {
  return lifeNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return { title: `Life notes — ${profile.name}` };
  return {
    title: `${note.title} — ${profile.name}`,
    description: note.excerpt,
  };
}

export default async function LifeNotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note || note.category !== "life") notFound();

  const index = lifeNotes.findIndex((n) => n.slug === slug);
  const next =
    lifeNotes.length > 1
      ? lifeNotes[(index + 1) % lifeNotes.length]
      : undefined;

  return <NoteArticle note={note} next={next} />;
}
