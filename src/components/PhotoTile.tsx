import type { PhotoPlaceholder } from "@/data/personal";

const toneMap: Record<PhotoPlaceholder["tone"], string> = {
  clay: "from-clay/35 via-clay/15 to-transparent",
  sage: "from-sage/35 via-sage/15 to-transparent",
  gold: "from-gold/40 via-gold/15 to-transparent",
  ink: "from-ink/25 via-ink/10 to-transparent",
};

export function PhotoTile({ photo }: { photo: PhotoPlaceholder }) {
  return (
    <figure
      className={`group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border border-line bg-paper-raised ${
        photo.wide ? "sm:aspect-[8/5] sm:col-span-2" : ""
      }`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${toneMap[photo.tone]}`}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, currentColor 0, currentColor 1px, transparent 1px, transparent 14px)",
          color: "var(--color-line)",
        }}
      />
      <figcaption className="relative z-10 p-4 text-xs text-ink-soft">
        {photo.caption}
      </figcaption>
    </figure>
  );
}
