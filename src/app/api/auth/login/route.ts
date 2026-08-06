import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { createSession } from "@/lib/session";

// ponytail: in-memory rate limit — cukup untuk single-instance. Ganti ke Redis/Upstash kalau multi-instance.
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 60_000;
const attempts = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (attempts.size > 500) {
    // ponytail: purge expired entries kalau map membesar (single-admin app, jarang)
    for (const [k, v] of attempts) {
      if (now > v.resetAt) attempts.delete(k);
    }
  }
  const entry = attempts.get(ip);
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > MAX_ATTEMPTS;
}

function safeEqual(a: string | undefined, b: string | undefined): boolean {
  if (!a || !b) return false;
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
  }

  const body = (await req.json().catch(() => ({}))) as {
    username?: string;
    password?: string;
  };

  const ok =
    safeEqual(body.username, process.env.ADMIN_USERNAME) &&
    safeEqual(body.password, process.env.ADMIN_PASSWORD);

  if (!ok) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  await createSession(isHttps(req));
  return NextResponse.json({ ok: true });
}

function isHttps(req: Request): boolean {
  const forwarded = req.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0].trim() === "https";
  return new URL(req.url).protocol === "https:";
}
