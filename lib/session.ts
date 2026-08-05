// Edge-safe signed session tokens (HMAC-SHA256 via Web Crypto).
// Works in both middleware (edge) and server actions (node).

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function base64url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64url(str: string): Uint8Array<ArrayBuffer> {
  const b64 =
    str.replace(/-/g, "+").replace(/_/g, "/") +
    "===".slice((str.length + 3) % 4);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function importKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

const DEFAULT_TTL = 60 * 60 * 12; // 12 hours

export async function createSession(
  secret: string,
  ttlSeconds: number = DEFAULT_TTL
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const payload = { iat: now, exp: now + ttlSeconds };
  const data = base64url(encoder.encode(JSON.stringify(payload)));
  const key = await importKey(secret);
  const sig = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, encoder.encode(data))
  );
  return `${data}.${base64url(sig)}`;
}

export async function verifySession(
  secret: string,
  token: string | undefined
): Promise<boolean> {
  if (!token) return false;
  const [data, sig] = token.split(".");
  if (!data || !sig) return false;
  try {
    const key = await importKey(secret);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      fromBase64url(sig),
      encoder.encode(data)
    );
    if (!valid) return false;
    const payload = JSON.parse(decoder.decode(fromBase64url(data))) as {
      iat?: number;
      exp?: number;
    };
    if (typeof payload.iat !== "number" || typeof payload.exp !== "number") {
      return false;
    }
    const now = Math.floor(Date.now() / 1000);
    return payload.iat <= now + 60 && payload.exp >= now;
  } catch {
    return false;
  }
}
