"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import images from "@/constants/images";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export type NavbarProps = React.HTMLAttributes<HTMLElement>;

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
    ({ className, ...props }, ref) => {
        const [open, setOpen] = React.useState(false);

        return (
            <nav
                ref={ref}
                className={cn("fixed top-0 left-0 w-full z-50 bg-background", className)}
                {...props}
            >
                <div className="mx-auto flex max-w-6xl items-center justify-between py-3">
                    <Link href="/" className="inline-flex items-center gap-2 md:hidden">
                        <Image
                            src={images.LogoHeader}
                            alt="Logo IZZZI"
                            width={112}
                            height={53}
                            priority
                        />
                    </Link>

                    <div className="hidden md:flex items-center justify-end gap-6">
                        <Link
                            href="/pricing"
                            className="relative inline-block group text-sm font-medium after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-[79px] after:h-[1px] after:border-b-[1px] after:border-transparent group-hover:after:border-primary-dark"
                        >
                            Nos tarifs
                        </Link>

                        <Button asChild>
                            <Link href="/signup">S&rsquo;inscrire</Link>
                        </Button>

                        <Button variant="outline" asChild className="bg-background text-black hover:!bg-gris-10 hover:!text-black">
                            <Link href="/login">Se connecter</Link>
                        </Button>
                    </div>

                    <Button
                        variant="secondary"
                        className="md:hidden bg-secondary-dark text-black hover:bg-secondary-light"
                        onClick={() => setOpen(true)}
                    >
                        MENU
                        <Menu />
                    </Button>
                </div>

                {open && (
                    <div className="fixed inset-0 z-50">
                        <div
                            className="absolute inset-0 bg-black/40"
                            onClick={() => setOpen(false)}
                        />
                        <div className="absolute right-0 top-0 h-full w-64 bg-background shadow-lg p-6 flex flex-col gap-4">
                            <button
                                className="self-end text-sm font-medium"
                                onClick={() => setOpen(false)}
                            >
                                Fermer
                            </button>

                            <Link
                                href="/pricing"
                                className="text-base font-medium"
                                onClick={() => setOpen(false)}
                            >
                                Nos tarifs
                            </Link>

                            <Button asChild className="w-full">
                                <Link href="/signup" onClick={() => setOpen(false)}>
                                    S&rsquo;inscrire
                                </Link>
                            </Button>

                            <Button variant="outline" asChild className="w-full bg-background text-black hover:!bg-gris-10 hover:!text-black">
                                <Link href="/login" onClick={() => setOpen(false)}>
                                    Se connecter
                                </Link>
                            </Button>
                        </div>
                    </div>
                )}
            </nav>
        );
    }
);

Navbar.displayName = "Navbar";

export { Navbar };