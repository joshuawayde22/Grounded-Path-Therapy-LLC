import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { normalizeEmail } from "@/lib/email";
import { clientKey, isAllowedWriteOrigin, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (!isAllowedWriteOrigin(request)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const limited = rateLimit(clientKey(request, "subscribe"), {
    limit: 5,
    windowMs: 60 * 60 * 1000,
  });

  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many signup attempts. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSec) },
      }
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > 2_048) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  let body: { email?: string; source?: string };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const email = normalizeEmail(body.email);
  const source = String(body.source ?? "blog").trim().slice(0, 120) || "blog";

  if (!email) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  try {
    await sql(
      `insert into blog_subscribers (email, source)
       values ($1, $2)
       on conflict (email) do nothing`,
      [email, source]
    );

    return NextResponse.json({
      ok: true,
      message:
        "You’re on the list. I’ll send a note when new writing is published.",
    });
  } catch (error) {
    console.error("subscribe failed");
    return NextResponse.json(
      { error: "Something went wrong. Please try again in a moment." },
      { status: 500 }
    );
  }
}
