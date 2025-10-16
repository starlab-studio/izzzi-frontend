"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import images from "@/constants/images";
import { Button } from "@/components/ui/button";
import { MoveUpRight, Menu } from "lucide-react";
import { usePathname } from "next/navigation";

const Header = () => {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const isSubscriptionPage = pathname === "/subscription";

  return (
    <nav className="sticky top-0 left-0 w-full z-50 py-4 px-3 md:px-5 lg:px-6">
      <div className="mx-auto max-w-7xl w-full">
        <div className="w-full bg-white flex items-center justify-between px-5 md:px-6 lg:px-8 py-5 rounded-lg shadow-sm">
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

          <div className="hidden md:flex items-center gap-10">
            <Link
              href="/subscription"
              className={`relative inline-block font-content text-base font-bold text-content hover:text-primary-dark transition-colors ${
                isSubscriptionPage
                  ? 'after:content-[""] after:absolute after:left-0 after:bottom-[-8px] after:w-full after:h-[3px] after:bg-primary-dark after:rounded-full'
                  : ""
              }`}
            >
              Nos tarifs
            </Link>

            <div className="flex items-center gap-5">
              <Button
                className="bg-secondary-dark hover:bg-secondary-dark/90 text-content px-[26px] py-5 rounded-lg font-content text-base"
                asChild
              >
                <Link href="/signup" className="flex items-center gap-[29px]">
                  S&rsquo;inscrire
                  <MoveUpRight className="w-4 h-4" />
                </Link>
              </Button>

              <Button
                variant="outline"
                className="bg-background border-border-light hover:bg-background/90 text-content px-[26px] py-5 rounded-lg font-content text-base"
                asChild
              >
                <Link href="/login" className="flex items-center gap-[29px]">
                  Se connecter
                  <MoveUpRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          <Button
            className="md:hidden bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-sm px-4 py-3 rounded-lg"
            onClick={() => setOpen(true)}
          >
            MENU
            <Menu className="w-4 h-4" />
          </Button>
        </div>

        {open && (
          <div className="fixed inset-0 z-50">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setOpen(false)}
            />
            <div className="absolute right-0 top-0 h-full w-full bg-white shadow-lg py-6 px-4">
              <div className="mx-auto max-w-7xl w-full px-6 flex flex-col gap-6 items-center">
                <button
                  className="self-end font-content text-sm font-medium text-content"
                  onClick={() => setOpen(false)}
                >
                  Fermer
                </button>

                <Link
                  href="/subscription"
                  className={`font-content text-base font-bold text-content w-full text-center ${
                    isSubscriptionPage
                      ? "underline decoration-primary-dark decoration-[3px] underline-offset-4"
                      : ""
                  }`}
                  onClick={() => setOpen(false)}
                >
                  Nos tarifs
                </Link>

                <Button
                  className="w-full bg-secondary-dark hover:bg-secondary-dark/90 text-content px-[26px] py-5 rounded-lg font-content text-base"
                  asChild
                >
                  <Link
                    href="/signup"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center gap-[29px]"
                  >
                    S&rsquo;inscrire
                    <MoveUpRight className="w-4 h-4" />
                  </Link>
                </Button>

                <Button
                  variant="outline"
                  className="w-full bg-background border-border-light hover:bg-background/90 text-content px-[26px] py-5 rounded-lg font-content text-base"
                  asChild
                >
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center gap-[29px]"
                  >
                    Se connecter
                    <MoveUpRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Header;
