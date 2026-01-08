"use client";

import { Sidebar } from "@/components/layouts/dashboard/Sidebar";
import { RoleGuard } from "@/components/auth/RoleGuard";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="flex min-h-[calc(100vh-143px)] bg-background">
        <div className="flex flex-1 gap-0 relative">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 bg-white rounded-[8px] lg:rounded-l-none lg:rounded-r-[8px]">
            <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}
