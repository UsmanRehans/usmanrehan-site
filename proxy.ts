import { NextResponse, type NextRequest } from "next/server";
import { verifySession } from "@/lib/session";

const COOKIE = "__Secure-investor-session";

function getSessionSecret(): string {
  const sessionSecret = process.env.SESSION_SECRET ?? "";
  const accessCode = process.env.INVESTOR_ACCESS_CODE ?? "";
  return sessionSecret.length >= 32 && accessCode.length >= 16
    ? `${sessionSecret}\u0000${accessCode}`
    : "";
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/investors/login") return NextResponse.next();

  const secret = getSessionSecret();
  const token = req.cookies.get(COOKIE)?.value;
  const authed = secret !== "" && (await verifySession(secret, token));

  if (!authed) {
    const url = req.nextUrl.clone();
    url.pathname = "/investors/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/investors", "/investors/:path*"],
};
