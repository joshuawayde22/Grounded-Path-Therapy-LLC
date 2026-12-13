import { NextResponse } from "next/server";
import { normalizeEmail } from "@/lib/email";
import { clientKey, isAllowedWriteOrigin, rateLimit } from "@/lib/rate-limit";
import { site } from "@/lib/site";

export async function POST(request: Request) {
  if (!isAllowedWriteOrigin(request)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const limited = rateLimit(clientKey(request, "contact"), {
    limit: 8,
    windowMs: 60 * 60 * 1000,
  });

  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSec) },
      }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > 8_192) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  let body: {
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please fill in your name, email, and a short message." },
      { status: 400 }
    );
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = normalizeEmail(body.email);
  const phone = String(body.phone ?? "").trim().slice(0, 40);
  const message = String(body.message ?? "").trim().slice(0, 4_000);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please fill in your name, email, and a short message." },
      { status: 400 }
    );
  }

  const formspreeId = process.env.FORMSPREE_FORM_ID?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();

  try {
    if (formspreeId) {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone: phone || undefined,
          message,
          _subject: `Consultation request from ${name}`,
        }),
      });

      if (!response.ok) {
        console.error("contact formspree failed", response.status);
        return NextResponse.json(
          { error: "Something went wrong. Please email me directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thanks — your message is on its way. I’ll get back to you soon.",
      });
    }

    if (resendKey) {
      const from =
        process.env.CONTACT_FROM_EMAIL?.trim() || "Grounded Path Therapy <onboarding@resend.dev>";
      const to = process.env.CONTACT_TO_EMAIL?.trim() || site.email;

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject: `Consultation request from ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || "—"}`,
            "",
            message,
          ].join("\n"),
        }),
      });

      if (!response.ok) {
        console.error("contact resend failed", response.status);
        return NextResponse.json(
          { error: "Something went wrong. Please email me directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thanks — your message is on its way. I’ll get back to you soon.",
      });
    }

    return NextResponse.json(
      {
        error:
          "Online sending isn’t set up yet. Please email me directly and I’ll respond as soon as I can.",
        email: site.email,
      },
      { status: 503 }
    );
  } catch (error) {
    console.error("contact failed");
    return NextResponse.json(
      { error: "Something went wrong. Please email me directly." },
      { status: 500 }
    );
  }
}
