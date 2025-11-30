"use client";

import Header from "@/components/layouts/dashboard/header";
import { OrganizationProvider } from "@/contexts/OrganizationContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <OrganizationProvider>
    <div className="dashboard-layout bg-background min-h-screen pb-12 px-4 sm:px-[50px] pt-[143px]">
      <Header />
      {children}
    </div>
    </OrganizationProvider>
  );
}
