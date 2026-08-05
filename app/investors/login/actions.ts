"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSession } from "@/lib/session";
import {
  getInvestorSessionSecret,
  INVESTOR_COOKIE,
  INVESTOR_COOKIE_PATH,
  INVESTOR_SESSION_TTL_SECONDS,
} from "@/lib/investor-auth";

const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const MAX_TRACKED_CLIENTS = 5_000;
const attempts = new Map<string, { count: number; resetAt: number }>();

function getAttemptKey(forwardedFor: string | null): string {
  return forwardedFor?.split(",")[0]?.trim().slice(0, 64) || "unknown";
}

function isRateLimited(key: string, now: number): boolean {
  if (attempts.size >= MAX_TRACKED_CLIENTS && !attempts.has(key)) {
    for (const [candidate, value] of attempts) {
      if (value.resetAt <= now) attempts.delete(candidate);
    }
    if (attempts.size >= MAX_TRACKED_CLIENTS) {
      attempts.delete(attempts.keys().next().value as string);
    }
  }

  const current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + ATTEMPT_WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > MAX_ATTEMPTS;
}

function clearAttempts(key: string): void {
  attempts.delete(key);
}

function safeEqual(a: string, b: string): boolean {
  const left = createHash("sha256").update(a, "utf8").digest();
  const right = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(left, right);
}

export type SignInState = { error: string };

export async function signIn(
  _prev: SignInState,
  formData: FormData
): Promise<SignInState> {
  const code = String(formData.get("code") ?? "").trim();
  const expected = process.env.INVESTOR_ACCESS_CODE ?? "";
  const secret = getInvestorSessionSecret();
  const requestHeaders = await headers();
  const attemptKey = getAttemptKey(requestHeaders.get("x-forwarded-for"));

  if (expected === "" || secret === "") {
    return { error: "Sign-in is not configured yet." };
  }
  if (isRateLimited(attemptKey, Date.now())) {
    return { error: "Too many attempts. Please wait 15 minutes and try again." };
  }
  if (!safeEqual(code, expected)) {
    return { error: "That access code is not valid." };
  }

  clearAttempts(attemptKey);
  const token = await createSession(secret, INVESTOR_SESSION_TTL_SECONDS);
  const store = await cookies();
  store.set(INVESTOR_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: INVESTOR_COOKIE_PATH,
    maxAge: INVESTOR_SESSION_TTL_SECONDS,
  });

  redirect("/investors");
}

export async function signOut(): Promise<void> {
  const store = await cookies();
  store.set(INVESTOR_COOKIE, "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: INVESTOR_COOKIE_PATH,
    maxAge: 0,
  });
  redirect("/investors/login");
}
