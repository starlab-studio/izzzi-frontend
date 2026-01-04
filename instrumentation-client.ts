import posthog from "posthog-js";

posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
  api_host: "/ingest",
  ui_host: "https://eu.posthog.com",
  person_profiles: "identified_only",
  capture_pageview: false,
  capture_pageleave: true,
  defaults: "2025-11-30",
});

export { posthog };
