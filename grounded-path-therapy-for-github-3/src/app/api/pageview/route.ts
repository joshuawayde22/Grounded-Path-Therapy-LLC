import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { clientKey, isAllowedWriteOrigin, rateLimit } from "@/lib/rate-limit";

function sanitizeReferrer(raw: string): string | null {
  const value = raw.trim().slice(0, 500);
  if (!value) return null;

  try {
    const url = new URL(value);
    url.search = "";
    url.hash = "";
    return url.toString().slice(0, 500);
  } catch {
    return value.slice(0, 200);
  }
}

export async function POST(request: Request) {
  if (!isAllowedWriteOrigin(request)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const limited = rateLimit(clientKey(request, "pageview"), {
    limit: 60,
    windowMs: 60 * 1000,
  });

  if (!limited.ok) {
    return NextResponse.json(
      { ok: false },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSec) },
      }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > 4_096) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  let body: { path?: string; referrer?: string };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const path = String(body.path ?? "").trim().slice(0, 500);
  const referrer = sanitizeReferrer(String(body.referrer ?? ""));

  if (!path.startsWith("/") || path.includes("://")) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  try {
    await sql(
      `insert into page_views (path, referrer) values ($1, $2)`,
      [path, referrer]
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("pageview failed");
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
