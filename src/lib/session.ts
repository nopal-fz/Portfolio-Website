import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";

const COOKIE = "admin_session";
const TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function secret(): string {
  return process.env.AUTH_SECRET ?? "dev-secret-change-me";
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export async function createSession(secure: boolean): Promise<void> {
  const payload = JSON.stringify({ sub: "admin", exp: Date.now() + TTL_MS });
  const b64 = Buffer.from(payload).toString("base64url");
  const token = `${b64}.${sign(b64)}`;
  const store = await cookies();
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    // secure flag follows the actual request protocol (pass from route handler):
    // https (Vercel/VPS) -> true, local http dev/start -> false
    secure,
    path: "/",
    maxAge: TTL_MS / 1000,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function isAuthed(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return false;
  const dot = token.indexOf(".");
  if (dot === -1) return false;
  const b64 = token.slice(0, dot);
  const sig = token.slice(dot + 1);

  let parsed: { exp?: number };
  try {
    parsed = JSON.parse(Buffer.from(b64, "base64url").toString());
  } catch {
    return false;
  }
  if (!parsed.exp || parsed.exp < Date.now()) return false;

  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(sign(b64));
    return a.length === b.length && timingSafeEqual(a, b);
  } catch {
    return false;
  }
}
