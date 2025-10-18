import Image from "next/image";
import Link from "next/link";
import { Bell, User } from "lucide-react";
import images from "@/constants/images";
import { Button } from "@/components/ui/button";
import Switch from "@/components/ui/switch";

const Header = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-background py-4">
      <div className="w-full flex items-center justify-between px-4 md:px-6 lg:px-8">
        <Link href="/dashboard" className="inline-flex items-center gap-2">
          <Image
            src={images.LogoHeader}
            alt="Logo IZZZI"
            width={112}
            height={53}
            priority
          />
        </Link>

        <div className="hidden md:block">
          <Switch
            items={[
              { label: "Mes classes", href: "/dashboard/classes", value: "classes" },
              { label: "Dashboard", href: "/dashboard", value: "dashboard" },
            ]}
          />
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            className="hidden md:inline-flex bg-background text-black hover:!bg-gris-10 hover:!text-black"
          >
            <Bell />
          </Button>

          <div className="hidden md:flex items-center gap-2">
            <div className="size-8 rounded-full bg-content text-background flex items-center justify-center">
              <User className="size-4" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-medium text-content">Yoann Coualan</p>
              <p className="text-xs text-content/70">Plan gratuit</p>
            </div>
          </div>

          <Link href="/dashboard/profile" className="md:hidden inline-flex items-center">
            <div className="size-8 rounded-full bg-content text-background flex items-center justify-center">
              <User className="size-4" />
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}
export default Header;
