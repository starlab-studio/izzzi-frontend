"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import images from "@/constants/images";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const pathname = usePathname();
  const isSubscriptionPage = pathname === "/subscription";
  const isSuperAdminPage = pathname?.startsWith("/super-admin");
  
  // Don't show header on super admin pages (they have their own sidebar)
  if (isSuperAdminPage) {
    return null;
  }

  return (
    <header>
      <nav className="container fixed right-1/2 translate-x-1/2 mx-auto my-4 flex items-center justify-between bg-white rounded-8px backdrop-blur-md z-50">
        <div className="w-full flex items-center justify-between px-4 py-3">
          <Link href="/" className="inline-flex items-center gap-2">
            <Image
              src={images.LogoHeader}
              alt="Logo IZZZI"
              className="text-content"
              width={112}
              height={53}
              priority
            />
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/subscription"
              className={`relative inline-block text-sm font-medium underline-offset-4 ${
                isSubscriptionPage
                  ? "underline decoration-primary-dark decoration-[2px]"
                  : "hover:underline hover:decoration-primary-dark hover:decoration-[1px]"
              }`}
            >
              Nos tarifs
            </Link>

            <div className="flex items-center gap-4">
              <Button
                variant="secondary"
                className="py-5 bg-secondary-dark text-black hover:bg-secondary-light border border-solid border-secondary-dark"
                asChild
              >
                <Link
                  href={`/auth/authenticate?tab=signup`}
                  className="flex items-center gap-5"
                >
                  S&rsquo;inscrire
                  <ArrowUpRight />
                </Link>
              </Button>

              <Button
                variant="outline"
                className="py-5 bg-background border-border text-black hover:!bg-gris-10 hover:!text-black"
                asChild
              >
                <Link
                  href={`/auth/authenticate`}
                  className="flex items-center gap-5"
                >
                  Se connecter
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>

          {/* MLobile */}
          <div className="md:hidden bg-banner">
            <Button
              variant="secondary"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
              className=" bg-secondary-dark text-black hover:bg-secondary-light"
              onClick={() => setIsMenuOpen((v) => !v)}
            >
              MENU
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        <div
          className={`fixed z-30 inset-0 min-h-screen bottom-0 right-0 top-20 bg-black/20 transition-opacity ${
            isMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setIsMenuOpen(false)}
        />

        <div className="relative md:hidden">
          <div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            className={`fixed left-0 right-0 top-[4.5rem] transition-transform duration-300 z-40 ${
              isMenuOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="container mx-auto flex flex-col items-center py-10 bg-white rounded-b-8px gap-4">
              <Link
                href="/subscription"
                className={`text-base font-medium w-full text-center underline-offset-4 ${
                  isSubscriptionPage
                    ? "underline decoration-primary-dark decoration-[2px]"
                    : "hover:underline hover:decoration-primary-dark hover:decoration-[1px]"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Nos tarifs
              </Link>

              <Button
                className="w-full bg-secondary-dark hover:bg-secondary-dark/90 text-content px-[26px] py-5 rounded-lg font-content text-base"
                asChild
              >
                <Link href="/signup" onClick={() => setIsMenuOpen(false)}>
                  S&rsquo;inscrire
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Button>

              <Button
                variant="outline"
                className="w-full bg-background border-border-light hover:bg-background/90 text-content px-[26px] py-5 rounded-lg font-content text-base"
                asChild
              >
                <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                  Se connecter
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
export default Header;
