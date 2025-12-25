"use client";

import Header from "@/components/layouts/dashboard/header";
import { Spinner } from "@/components/ui";
import { useAuthCheck } from "@/hooks/auth/useAuthCheck";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isChecking, isAuthenticated } = useAuthCheck();

  if (isChecking || !isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Spinner message="Chargement..." />
      </div>
    );
  }

  return (
    <div className="dashboard-layout bg-background min-h-screen pb-12 px-4 sm:px-[50px] pt-[143px]">
      <Header />
      {children}
    </div>
  );
}
