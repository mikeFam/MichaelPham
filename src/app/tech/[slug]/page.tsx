import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNote, techNotes } from "@/data/notes";
import { profile } from "@/data/experience";
import { NoteArticle } from "@/components/notes";

export function generateStaticParams() {
  return techNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return { title: `Tech notes — ${profile.name}` };
  return {
    title: `${note.title} — ${profile.name}`,
    description: note.excerpt,
  };
}

export default async function TechNotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note || note.category !== "tech") notFound();

  const index = techNotes.findIndex((n) => n.slug === slug);
  const next =
    techNotes.length > 1
      ? techNotes[(index + 1) % techNotes.length]
      : undefined;

  return <NoteArticle note={note} next={next} />;
}
