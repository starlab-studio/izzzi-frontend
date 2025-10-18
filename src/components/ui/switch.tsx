"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type Item = {
    label: string;
    href: string;
    value: string;
};

type SwitchProps = {
    items: Item[];
    className?: string;
};

export default function Switch({ items, className }: SwitchProps) {
    const pathname = usePathname();
    const active =
        items.find((i) => pathname?.startsWith(i.href))?.value ?? items[0].value;

    return (
        <div
            className={cn(
                "flex items-center gap-2 rounded-xl bg-card p-1 border border-[#EAEAE9]",
                className
            )}
        >
            {items.map((item) => {
                const isActive = active === item.value;
                return (
                    <Link
                        key={item.value}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                            "inline-flex h-9 items-center rounded-[8px] px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                            isActive
                                ? "bg-content text-background"
                                : "bg-card text-content hover:bg-accent"
                        )}
                    >
                        {item.label}
                    </Link>
                );
            })}
        </div>
    );
}