import Link from "next/link";
import { profile } from "@/data/experience";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons";

function seasonNow() {
  // Southern hemisphere seasons
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return "autumn";
  if (month >= 5 && month <= 7) return "winter";
  if (month >= 8 && month <= 10) return "spring";
  return "summer";
}

function lastTransmission() {
  return new Date().toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function Footer() {
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-wide text-ink-soft">
            {seasonNow()} · last transmission {lastTransmission()}
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            © {new Date().getFullYear()} {profile.name}. Transmitting from
            Melbourne, Australia.
          </p>
          <p className="mt-1 text-xs text-ink-soft/70">
            Set in JetBrains Mono &amp; Newsreader ·{" "}
            <Link
              href="/colophon"
              className="underline decoration-line underline-offset-2 transition hover:text-clay"
            >
              How this site was made
            </Link>{" "}
            · There is no spoon
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition hover:border-clay hover:text-clay"
          >
            <MailIcon className="h-4 w-4" />
          </Link>
          <Link
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition hover:border-clay hover:text-clay"
          >
            <GithubIcon className="h-4 w-4" />
          </Link>
          <Link
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition hover:border-clay hover:text-clay"
          >
            <LinkedinIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
