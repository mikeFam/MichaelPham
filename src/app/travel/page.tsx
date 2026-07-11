import type { Metadata } from "next";
import { beenThere, somedayList, travelStats } from "@/data/personal";
import { profile } from "@/data/experience";
import { ChapterHeading } from "@/components/notes";
import { TravelGlobe } from "@/components/TravelGlobe";

export const metadata: Metadata = {
  title: `Travel — ${profile.name}`,
  description: "Expedition log: places visited and the someday list.",
};

export default function TravelPage() {
  const totalStops = beenThere.reduce((n, c) => n + c.stops.length, 0);

  return (
    <div className="relative">
      {/* full-screen globe, pinned while the log scrolls over it */}
      <div className="sticky top-0 h-svh overflow-hidden">
        <TravelGlobe />
      </div>

      <div className="pointer-events-none relative z-10 -mt-[100svh]">
        {/* hero, pinned to the bottom of the first screen */}
        <header className="mx-auto flex h-svh max-w-3xl flex-col justify-end px-6 pb-14">
          <ChapterHeading number="03" title="Expedition log" />
          <p className="mt-4 font-mono text-xs text-ink-soft">
            Melbourne · home
          </p>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            Aiming for a new country every year. Equal parts hiking trails,
            hawker markets, and finding the local specialty coffee spot.
          </p>
          <p className="mt-6 font-mono text-xs text-ink-soft">
            13 cities · 4 routes from home · drag to rotate · scroll for the
            log ↓
          </p>
        </header>

        {/* the log, sliding over the pinned globe */}
        <div className="pointer-events-auto border-t border-line bg-paper">
          <div className="mx-auto max-w-3xl px-6 py-16">
            {/* stats */}
            <div className="grid grid-cols-3 gap-6 border-b border-line pb-8">
              {travelStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl text-clay">{stat.value}</p>
                  <p className="mt-1 font-mono text-xs text-ink-soft">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* been there */}
            <section className="mt-12">
              <h2 className="font-serif text-2xl font-semibold">
                Been there{" "}
                <span className="font-mono text-sm font-normal text-ink-soft">
                  ({totalStops} stops)
                </span>
              </h2>
              <div className="mt-6 flex flex-col gap-8">
                {beenThere.map((country) => (
                  <div key={country.country}>
                    <h3 className="font-medium">
                      <span className="mr-2">{country.flag}</span>
                      {country.country}
                      <span className="ml-2 font-mono text-xs text-ink-soft">
                        {country.stops.length}{" "}
                        {country.stops.length === 1 ? "stop" : "stops"}
                      </span>
                    </h3>
                    <ul className="mt-3 flex flex-col gap-2 border-l border-line pl-5">
                      {country.stops.map((stop) => (
                        <li key={stop.place} className="text-[15px]">
                          <span className="text-ink">{stop.place}</span>
                          {stop.note && (
                            <span className="text-ink-soft italic">
                              {" "}
                              — {stop.note}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* someday list */}
            <section className="mt-14 border-t border-line pt-10">
              <h2 className="font-serif text-2xl font-semibold">
                The someday list{" "}
                <span className="font-mono text-sm font-normal text-ink-soft">
                  ({somedayList.length} dreams)
                </span>
              </h2>
              <ul className="mt-5 flex flex-wrap gap-3">
                {somedayList.map((item) => (
                  <li
                    key={item.place}
                    className="rounded-full border border-line px-4 py-1.5 text-sm text-ink-soft"
                  >
                    <span className="mr-1.5">{item.flag}</span>
                    {item.place}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
