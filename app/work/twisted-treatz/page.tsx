import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { twistedTreatz, ttPlatforms } from "@/content/public-portfolio";

const TITLE = "Twisted Treatz · A dessert brand run like a data problem";
const DESCRIPTION =
  "How a multi-channel candy brand got a real data platform: five marketplaces, no shared SKU, one warehouse, and a human review gate that keeps the numbers honest.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/work/twisted-treatz" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article" },
};

const stats = [
  { value: twistedTreatz.revenueHeadline, label: "net marketplace sales, Jan to May 2026" },
  { value: "5", label: "sales channels in one warehouse" },
  { value: "$30K", label: "seed the brand started from" },
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center text-xs font-medium uppercase tracking-[0.2em] text-muted">
      <span className="mr-3 inline-block h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-8 font-serif text-3xl leading-tight tracking-[-0.01em] sm:text-4xl">
      {children}
    </h2>
  );
}

const pipeline = [
  {
    step: "Land",
    detail:
      "Shopify pulls itself through the Admin API on a scheduler. Amazon, TikTok Shop, and Temu land as order-line exports dropped into Drive — file identity is the Drive file id, never the filename, because the accounts team names things however they like.",
  },
  {
    step: "Log",
    detail:
      "An ingest log guarantees each file loads exactly once. Re-exports supersede by (platform, store, period) rather than appending, so a corrected export replaces the bad one instead of double-counting it.",
  },
  {
    step: "Unify",
    detail:
      "Raw payloads are stored as-is, then standardized into one order-line table: order id, date, platform, platform SKU, master SKU, quantity, gross revenue, fees where the platform reports them.",
  },
  {
    step: "Check",
    detail:
      "QA runs before anything is trusted: duplicate order ids, rows with no master-SKU mapping, week totals against platform-reported totals, and gaps in the date coverage.",
  },
  {
    step: "Gate",
    detail:
      "A human reads the QA report and the unmapped-SKU list, and approves. Only then does the reviewed view publish. Nothing reaches the dashboard that a person has not signed off on.",
  },
];

export default function TwistedTreatzCaseStudy() {
  return (
    <>
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        {/* Hero */}
        <section className="border-b border-line">
          <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:py-32">
            <Reveal>
              <Label>Case study</Label>
              <h1 className="mt-8 max-w-3xl font-serif text-4xl font-normal leading-[1.06] tracking-[-0.02em] sm:text-6xl">
                A dessert brand,
                <br />
                <span className="italic text-accent">run like a data problem.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
                Twisted Treatz is a chocolate and candy manufacturer and distributor
                out of Houston. I am a founder, and I built its data platform. Five
                sales channels, none of which agree on what a product is called, all
                reconciled into one warehouse that the business actually runs on.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-faint">
                <a
                  href="https://twistedtreatz.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  twistedtreatz.com
                </a>
                <a
                  href="https://inventory.twistedtreatz.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  inventory.twistedtreatz.com
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-line bg-card/40">
          <div className="mx-auto grid w-full max-w-5xl gap-8 px-6 py-14 sm:grid-cols-3">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div>
                  <div className="font-serif text-3xl tracking-tight sm:text-4xl">
                    {s.value}
                  </div>
                  <div className="mt-2 text-[13px] leading-snug text-muted">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Problem */}
        <section>
          <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:py-28">
            <Reveal>
              <Label>The problem</Label>
              <H2>Five channels, five different truths.</H2>
              <div className="mt-8 max-w-2xl space-y-5 text-[17px] leading-relaxed text-muted">
                <p>
                  The brand sells on Shopify, Amazon, TikTok Shop, Temu, and through
                  gas-station bulk distribution. Temu alone runs five separate
                  storefronts. Every channel reports sales in its own shape, on its own
                  schedule, under its own product names — and Temu has no public API at
                  all.
                </p>
                <p>
                  So the real question was never &ldquo;how many did we sell.&rdquo; It
                  was &ldquo;how many of <em>this</em> did we sell, across everywhere,
                  this week&rdquo; — and nobody could answer it without a person
                  spending a day in spreadsheets and still guessing at the SKU matching.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Pipeline */}
        <section className="border-y border-line bg-card/40">
          <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:py-28">
            <Reveal>
              <Label>The pipeline</Label>
              <H2>Drop to dashboard.</H2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                Built on Google Cloud — Cloud Scheduler and Cloud Functions into
                BigQuery, credentials in Secret Manager. Five stages, and the last one
                is a person.
              </p>
            </Reveal>

            <ol className="mt-14 space-y-px">
              {pipeline.map((p, i) => (
                <Reveal key={p.step} delay={i * 0.05}>
                  <li className="grid gap-3 border-t border-line py-7 md:grid-cols-[0.5fr_2fr] md:gap-8">
                    <div className="flex items-baseline gap-3">
                      <span className="text-[13px] tabular-nums text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-xl tracking-tight">
                        {p.step}
                      </span>
                    </div>
                    <p className="text-[15px] leading-relaxed text-muted">
                      {p.detail}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* The hard part */}
        <section>
          <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:py-28">
            <Reveal>
              <Label>The hard part</Label>
              <H2>The SKU spine.</H2>
              <div className="mt-8 max-w-2xl space-y-5 text-[17px] leading-relaxed text-muted">
                <p>
                  The engineering that mattered was not the API calls. It was deciding
                  what a product <em>is</em>. The same candy is listed under a different
                  title on every platform, with variations that sometimes encode size
                  and sometimes encode flavor and sometimes encode nothing at all.
                </p>
                <p>
                  Everything hangs off a master-SKU spine that maps each platform&apos;s
                  listing to one canonical product. Unmapped rows do not get silently
                  dropped or silently guessed — they surface in the QA report as work
                  for a human, because a wrong mapping is worse than a missing one.
                </p>
                <p>
                  The same discipline shows up in the revenue rule: consumers sum net
                  revenue effect, never gross. Returns and cancellations are part of the
                  number or the number is a story.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Where it landed */}
        <section className="border-t border-line bg-card/40">
          <div className="mx-auto w-full max-w-5xl px-6 py-24 sm:py-28">
            <Reveal>
              <Label>Where it landed</Label>
              <H2>Numbers the business runs on.</H2>
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {ttPlatforms.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.06}>
                  <div className="rounded-2xl border border-line bg-paper p-7">
                    <div className="font-serif text-2xl tracking-tight">{p.value}</div>
                    <div className="mt-2 text-[13px] uppercase tracking-wider text-faint">
                      {p.name}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <p className="mt-10 max-w-2xl text-[15px] leading-relaxed text-muted">
                {twistedTreatz.revenueNote}. Figures are net marketplace sales and
                provisional ahead of the audit — a full margin breakdown follows once
                cost-of-goods is finalized with the accounting team. The brand grew from
                a {twistedTreatz.seed} seed and is now funded by a $200K investor round.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Footer nav */}
        <section className="border-t border-line">
          <div className="mx-auto w-full max-w-5xl px-6 py-20">
            <Reveal>
              <Link
                href="/#ventures"
                className="group inline-flex items-center gap-2 font-serif text-2xl tracking-tight transition-colors hover:text-accent"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-x-0.5"
                >
                  <path
                    d="M9.5 6h-7M5.5 3l-3 3 3 3"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Back to the work
              </Link>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
