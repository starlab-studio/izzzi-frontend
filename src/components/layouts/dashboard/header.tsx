"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell, User } from "lucide-react";
import images from "@/constants/images";
import { Button } from "@/components/ui/button";
import Switch from "@/components/ui/switch";
import { mockUserData, formatPlanName } from "@/data/userData";

const Header = () => {
  const { name, plan } = mockUserData;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-[25px] px-4 sm:px-[50px]">
      <div className="relative bg-white rounded-[8px] h-[93px] flex items-center justify-between">
          <Link 
            href="/dashboard" 
            className="inline-flex items-center gap-2 absolute left-4 sm:left-[20px] top-1/2 -translate-y-1/2 z-10"
          >
            <Image
              src={images.LogoHeader}
              alt="Logo IZZZI"
              width={112}
              height={53}
              priority
              className="h-[53px] w-auto max-w-[112px]"
            />
          </Link>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block z-10">
            <Switch
              items={[
                { label: "Mes classes", href: "/dashboard/classes", value: "classes" },
                { label: "Dashboard", href: "/dashboard", value: "dashboard" },
              ]}
            />
          </div>

          <div className="absolute right-4 sm:right-[20px] top-1/2 -translate-y-1/2 flex items-center gap-4 z-10">
            <Button
              variant="outline"
              size="icon"
              className="hidden md:inline-flex bg-background border border-[#E0E0E0] hover:!bg-[#EAEAE9] hover:!text-black rounded-[8px] p-[10px] h-auto w-auto"
            >
              <Bell className="size-[26px]" />
            </Button>

            <Link 
              href="/dashboard/profile" 
              className="hidden md:flex items-center gap-[10px] cursor-pointer"
            >
              <div className="relative size-[51px] rounded-full bg-content text-background flex items-center justify-center overflow-hidden shrink-0">
                {mockUserData.avatar ? (
                  <Image
                    src={mockUserData.avatar}
                    alt={name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <User className="size-6" />
                )}
              </div>
              <div className="flex flex-col gap-[10px] items-start justify-center">
                <p className="text-base font-normal text-content leading-normal whitespace-nowrap">
                  {name}
                </p>
                <p className="text-xs font-bold text-content leading-normal">
                  {formatPlanName(plan)}
                </p>
              </div>
            </Link>

            <Link 
              href="/dashboard/profile" 
              className="md:hidden inline-flex items-center"
            >
              <div className="size-8 rounded-full bg-content text-background flex items-center justify-center shrink-0">
                {mockUserData.avatar ? (
                  <Image
                    src={mockUserData.avatar}
                    alt={name}
                    width={32}
                    height={32}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <User className="size-4" />
                )}
              </div>
            </Link>
          </div>
        </div>
    </nav>
  );
};

export default Header;
