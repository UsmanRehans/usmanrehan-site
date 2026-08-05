import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import {
  getInvestorPortfolio,
  type Tone,
} from "@/content/investor-portfolio";
import { signOut } from "./login/actions";
import { requireInvestorSession } from "@/lib/investor-auth";

export const metadata: Metadata = {
  title: "Investor Room · Usman Rehan",
  robots: { index: false, follow: false },
};

function toneText(t?: Tone) {
  return t === "pos"
    ? "text-accent"
    : t === "neg"
      ? "text-[#a5442f]"
      : "text-ink";
}

function toneChip(t?: Tone) {
  return t === "neg"
    ? "bg-[#a5442f]/10 text-[#a5442f]"
    : "bg-accent/10 text-accent";
}

export default async function InvestorRoom() {
  await connection();
  await requireInvestorSession();
  const {
    asOf,
    ttFund,
    ttRevenueMonthly,
    ttPlatforms,
    twistedTreatz,
    reSummary,
    properties,
  } = getInvestorPortfolio();
  const revMax = Math.max(...ttRevenueMonthly.map((d) => d.v), 1);

  return (
    <div className="flex flex-1 flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-line/60 bg-paper/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="font-serif text-[15px] tracking-tight">
              Usman Rehan
            </span>
            <span className="ml-1 text-[13px] text-faint">/ Investors</span>
          </Link>
          <form action={signOut}>
            <button
              type="submit"
              className="text-[13px] text-muted transition-colors hover:text-ink"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
        {/* Intro */}
        <p className="flex items-center text-xs font-medium uppercase tracking-[0.2em] text-muted">
          <span className="mr-3 inline-block h-px w-8 bg-accent" />
          The portfolio
        </p>
        <h1 className="mt-6 max-w-2xl font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em]">
          Every dollar, and where it stands.
        </h1>
        <p className="mt-4 text-[15px] text-muted">
          As of {asOf}. Confidential, for invited investors only.
        </p>

        {/* ---------- Twisted Treatz ---------- */}
        <section className="mt-16">
          <h2 className="font-serif text-2xl tracking-tight">Twisted Treatz</h2>
          <p className="mt-2 text-[15px] text-muted">
            The investor-funded venture. A multi-channel dessert and candy brand.
          </p>

          {/* Fund band */}
          <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {ttFund.map((s) => (
              <div key={s.label} className="bg-card px-6 py-7">
                <div className="text-[13px] text-muted">{s.label}</div>
                <div
                  className={`mt-2 font-serif text-4xl tracking-tight ${toneText(s.tone)}`}
                >
                  {s.value}
                </div>
                {s.note ? (
                  <div className="mt-1 text-[12px] text-faint">{s.note}</div>
                ) : null}
              </div>
            ))}
          </div>

          {/* Revenue */}
          <div className="mt-6 rounded-2xl border border-line bg-card p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[13px] text-muted">Net sales</div>
                <div className="mt-1 font-serif text-4xl tracking-tight">
                  {twistedTreatz.revenueHeadline}
                </div>
                <div className="mt-1 text-[12px] text-faint">
                  {twistedTreatz.revenueNote}
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">
                Net marketplace sales
              </span>
            </div>

            {/* Monthly bars */}
            <div className="mt-8 flex h-[140px] items-end gap-3">
              {ttRevenueMonthly.map((d) => (
                <div
                  key={d.m}
                  className="flex h-full flex-1 flex-col items-center justify-end"
                >
                  <div className="mb-1.5 text-[11px] tabular-nums text-muted">
                    ${d.v}K
                  </div>
                  <div
                    className="w-full rounded-t-md bg-accent/85"
                    style={{ height: `${(d.v / revMax) * 100}%` }}
                  />
                  <div className="mt-2 text-[11px] text-faint">{d.m}</div>
                </div>
              ))}
            </div>

            {/* Platform split */}
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-4 text-[13px]">
              <span className="text-faint">By channel</span>
              {ttPlatforms.map((p) => (
                <span key={p.name}>
                  <span className="text-muted">{p.name}</span>{" "}
                  <span className="tabular-nums text-ink">{p.value}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Seed + channels */}
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-muted">
            <span>
              Seed: <span className="text-ink">{twistedTreatz.seed}</span>
            </span>
            <span className="text-line">·</span>
            <span>Sells on</span>
            {twistedTreatz.channels.map((c) => (
              <span
                key={c}
                className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted"
              >
                {c}
              </span>
            ))}
          </div>

          <p className="mt-5 text-[12.5px] leading-relaxed text-faint">
            {twistedTreatz.note}
          </p>
        </section>

        {/* ---------- Real estate ---------- */}
        <section className="mt-20 border-t border-line pt-16">
          <h2 className="font-serif text-2xl tracking-tight">Real estate</h2>
          <p className="mt-2 text-[15px] text-muted">
            Track record. Two long-term rentals held for cash flow and
            appreciation.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {reSummary.map((s) => (
              <div key={s.label} className="bg-paper px-5 py-6">
                <div className="text-[12px] text-muted">{s.label}</div>
                <div
                  className={`mt-1 font-serif text-2xl tracking-tight ${toneText(s.tone)}`}
                >
                  {s.value}
                </div>
                {s.note ? (
                  <div className="mt-1 text-[11px] text-faint">{s.note}</div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {properties.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border border-line bg-card p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-serif text-xl tracking-tight">
                      {p.name}
                    </div>
                    <div className="mt-0.5 text-[13px] text-faint">
                      {p.address}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${toneChip(p.tone)}`}
                  >
                    {p.status}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {p.bigStats.map((b) => (
                    <div key={b.label} className="rounded-xl bg-paper p-4">
                      <div className="text-[12px] leading-snug text-muted">
                        {b.label}
                      </div>
                      <div
                        className={`mt-1 font-serif text-2xl tracking-tight ${toneText(b.tone)}`}
                      >
                        {b.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 divide-y divide-line">
                  {p.rows.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center justify-between py-2 text-[14px]"
                    >
                      <span className="text-muted">
                        {r.label}
                        {r.est ? (
                          <sup className="ml-1 text-[9px] uppercase tracking-wider text-faint">
                            est
                          </sup>
                        ) : null}
                      </span>
                      <span
                        className={`tabular-nums ${r.tone ? toneText(r.tone) : "text-ink"}`}
                      >
                        {r.value}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-[12.5px] leading-relaxed text-faint">
                  {p.note}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[12px] leading-relaxed text-faint">
            Rent ROI = annual rent ÷ purchase price (gross yield). Property
            values and the Round Rock rent are area estimates, not appraisals.
          </p>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-5xl items-center justify-between border-t border-line px-6 py-7 text-[13px] text-muted">
        <span>© 2026 Usman Rehan</span>
        <span>Confidential. For invited investors only.</span>
      </footer>
    </div>
  );
}
