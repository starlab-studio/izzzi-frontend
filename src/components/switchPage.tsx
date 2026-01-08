"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface AuthLink {
  label: string;
  href: string;
  value: string;
}

const SwitchPage = ({ links }: { links: AuthLink[] }) => {
  const pathname = usePathname();
  const active =
    links.find((l: AuthLink) => pathname?.startsWith(l.href))?.value ??
    links[0].value;

  return (
    <div className="w-full grid grid-cols-2 rounded-8px bg-card p-1.5 border border-input-default mb-8">
      {links.map((link: AuthLink) => {
        const isActive = active === link.value;
        return (
          <Link
            key={link.value}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex justify-center items-center py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-8px
                ${
                  isActive
                    ? "bg-content text-background"
                    : "bg-card text-content hover:bg-accent"
                }`}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
};

export default SwitchPage;
