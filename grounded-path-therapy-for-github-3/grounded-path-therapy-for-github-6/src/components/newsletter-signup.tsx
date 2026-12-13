"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function NewsletterSignup({
  source = "blog",
  heading = "Get new posts by email",
  description = "Occasional writing on patterns, relationships, and finding your own direction. No spam—just a note when something new is up.",
}: {
  source?: string;
  heading?: string;
  description?: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = event.currentTarget;
    const email = new FormData(form).get("email");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setMessage(data.error || "Please try again.");
        return;
      }

      setStatus("success");
      setMessage(data.message || "You’re subscribed.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Please try again in a moment.");
    }
  }

  return (
    <div className="border-t border-border/80 pt-10">
      <h2 className="font-serif text-2xl text-forest sm:text-3xl">{heading}</h2>
      <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
        {description}
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="min-w-0 flex-1 space-y-2">
          <Label htmlFor={`newsletter-email-${source}`}>Email</Label>
          <Input
            id={`newsletter-email-${source}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="h-11 bg-card"
            disabled={status === "loading"}
          />
        </div>
        <Button
          type="submit"
          disabled={status === "loading"}
          className="h-11 rounded-md bg-primary px-5 text-primary-foreground hover:bg-primary/90 sm:mb-0"
        >
          {status === "loading" ? "Joining…" : "Notify me"}
        </Button>
      </form>

      {message ? (
        <p
          className={`mt-3 text-sm ${status === "error" ? "text-destructive" : "text-sage"}`}
          role="status"
        >
          {message}
        </p>
      ) : null}

      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Your email is only used for blog updates from Grounded Path Therapy, PLLC. You can
        unsubscribe anytime by emailing me.
      </p>
    </div>
  );
}
