"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Building2,
  Settings,
  Loader2,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import { useBillingPortalLink } from "@/hooks/subscription/useBillingPortalLink";
import { useBillingAccess } from "@/hooks/subscription/useBillingAccess";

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
  const [isOpen, setIsOpen] = useState(false);
  const isAdminPage = pathname?.startsWith("/dashboard/admin");
  const items = isAdminPage ? adminMenuItems : menuItems;

  const { data: billingPortalLink, isLoading: isLoadingBillingPortalLink } =
    useBillingPortalLink();
  const { data: billingAccess, isLoading: isLoadingBillingAccess } =
    useBillingAccess();

  const hasBillingAccess = billingAccess?.hasAccess ?? false;
  const isBillingDisabled =
    !hasBillingAccess || isLoadingBillingAccess || isLoadingBillingPortalLink;

  const handleBillingClick = () => {
    if (!hasBillingAccess) {
      toast.error(
        "Vous devez avoir un plan actif ou avoir eu un plan pour accéder à la facturation."
      );
      return;
    }
    if (billingPortalLink?.url) {
      window.open(billingPortalLink.url, "_blank", "noopener,noreferrer");
    } else {
      toast.error("Impossible de générer le lien du portail de facturation.");
    }
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-3 left-3 z-50 p-2 bg-white shadow-md rounded-md"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:transform-none rounded-l-[8px]",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="h-16 flex items-center justify-center border-b border-gray-200 px-4">
            <Link
              href={isAdminPage ? "/dashboard/admin" : "/dashboard"}
              className="text-xl font-bold text-primary"
              onClick={() => setIsOpen(false)}
            >
              {isAdminPage ? "Admin" : "Dashboard"}
            </Link>
          </div>

          <nav className="flex-1 overflow-y-auto py-4 px-2">
            <ul className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;

                let isActive = false;
                const itemHref = item.href;
                if (itemHref) {
                  const exactMatch = pathname === itemHref;

                  if (exactMatch) {
                    isActive = true;
                  } else {
                    const prefixMatch = pathname.startsWith(itemHref + "/");

                    if (prefixMatch) {
                      const hasBetterMatch = items.some((otherItem) => {
                        if (!otherItem.href || otherItem.href === itemHref) {
                          return false;
                        }

                        if (pathname === otherItem.href) {
                          return true;
                        }

                        return (
                          pathname.startsWith(otherItem.href + "/") &&
                          otherItem.href.length > itemHref.length
                        );
                      });
                      isActive = !hasBetterMatch;
                    }
                  }
                }

                if (item.action === "billing") {
                  return (
                    <li key={item.label}>
                      <button
                        onClick={handleBillingClick}
                        disabled={isBillingDisabled}
                        className={cn(
                          "flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 transition-colors duration-200 text-sm sm:text-base rounded-md w-full text-left",
                          isBillingDisabled
                            ? "text-gray-400 cursor-not-allowed opacity-50"
                            : "text-gray-700 hover:bg-gray-100"
                        )}
                        title={
                          !hasBillingAccess
                            ? "Vous devez avoir un plan pour accéder à la facturation"
                            : undefined
                        }
                      >
                        {isLoadingBillingAccess ||
                        isLoadingBillingPortalLink ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <Icon className="w-5 h-5" />
                        )}
                        <span className="font-medium">{item.label}</span>
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href!}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 transition-colors duration-200 text-sm sm:text-base rounded-md",
                        isActive
                          ? "bg-secondary-dark border border-secondary-dark text-content"
                          : "text-gray-700 hover:bg-gray-100"
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}
