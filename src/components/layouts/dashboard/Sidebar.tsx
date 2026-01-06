"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Building2,
  Settings,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import { useBillingPortalLink } from "@/hooks/subscription/useBillingPortalLink";

type NavItem = {
  label: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  action?: "billing";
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
    label: "Facturation",
    icon: Settings,
    action: "billing",
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const isAdminPage = pathname?.startsWith("/dashboard/admin");
  const items = isAdminPage ? adminMenuItems : menuItems;

  const { data: billingPortalLink, isLoading: isLoadingBillingPortalLink } =
    useBillingPortalLink();

  const handleBillingClick = () => {
    if (billingPortalLink?.url) {
      window.open(billingPortalLink.url, "_blank", "noopener,noreferrer");
    } else {
      toast.error("Impossible de générer le lien du portail de facturation.");
    }
  };

  return (
    <aside
      className={cn(
        "lg:static bg-white border-r border-gray-200 transition-all duration-300 ease-in-out rounded-l-[8px]",
        "w-16 md:w-20 lg:w-64",
        "h-full"
      )}
    >
      <div className="flex flex-col h-full">
        <div className="h-16 flex items-center justify-center border-b border-gray-200 px-2 lg:px-4">
          <Link
            href={isAdminPage ? "/dashboard/admin" : "/dashboard"}
            className="text-xl font-bold text-primary hidden lg:block"
          >
            {isAdminPage ? "Admin" : "Dashboard"}
          </Link>
          <div className="lg:hidden w-8 h-8 rounded bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {isAdminPage ? "A" : "D"}
            </span>
          </div>
        </div>

          <nav className="flex-1 overflow-y-auto py-4 px-2">
            <ul className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;
                
                // Check if this item is active
                // An item is active if:
                // 1. Pathname exactly matches the href, OR
                // 2. Pathname starts with href + "/" AND no other item has a better match (exact or longer prefix)
                let isActive = false;
                const itemHref = item.href;
                if (itemHref) {
                  const exactMatch = pathname === itemHref;
                  
                  if (exactMatch) {
                    isActive = true;
                  } else {
                    // Check if pathname starts with this href + "/"
                    const prefixMatch = pathname.startsWith(itemHref + "/");
                    
                    if (prefixMatch) {
                      // Check if any other item has a better match (exact match or longer prefix)
                      const hasBetterMatch = items.some(
                        (otherItem) => {
                          if (!otherItem.href || otherItem.href === itemHref) {
                            return false;
                          }
                          // Exact match is always better
                          if (pathname === otherItem.href) {
                            return true;
                          }
                          // Longer prefix match is better
                          return (
                            pathname.startsWith(otherItem.href + "/") &&
                            otherItem.href.length > itemHref.length
                          );
                        }
                      );
                      isActive = !hasBetterMatch;
                    }
                  }
                }

                if (item.action === "billing") {
                  return (
                    <li key={item.label}>
                      <button
                        onClick={handleBillingClick}
                        disabled={isLoadingBillingPortalLink}
                        className={cn(
                          "group relative flex items-center justify-center lg:justify-start gap-2 sm:gap-3 px-2 lg:px-3 sm:px-4 py-2 sm:py-3 transition-colors duration-200 text-sm sm:text-base rounded-md w-full",
                          "text-gray-700 hover:bg-gray-100",
                          isLoadingBillingPortalLink && "opacity-50 cursor-wait"
                        )}
                        title={item.label}
                      >
                        {isLoadingBillingPortalLink ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <Icon className="w-5 h-5" />
                        )}
                        <span className="font-medium hidden lg:block">{item.label}</span>
                        {/* Tooltip pour mobile/tablette */}
                        <span className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 lg:hidden">
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href!}
                      className={cn(
                        "group relative flex items-center justify-center lg:justify-start gap-2 sm:gap-3 px-2 lg:px-3 sm:px-4 py-2 sm:py-3 transition-colors duration-200 text-sm sm:text-base rounded-md",
                        isActive
                           ? "bg-secondary-dark border border-secondary-dark text-content"
                           : "text-gray-700 hover:bg-gray-100"
                      )}
                      title={item.label}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium hidden lg:block">{item.label}</span>
                      {/* Tooltip pour mobile/tablette */}
                      <span className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 lg:hidden">
                        {item.label}
                      </span>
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
