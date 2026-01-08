"use client";

import { analytics } from "../lib/analytics/analytics.service";

export function useAnalytics() {
  return analytics;
}
