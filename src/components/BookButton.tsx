"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

// Opens Calendly in a new tab. Campaign tags on this page's URL (utm_*) are passed
// through, so Calendly records which ad or post a booking came from.
export default function BookButton({ label = "Book a free discovery call", className = "btn" }: { label?: string; className?: string }) {
  const [href, setHref] = useState(site.calendly);

  useEffect(() => {
    const here = new URLSearchParams(window.location.search);
    const url = new URL(site.calendly);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => {
      const v = here.get(k);
      if (v) url.searchParams.set(k, v);
    });
    setHref(url.toString());
  }, []);

  return (
    <a href={href} className={className} target="_blank" rel="noopener">
      {label}
      <span className="sr-only"> (opens Calendly in a new tab)</span>
    </a>
  );
}
