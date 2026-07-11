import type { Metadata } from "next";
import Link from "next/link";
import {
  certifications,
  education,
  experience,
  profile,
  skills,
} from "@/data/experience";
import { ChapterHeading } from "@/components/notes";
import { PipelineScene } from "@/components/scenes/PipelineScene";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: `About — ${profile.name}`,
  description: profile.summary,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <ChapterHeading number="05" title="The slightly longer version" />

      <div className="mt-6 flex max-w-xl flex-col gap-4 text-[15px] leading-relaxed text-ink-soft">
        <p>
          I&apos;m Michael — a data engineer with 5+ years building and
          operating production-grade data platforms across banking,
          consulting, and AI startups. Deep in Airflow orchestration,
          Spark-based processing, and CI/CD automation, with ownership of
          large-scale pipelines, platform upgrades, and production operations.
        </p>
        <p>
          I care about reliability, boring-on-purpose infrastructure, and
          making the good path the only path. Lately I&apos;ve been leaning
          hard into AI-assisted development workflows — for testing,
          migrations, and delivery — and writing up what actually works.
        </p>
        <p>
          Unplugged from Auckland, redeployed to Melbourne. Off the clock
          it&apos;s running, the gym, travel, and getting phở broth right.
        </p>
      </div>

      <PipelineScene />

      {/* experience */}
      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold">Experience</h2>
        <div className="mt-8 flex flex-col gap-12">
          {experience.map((job) => (
            <div
              key={`${job.company}-${job.start}`}
              className="relative border-l border-line pl-6"
            >
              <span className="absolute top-2 -left-[4.5px] h-2 w-2 rounded-full bg-clay" />
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-lg font-medium">
                  {job.role}{" "}
                  <span className="text-ink-soft">· {job.company}</span>
                </h3>
                <span className="font-mono text-xs text-ink-soft">
                  {job.start} — {job.end}
                </span>
              </div>
              {job.blurb && (
                <p className="mt-2 text-sm text-ink-soft italic">{job.blurb}</p>
              )}
              <div className="mt-4 flex flex-col gap-5">
                {job.projects.map((project, i) => (
                  <div key={i}>
                    {project.title && (
                      <p className="text-sm font-medium">{project.title}</p>
                    )}
                    <ul className="mt-2 flex flex-col gap-2">
                      {project.bullets.map((bullet, j) => (
                        <li
                          key={j}
                          className="text-sm leading-relaxed text-ink-soft"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 font-mono text-xs text-clay/80">
                      {project.tech.map((t) => `#${t.toLowerCase().replaceAll(" ", "-")}`).join(" ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* skills */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold">Skills</h2>
        <div className="mt-5 flex flex-col gap-3">
          {skills.map((group) => (
            <p key={group.category} className="text-[15px] leading-relaxed">
              <span className="font-medium">{group.category}:</span>{" "}
              <span className="text-ink-soft">{group.items.join(", ")}</span>
            </p>
          ))}
        </div>
      </section>

      {/* education & certifications */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold">
          Education &amp; certifications
        </h2>
        <div className="mt-5 flex flex-col gap-2 text-[15px]">
          {education.map((item) => (
            <p key={item.school}>
              {item.credential}{" "}
              <span className="text-ink-soft">· {item.school}</span>
            </p>
          ))}
          {certifications.map((cert) => (
            <p key={cert.name} className="text-ink-soft">
              {cert.name} · {cert.issuer}
            </p>
          ))}
        </div>
      </section>

      {/* finding me */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold">Finding me</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink-soft transition hover:border-clay hover:text-clay"
          >
            <MailIcon className="h-4 w-4" />
            {profile.email}
          </Link>
          <Link
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink-soft transition hover:border-clay hover:text-clay"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </Link>
          <Link
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink-soft transition hover:border-clay hover:text-clay"
          >
            <LinkedinIcon className="h-4 w-4" />
            LinkedIn
          </Link>
        </div>
      </section>
    </div>
  );
}
