"use client";

import { useActionState } from "react";
import { signIn, type SignInState } from "./actions";

const initial: SignInState = { error: "" };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signIn, initial);

  return (
    <form action={formAction} className="mt-8">
      <label
        htmlFor="code"
        className="text-[13px] font-medium text-muted"
      >
        Access code
      </label>
      <input
        id="code"
        name="code"
        type="password"
        autoComplete="current-password"
        maxLength={128}
        autoFocus
        required
        placeholder="Enter your code"
        className="mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink outline-none transition-colors placeholder:text-faint focus:border-accent"
      />

      {state.error ? (
        <p className="mt-3 text-[13px] text-[#a13d2d]">{state.error}</p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {pending ? "Checking…" : "Enter the room"}
      </button>
    </form>
  );
}
