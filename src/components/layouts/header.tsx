"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import images from "@/constants/images";
import { Button } from "@/components/ui/button";
import { MoveUpRight, Menu } from "lucide-react";

const Header = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-background py-4">
      <div className="container flex items-center justify-between">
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

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/subscription"
            className="relative inline-block text-sm font-medium underline-offset-4 hover:underline hover:decoration-primary-dark hover:decoration-[1px]"
          >
            Nos tarifs
          </Link>

          <Button
            variant="secondary"
            className="bg-secondary-dark text-black hover:bg-secondary-light hover:border hover:border-solid hover:border-secondary-dark"
            asChild
          >
            <Link href="/signup">
              S&rsquo;inscrire
              <MoveUpRight />
            </Link>
          </Button>

          <Button
            variant="outline"
            className="bg-background text-black hover:!bg-gris-10 hover:!text-black"
            asChild
          >
            <Link href="/login">
              Se connecter
              <MoveUpRight />
            </Link>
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
          <div className="absolute right-0 top-0 h-full w-full bg-background shadow-lg p-6 flex flex-col gap-4 items-center">
            <button
              className="self-end text-sm font-medium"
              onClick={() => setOpen(false)}
            >
              Fermer
            </button>

            <Link
              href="/subscription"
              className="text-base font-medium w-full text-center underline-offset-4 hover:underline hover:decoration-primary-dark hover:decoration-[1px]"
              onClick={() => setOpen(false)}
            >
              Nos tarifs
            </Link>

            <Button asChild className="w-full">
              <Link href="/signup" onClick={() => setOpen(false)}>
                S&rsquo;inscrire
              </Link>
            </Button>

            <Button variant="outline" asChild className="w-full">
              <Link href="/login" onClick={() => setOpen(false)}>
                Se connecter
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
export default Header;
