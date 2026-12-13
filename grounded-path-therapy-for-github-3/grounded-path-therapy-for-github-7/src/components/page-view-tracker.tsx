"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    const controller = new AbortController();

    void fetch("/api/pageview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname,
        referrer: typeof document !== "undefined" ? document.referrer : "",
      }),
      signal: controller.signal,
      keepalive: true,
    }).catch(() => {
      // Analytics should never interrupt reading.
    });

    return () => controller.abort();
  }, [pathname]);

  return null;
}
