import type { Metadata } from "next";
import Link from "next/link";
import {
  profile,
  summary,
  experience,
  education,
  skillGroups,
  achievements,
} from "@/content/resume";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "Résumé · Usman Rehan",
  description:
    "Résumé of Usman Rehan. Analytics engineer and data platform engineer. Apple, Navi, and products built for brands and non-profits on the side.",
};

export default function ResumePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10 print:py-0">
      {/* Screen-only top bar */}
      <div className="mb-10 flex items-center justify-between print:hidden">
        <Link
          href="/"
          className="text-[13px] text-muted transition-colors hover:text-ink"
        >
          ← Back to site
        </Link>
        <PrintButton className="rounded-full bg-accent px-4 py-2 text-[13px] font-medium text-paper transition-colors hover:bg-accent-hover" />
      </div>

      {/* Header */}
      <header className="border-b border-line pb-6">
        <h1 className="font-serif text-4xl tracking-[-0.02em]">
          {profile.name}
        </h1>
        <p className="mt-1 text-lg text-muted">{profile.currentTitle}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted">
          <span>{profile.location}</span>
          <a href={`tel:${profile.phone}`} className="hover:text-ink">
            {profile.phone}
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-ink">
            {profile.email}
          </a>
          <a
            href={profile.links.linkedin}
            className="hover:text-ink"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/usman-rehan
          </a>
          <a
            href={profile.links.github}
            className="hover:text-ink"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/UsmanRehans
          </a>
        </div>
      </header>

      {/* Summary */}
      <section className="mt-6">
        <p className="text-[15px] leading-relaxed text-ink/90">{summary}</p>
      </section>

      {/* Experience */}
      <section className="mt-8">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Experience
        </h2>
        <div className="mt-4 space-y-6">
          {experience.map((pos) => (
            <div key={pos.company} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="font-serif text-lg tracking-tight">
                  {pos.url ? (
                    <a
                      href={pos.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {pos.company}
                    </a>
                  ) : (
                    pos.company
                  )}
                </span>
                {pos.span ? (
                  <span className="text-[12px] text-faint">{pos.span}</span>
                ) : null}
              </div>
              <div className="mt-2 space-y-3">
                {pos.roles.map((role) => (
                  <div key={`${role.title}-${role.start}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <span className="font-medium text-ink">
                        {role.title}
                        {role.org ? (
                          <>
                            {" · "}
                            {role.orgUrl ? (
                              <a
                                href={role.orgUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline-offset-4 hover:underline"
                              >
                                {role.org}
                              </a>
                            ) : (
                              role.org
                            )}
                          </>
                        ) : null}
                      </span>
                      <span className="text-[12px] text-muted">
                        {role.start} to {role.end}
                      </span>
                    </div>
                    {role.location ? (
                      <div className="text-[12px] text-faint">
                        {role.location}
                      </div>
                    ) : null}
                    {role.bullets ? (
                      <ul className="mt-1.5 space-y-1 text-[13.5px] leading-relaxed text-muted">
                        {role.bullets.map((b, i) => (
                          <li key={i} className="relative pl-4">
                            <span className="absolute left-0 top-[0.55rem] h-1 w-1 rounded-full bg-accent" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="mt-8 break-inside-avoid">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Achievements
        </h2>
        <ul className="mt-3 grid gap-1.5 text-[13.5px] leading-relaxed text-muted sm:grid-cols-2">
          {achievements.map((a, i) => (
            <li key={i} className="relative pl-4">
              <span className="absolute left-0 top-[0.55rem] h-1 w-1 rounded-full bg-accent" />
              {a}
            </li>
          ))}
        </ul>
      </section>

      {/* Education + Skills */}
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <section className="break-inside-avoid">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Education
          </h2>
          {education.map((e) => (
            <div key={e.school} className="mt-3">
              <div className="font-medium text-ink">{e.school}</div>
              <div className="text-[13.5px] text-muted">{e.degree}</div>
              <div className="text-[12px] text-faint">{e.years}</div>
              {e.note ? (
                <div className="mt-1 text-[12px] text-faint">{e.note}</div>
              ) : null}
            </div>
          ))}
        </section>
        <section className="break-inside-avoid">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Technical skills
          </h2>
          <dl className="mt-3 space-y-2">
            {skillGroups.map((g) => (
              <div key={g.label} className="text-[13px]">
                <dt className="font-medium text-ink">{g.label}</dt>
                <dd className="text-muted">{g.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <p className="mt-10 text-[11px] text-faint print:hidden">
        Tip: “Download PDF” opens your browser’s print dialog. Choose “Save as
        PDF.”
      </p>
    </div>
  );
}
