"use client";

import { site } from "@/content/site";

// Opens Calendly in a new tab. Campaign tags on this page's URL (utm_*) are added at click time,
// so Calendly records which ad or post a booking came from.
function withCampaignTags(base: string) {
  const here = new URLSearchParams(window.location.search);
  const url = new URL(base);
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => {
    const v = here.get(k);
    if (v) url.searchParams.set(k, v);
  });
  return url.toString();
}

export default function BookButton({ label = "Book a free discovery call", className = "btn", tabIndex }: { label?: string; className?: string; tabIndex?: number }) {
  return (
    <a
      href={site.calendly}
      className={className}
      target="_blank"
      rel="noopener"
      tabIndex={tabIndex}
      onClick={(e) => {
        e.currentTarget.href = withCampaignTags(site.calendly);
      }}
    >
      {label}
      <span className="sr-only"> (opens Calendly in a new tab)</span>
    </a>
  );
}
