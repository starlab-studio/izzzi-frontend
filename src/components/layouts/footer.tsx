"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();
  const isSuperAdminPage = pathname?.startsWith("/super-admin");
  
  // Don't show footer on super admin pages
  if (isSuperAdminPage) {
    return null;
  }

  return ( 
    <footer className="relative w-full rounded-t-3xl">
      <div className="bg-primary-dark w-full text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <div className="h-[62px] w-[130px] relative mb-10">
                <Image
                  src="/images/LogoFooter.svg"
                  alt="Izzzi Logo"
                  width={130}
                  height={62}
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-5"></div>

            <div className="lg:col-span-2 text-center lg:text-left">
              <h3 className="font-title text-[18px] text-white mb-6 lg:mb-10">
                Plan du site
              </h3>
              <div className="flex flex-col gap-4 font-content text-base text-white">
                <Link href="/subscription" className="text-white">
                  Nos tarifs
                </Link>
                <Link href="/auth/authenticate?tab=signup" className="text-white">
                  S'inscrire
                </Link>
                <Link href="/auth/authenticate?tab=signin" className="text-white">
                  Se connecter
                </Link>
              </div>
            </div>

            <div className="lg:col-span-2 text-center lg:text-left">
              <h3 className="font-title text-[18px] text-white mb-6 lg:mb-10">
                Nous contacter
              </h3>
              <a href="mailto:hello@izzzi.io" className="inline-flex border border-white rounded-lg px-6 lg:px-10 py-5 items-center justify-center w-auto">
                <p className="font-content text-base text-white">
                  hello@izzzi.io
                </p>
              </a>
            </div>
          </div>
        </div>

        <div>
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex justify-center lg:justify-end gap-6 lg:gap-10 font-content text-[12px] text-white">
              <Link href="/legal-notice">Mentions légales</Link>
              <Link href="/faq">FAQ</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
