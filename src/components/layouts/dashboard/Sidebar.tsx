"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Building2,
  Settings,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

const menuItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
];

const adminMenuItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Abonnement",
    href: "/dashboard/admin/subscription",
    icon: Building2,
  },
  {
    label: "Factures",
    href: "/dashboard/admin/invoices",
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const isAdminPage = pathname?.startsWith("/dashboard/admin");
  const items = isAdminPage ? adminMenuItems : menuItems;

  return (
    <aside className="static w-16 lg:w-64 bg-white border-r border-gray-200 rounded-l-[8px] transition-all duration-300">
      <div className="flex flex-col h-full">
        <div className="h-16 flex items-center justify-center border-b border-gray-200 px-4">
          <Link
            href={isAdminPage ? "/dashboard/admin" : "/dashboard"}
            className="text-xl font-bold text-primary hidden lg:block"
          >
            {isAdminPage ? "Admin" : "Dashboard"}
          </Link>
          <Link
            href={isAdminPage ? "/dashboard/admin" : "/dashboard"}
            className="lg:hidden"
            title={isAdminPage ? "Admin" : "Dashboard"}
          >
            <LayoutDashboard className="w-5 h-5 text-primary" />
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-2">
          <ul className="space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    onMouseEnter={() => setHoveredItem(item.href)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className={cn(
                      "flex items-center gap-3 px-3 lg:px-4 py-2 lg:py-3 transition-colors duration-200 text-sm lg:text-base rounded-md group",
                      isActive
                        ? "bg-secondary-dark border border-secondary-dark text-content"
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium hidden lg:inline">{item.label}</span>
                    {/* Tooltip sur mobile/tablette au survol */}
                    {hoveredItem === item.href && (
                      <span className="lg:hidden absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap z-50 pointer-events-none">
                        {item.label}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
