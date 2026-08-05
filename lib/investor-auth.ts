import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/session";

export const INVESTOR_COOKIE = "__Secure-investor-session";
export const INVESTOR_COOKIE_PATH = "/investors";
export const INVESTOR_SESSION_TTL_SECONDS = 60 * 60 * 12;

export function getInvestorSessionSecret(): string {
  const sessionSecret = process.env.SESSION_SECRET ?? "";
  const accessCode = process.env.INVESTOR_ACCESS_CODE ?? "";
  if (sessionSecret.length < 32 || accessCode.length < 16) return "";

  // Binding sessions to the access code makes rotating that code invalidate
  // every existing session without storing server-side session state.
  return `${sessionSecret}\u0000${accessCode}`;
}

export async function hasInvestorSession(): Promise<boolean> {
  const secret = getInvestorSessionSecret();
  if (!secret) return false;

  const store = await cookies();
  return verifySession(secret, store.get(INVESTOR_COOKIE)?.value);
}

export async function requireInvestorSession(): Promise<void> {
  if (!(await hasInvestorSession())) redirect("/investors/login");
}
