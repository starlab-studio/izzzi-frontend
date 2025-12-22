"use client";

import { Sidebar } from "@/components/layouts/dashboard/Sidebar";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen bg-background overflow-hidden py-4">
      <div className="flex flex-1 gap-0">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden min-w-0 bg-white rounded-r-[8px]">
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
