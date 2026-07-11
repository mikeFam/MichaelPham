import type { Metadata } from "next";
import { photoMonths } from "@/data/personal";
import { profile } from "@/data/experience";
import { ChapterHeading } from "@/components/notes";
import { PhotoTile } from "@/components/PhotoTile";

export const metadata: Metadata = {
  title: `Photos — ${profile.name}`,
  description: "Light studies: the world through my eyes, one frame at a time.",
};

export default function PhotosPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <ChapterHeading number="04" title="Light studies" />
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
        The world through my eyes, one frame at a time. Placeholder frames for
        now — drop real photos into{" "}
        <code className="rounded bg-paper-raised px-1.5 py-0.5 font-mono text-xs">
          /public/photos
        </code>{" "}
        and swap them in.
      </p>

      <div className="mt-10 flex flex-col gap-12">
        {photoMonths.map((group) => (
          <section key={group.month}>
            <h2 className="flex items-baseline gap-3 border-b border-line pb-3 font-serif text-xl font-semibold">
              {group.month}
              <span className="font-mono text-xs font-normal text-ink-soft">
                {group.frames.length}{" "}
                {group.frames.length === 1 ? "frame" : "frames"}
              </span>
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {group.frames.map((frame) => (
                <PhotoTile key={frame.id} photo={frame} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
