import type { ReactNode } from "react";
import Link from "next/link";
import {
  profile,
  experience,
  education,
  recommendations,
  ventures,
} from "@/content/resume";
import { SITE_URL } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

const stats = [
  { value: "iPhone", label: "supply planned at Apple" },
  { value: "$2M", label: "revenue growth driven at Navi" },
  { value: "70%", label: "less manual reporting, automated" },
  { value: "15+", label: "pipelines running in production" },
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Usman Rehan",
  jobTitle: "Analytics Engineer",
  worksFor: { "@type": "Organization", name: "Navi" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Austin",
    addressRegion: "TX",
    addressCountry: "US",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Texas Tech University",
  },
  url: SITE_URL,
  sameAs: [profile.links.github, profile.links.linkedin],
};

function LinkArrow() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className="transition-transform group-hover/link:translate-x-0.5"
    >
      <path
        d="M2.5 6h7M6.5 3l3 3-3 3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center text-xs font-medium uppercase tracking-[0.2em] text-muted">
      <span className="mr-3 inline-block h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

export default function Home() {
  const featuredRecs = recommendations.filter((r) => r.featured);

  return (
    <>
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden">
          <div className="mx-auto flex min-h-[86vh] w-full max-w-5xl flex-col justify-center px-6 py-24">
            <p
              className="rise flex items-center text-xs font-medium uppercase tracking-[0.2em] text-muted"
              style={{ animationDelay: "0.05s" }}
            >
              <span className="mr-3 inline-block h-px w-8 bg-accent" />
              Chemical engineer turned analytics engineer
            </p>

            <h1
              className="rise mt-7 max-w-3xl font-serif text-4xl font-normal leading-[1.06] tracking-[-0.02em] sm:text-6xl"
              style={{ animationDelay: "0.15s" }}
            >
              Data into decisions.
              <br />
              <span className="italic text-accent">
                Decisions into companies.
              </span>
            </h1>

            <p
              className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted"
              style={{ animationDelay: "0.25s" }}
            >
              I trained as a chemical engineer. I fell for the data. Now I build
              the data platform behind broadband and telecom pricing at Navi,
              after forecasting iPhone supply at Apple. On the side I run a
              dessert brand, and build data and web products for the businesses
              and non-profits I work with.
            </p>

            <div
              className="rise mt-9 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "0.35s" }}
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent-hover"
              >
                See the work
              </a>
              <a
                href="#contact"
                className="text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* Signature data motif */}
          <div
            className="pointer-events-none absolute bottom-10 right-0 -z-10 w-full max-w-[640px]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 45%)",
              maskImage: "linear-gradient(to right, transparent, black 45%)",
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 640 120" fill="none" className="h-[120px] w-full">
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.10" />
                  <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,96 L80,90 L160,98 L240,74 L320,80 L400,54 L480,62 L560,34 L640,22 L640,120 L0,120 Z"
                fill="url(#area)"
              />
              <path
                className="draw"
                d="M0,96 L80,90 L160,98 L240,74 L320,80 L400,54 L480,62 L560,34 L640,22"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.55"
              />
            </svg>
          </div>
        </section>

        {/* ---------- Stat band ---------- */}
        <section className="border-y border-line">
          <Reveal className="mx-auto grid max-w-5xl grid-cols-2 gap-px bg-line md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-paper px-6 py-10">
                <div className="font-serif text-4xl tracking-tight">
                  {s.value}
                </div>
                <div className="mt-2 text-sm leading-snug text-muted">
                  {s.label}
                </div>
              </div>
            ))}
          </Reveal>
        </section>

        {/* ---------- The arc ---------- */}
        <section id="about" className="scroll-mt-24">
          <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
            <Reveal>
              <SectionLabel>The arc</SectionLabel>
              <div className="mt-8 grid gap-10 md:grid-cols-[1fr_1.4fr]">
                <h2 className="font-serif text-3xl leading-tight tracking-[-0.01em] sm:text-4xl">
                  Engineer by training. Builder by instinct.
                </h2>
                <div className="space-y-5 text-lg leading-relaxed text-muted">
                  <p>
                    I started in chemical engineering at Texas Tech. My first
                    jobs were on plant floors and process lines. Ethicon.
                    Solvay. Messer. I kept noticing the same thing. The
                    bottleneck was never the chemistry. It was the data.
                  </p>
                  <p>
                    So I followed it. I taught myself Python, SQL, and the
                    tools around them. I clustered a thousand delivery sites to
                    cut cost. I turned an hour of reporting into a few minutes.
                    Then Apple brought me on to forecast iPhone supply, and I
                    sat in the room where the numbers met the decisions.
                  </p>
                  <p>
                    Today I build the data platform at Navi. And I use the same
                    instinct outside of it — running a dessert brand, and
                    building the products and pipelines other businesses and
                    non-profits need. The throughline has never changed. Find
                    the signal. Make the call. Build the thing.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Work ---------- */}
        <section id="work" className="scroll-mt-24 border-t border-line bg-card/40">
          <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
            <Reveal>
              <SectionLabel>Experience</SectionLabel>
              <h2 className="mt-8 font-serif text-3xl leading-tight tracking-[-0.01em] sm:text-4xl">
                Where the work happened.
              </h2>
            </Reveal>

            <div className="mt-14 space-y-12">
              {experience.map((pos) => (
                <Reveal key={pos.company}>
                  <div className="grid gap-4 border-t border-line pt-8 md:grid-cols-[0.85fr_2fr]">
                    <div>
                      <div className="font-serif text-xl tracking-tight">
                        {pos.url ? (
                          <a
                            href={pos.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-baseline gap-1.5 transition-colors hover:text-accent"
                          >
                            {pos.company}
                            <LinkArrow />
                          </a>
                        ) : (
                          pos.company
                        )}
                      </div>
                      {pos.span && (
                        <div className="mt-1 text-[13px] leading-snug text-faint">
                          {pos.span}
                        </div>
                      )}
                    </div>

                    <div className="space-y-6">
                      {pos.roles.map((role) => (
                        <div key={`${role.title}-${role.start}`}>
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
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
                                      className="underline-offset-4 transition-colors hover:text-accent hover:underline"
                                    >
                                      {role.org}
                                    </a>
                                  ) : (
                                    role.org
                                  )}
                                </>
                              ) : null}
                            </span>
                            <span className="text-[13px] text-muted">
                              {role.start} to {role.end}
                            </span>
                          </div>
                          {role.location && (
                            <div className="mt-0.5 text-[13px] text-faint">
                              {role.location}
                            </div>
                          )}
                          {role.bullets && (
                            <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
                              {role.bullets.map((b, i) => (
                                <li key={i} className="relative pl-5">
                                  <span className="absolute left-0 top-[0.6rem] h-1 w-1 rounded-full bg-accent" />
                                  {b}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-12 border-t border-line pt-8 text-[15px] text-muted">
                <span className="text-ink">{education[0].degree}</span>,{" "}
                <a
                  href={education[0].schoolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  {education[0].school}
                </a>
                . {education[0].years}.
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Ventures ---------- */}
        <section id="ventures" className="scroll-mt-24">
          <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
            <Reveal>
              <SectionLabel>Ventures</SectionLabel>
              <h2 className="mt-8 font-serif text-3xl leading-tight tracking-[-0.01em] sm:text-4xl">
                Things I have built.
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
                Analysis is the day job. Building is the rest of it.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-4 sm:grid-cols-2">
              {ventures.map((v, i) => (
                <Reveal key={v.name} delay={i * 0.05}>
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-card p-7 transition-colors hover:border-ink/20">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-serif text-xl tracking-tight">
                        {v.name}
                      </span>
                      <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-[11px] uppercase tracking-wider text-faint">
                        {v.role}
                      </span>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">
                      {v.blurb}
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-[13px]">
                      {v.caseStudy ? (
                        <Link
                          href={v.caseStudy}
                          className="group/link inline-flex items-center gap-1.5 text-accent transition-colors hover:text-accent-hover"
                        >
                          Read the case study
                          <LinkArrow />
                        </Link>
                      ) : null}
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 text-faint transition-colors hover:text-ink"
                      >
                        {v.urlLabel}
                        <LinkArrow />
                      </a>
                      {v.siteUrl ? (
                        <a
                          href={v.siteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-1.5 text-faint transition-colors hover:text-ink"
                        >
                          {v.siteLabel}
                          <LinkArrow />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Recommendations ---------- */}
        <section className="border-t border-line bg-card/40">
          <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
            <Reveal>
              <SectionLabel>In their words</SectionLabel>
            </Reveal>
            <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
              {featuredRecs.map((r, i) => (
                <Reveal key={r.author} delay={i * 0.08}>
                  <figure className="flex h-full flex-col">
                    <blockquote className="font-serif text-xl leading-snug tracking-[-0.01em]">
                      “{r.pullQuote}”
                    </blockquote>
                    <figcaption className="mt-5 text-sm">
                      <div className="text-ink">{r.author}</div>
                      <div className="mt-0.5 text-[13px] leading-snug text-muted">
                        {r.authorTitle}
                      </div>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="scroll-mt-24">
          <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
            <Reveal>
              <SectionLabel>Contact</SectionLabel>
              <h2 className="mt-8 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.02em] sm:text-5xl">
                Let us build something worth measuring.
              </h2>
              <a
                href={`mailto:${profile.email}`}
                className="mt-8 inline-block border-b border-accent pb-1 text-lg text-ink transition-colors hover:text-accent"
              >
                {profile.email}
              </a>
              <div className="mt-6 flex flex-wrap gap-5 text-sm text-muted">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  GitHub
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  LinkedIn
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </>
  );
}
