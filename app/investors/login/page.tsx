import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Investor sign-in · Usman Rehan",
  robots: { index: false, follow: false },
};

export default function InvestorLoginPage() {
  return (
    <div className="relative flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-serif text-[15px] tracking-tight">
            Usman Rehan
          </span>
        </Link>
        <Link
          href="/"
          className="text-[13px] text-muted transition-colors hover:text-ink"
        >
          Back to site
        </Link>
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-md rounded-2xl border border-line bg-card p-8 sm:p-10">
          <p className="flex items-center text-xs font-medium uppercase tracking-[0.2em] text-muted">
            <span className="mr-3 inline-block h-px w-8 bg-accent" />
            Investor Portal
          </p>

          <h1 className="mt-6 font-serif text-3xl font-normal leading-tight tracking-[-0.01em]">
            Welcome back.
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Enter the access code you were given to view the real-estate room.
          </p>

          <LoginForm />

          <p className="mt-6 border-t border-line pt-5 text-center text-[13px] text-faint">
            Need a code?{" "}
            <a
              href="mailto:usman@twistedtreatz.com?subject=Investor%20portal%20access"
              className="text-muted underline underline-offset-4 transition-colors hover:text-ink"
            >
              Request access
            </a>
          </p>
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-5xl items-center justify-between border-t border-line px-6 py-7 text-[13px] text-muted">
        <span>© 2026 Usman Rehan</span>
        <span className="hidden sm:inline">By invitation.</span>
      </footer>
    </div>
  );
}
