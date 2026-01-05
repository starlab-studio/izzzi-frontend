"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/auth.service";
import toast from "react-hot-toast";
import images from "@/constants/images";

export function SuperAdminHeader() {
  const pathname = usePathname();
  const { data: currentUser } = useCurrentUser();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await AuthService.logout();
      toast.success("Déconnexion réussie");
      router.push("/auth/authenticate");
    } catch (error) {
      console.error("Error logging out:", error);
      toast.error("Erreur lors de la déconnexion");
    }
  };

  const getPageTitle = () => {
    if (pathname === "/super-admin") return "Dashboard";
    if (pathname?.startsWith("/super-admin/organizations")) return "Organisations";
    if (pathname?.startsWith("/super-admin/subscriptions")) return "Abonnements";
    if (pathname?.startsWith("/super-admin/plans")) return "Plans";
    if (pathname?.startsWith("/super-admin/contacts")) return "Demandes de contact";
    return "Super Admin";
  };

  return (
    <header className="h-16 bg-white border-b border-input-normal flex items-center justify-between px-6 lg:px-8 shrink-0">
      <div className="flex items-center gap-4">
        <span className="font-title text-lg text-content hidden sm:block">
          {getPageTitle()}
        </span>
      </div>

      <div className="flex items-center gap-4">
        {currentUser && (
          <div className="hidden md:flex items-center gap-3">
            <div className="text-right">
              <p className="font-content text-sm font-medium text-content">
                {currentUser.firstName} {currentUser.lastName}
              </p>
              <p className="font-content text-xs text-muted-foreground">Super Administrateur</p>
            </div>
            {currentUser.avatarUrl ? (
              <img
                src={currentUser.avatarUrl}
                alt={`${currentUser.firstName} ${currentUser.lastName}`}
                className="w-10 h-10 rounded-full object-cover border-2 border-input-normal"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-primary-dark flex items-center justify-center text-white font-content font-bold text-sm">
                {currentUser.firstName?.[0]}
                {currentUser.lastName?.[0]}
              </div>
            )}
          </div>
        )}

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 rounded-8px text-content hover:bg-secondary-light transition-colors"
          title="Déconnexion"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline font-content text-sm font-medium">Déconnexion</span>
        </button>
      </div>
    </header>
  );
}

