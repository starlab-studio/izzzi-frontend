"use client";

import { SuperAdminSidebar } from "@/components/layouts/super-admin/SuperAdminSidebar";
import { SuperAdminHeader } from "@/components/layouts/super-admin/SuperAdminHeader";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Spinner } from "@/components/ui";

export default function SuperAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { data: currentUser, isLoading } = useCurrentUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && currentUser && currentUser.role !== "SUPER_ADMIN") {
      router.push("/dashboard");
    }
  }, [currentUser, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner message="Vérification des permissions..." />
      </div>
    );
  }

  if (!currentUser || currentUser.role !== "SUPER_ADMIN") {
    return null;
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <SuperAdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <SuperAdminHeader />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

