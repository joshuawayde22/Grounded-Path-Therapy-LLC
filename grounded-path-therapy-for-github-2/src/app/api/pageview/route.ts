import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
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

  let body: { path?: string; referrer?: string };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const path = String(body.path ?? "").trim().slice(0, 500);
  const referrer = String(body.referrer ?? "").trim().slice(0, 500) || null;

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
