"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Spinner } from "@/components/ui";

function CallbackContent() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const accessToken = searchParams.get("accessToken");
    const refreshToken = searchParams.get("refreshToken");

    if (accessToken && refreshToken) {
      // Redirect to API route that will set cookies and redirect to /classes
      window.location.href = `/api/auth/google/callback?accessToken=${encodeURIComponent(
        accessToken
      )}&refreshToken=${encodeURIComponent(refreshToken)}`;
    } else {
      // Missing tokens, redirect to error page
      window.location.href = "/auth/error?error=Missing tokens";
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen max-w-custom-xl bg-background flex items-center justify-center">
      <Spinner message="Chargement..." />
    </div>
  );
}

export default function CallbackPage() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <CallbackContent />
    </Suspense>
  );
}
