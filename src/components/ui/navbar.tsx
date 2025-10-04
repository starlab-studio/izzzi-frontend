import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {}

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
    ({ className, ...props }, ref) => {
        return (
            <nav
                ref={ref}
                className={cn("w-full", className)}
                {...props}
            >
                <div className="flex items-center justify-end gap-6">
                <Link
                    href="/pricing"
                    className="text-sm font-medium underline-offset-4 hover:underline"
                >
                    Nos tarifs
                </Link>

                <Button asChild>
                    <Link href="/signup">S’inscrire</Link>
                </Button>

                <Button variant="outline" asChild>
                    <Link href="/login">Se connecter</Link>
                </Button>
                </div>
            </nav>
        );
    }
);

Navbar.displayName = "Navbar";

export { Navbar };