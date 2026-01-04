"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Building2,
  CreditCard,
  MessageSquareText,
  Users,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import images from "@/constants/images";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

const menuItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/super-admin",
    icon: LayoutDashboard,
  },
  {
    label: "Organisations",
    href: "/super-admin/organizations",
    icon: Building2,
  },
  {
    label: "Abonnements",
    href: "/super-admin/subscriptions",
    icon: CreditCard,
  },
  {
    label: "Plans",
    href: "/super-admin/plans",
    icon: Users,
  },
  {
    label: "Demandes de contact",
    href: "/super-admin/contacts",
    icon: MessageSquareText,
  },
];

export function SuperAdminSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/super-admin") {
      return pathname === "/super-admin";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-3 left-3 z-50 p-2 bg-primary-dark text-white shadow-md rounded-8px"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-40 w-72 bg-white border-r border-input-normal transform transition-transform duration-300 ease-in-out lg:transform-none",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="h-16 flex items-center gap-3 px-6 border-b border-input-normal shrink-0">
            <Link href="/super-admin" className="flex items-center gap-3">
              <Image
                src={images.LogoHeader}
                alt="Logo IZZZI"
                width={112}
                height={53}
                priority
                className="text-content"
              />
            </Link>
          </div>

          <nav className="flex-1 overflow-y-auto py-6 px-3">
            <ul className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-8px transition-all duration-200 group",
                        active
                          ? "bg-primary-dark text-white"
                          : "text-content hover:bg-secondary-light"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-5 h-5 transition-colors",
                          active ? "text-white" : "text-content group-hover:text-content"
                        )}
                      />
                      <span className="font-content font-medium">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-4 border-t border-input-normal">
            <div className="bg-secondary-light rounded-8px p-4">
              <p className="font-content text-xs text-muted-foreground mb-2">Connecté en tant que</p>
              <p className="font-content font-medium text-sm text-content">Super Administrateur</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

