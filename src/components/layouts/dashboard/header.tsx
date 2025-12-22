"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell, User } from "lucide-react";
import { usePathname } from "next/navigation";

import images from "@/constants/images";
import { Button } from "@/components/ui/button";
import Switch from "@/components/ui/switch";
import { OrganizationSwitcher } from "@/components/organization";
import { useActiveSubscription } from "@/hooks/subscription/useActiveSubscription";
import { useUserFullName } from "@/hooks/user/useCurrentUser";
import { NotificationsModal } from "@/components/modals";
import { useModal } from "@/hooks/useModal";
import {
  useNotifications,
  useMarkNotificationAsRead,
  useMarkAllNotificationsAsRead,
} from "@/hooks/notifications";
import { useCurrentMembership } from "@/hooks/organization/useCurrentMembership";
import { useClasses } from "@/hooks/classes";
import { getRoleLabel } from "@/components/organization";

const Header = () => {
  const { currentMembership } = useCurrentMembership();
  const { data: activeSubscription } = useActiveSubscription();
  const notificationsModal = useModal();
  const { data: notificationsData } = useNotifications();
  const markAsReadMutation = useMarkNotificationAsRead();
  const markAllAsReadMutation = useMarkAllNotificationsAsRead();

  const pathname = usePathname();
  const { data: classesData } = useClasses();

  const userName = useUserFullName();
  const organizationName = currentMembership?.organization.name || "";
  const roleName = getRoleLabel(currentMembership?.role || "");
  const unreadCount = notificationsData?.unreadCount || 0;

  const hasAnyClasses = (classesData?.data?.length ?? 0) > 0;
  const isOnClassesPage = pathname?.startsWith("/classes");
  const shouldMuteClassesTab = isOnClassesPage && !hasAnyClasses;

  // Rediriger vers la bonne page de profil selon le rôle
  const profilePath = currentMembership?.role === "admin" ? "/profile/admin" : "/profile";

  const handleMarkAsRead = (notificationId: string, read: boolean) => {
    markAsReadMutation.mutate({ notificationId, read });
  };

  const handleMarkAllAsRead = () => {
    markAllAsReadMutation.mutate();
  };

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
              {
                label: "Mes classes",
                href: "/classes",
                value: "classes",
              },
              { label: "Dashboard", href: "/dashboard", value: "dashboard" },
            ]}
            mutedValue={shouldMuteClassesTab ? "classes" : undefined}
          />
        </div>

        <div className="absolute right-4 sm:right-[20px] top-1/2 -translate-y-1/2 flex items-center gap-4 z-10">
          <Button
            variant="outline"
            size="icon"
            onClick={notificationsModal.onOpen}
            className="hidden md:inline-flex bg-background border border-[#E0E0E0] hover:!bg-[#EAEAE9] hover:!text-black rounded-[8px] p-[10px] h-auto w-auto relative"
          >
            <Bell className="size-[26px]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary-dark text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </Button>

          <div className="hidden md:flex items-center gap-3">
            <OrganizationSwitcher />

            <Link
              href={profilePath}
              className="flex items-center gap-[10px] cursor-pointer"
            >
              <div className="relative size-[51px] rounded-full bg-content text-background flex items-center justify-center overflow-hidden shrink-0">
                <User className="size-6" />
              </div>
              <div className="flex flex-col gap-0.5 items-start justify-center">
                <p className="text-base font-normal text-content leading-normal whitespace-nowrap">
                  {userName}
                </p>
                <div className="flex flex-col gap-0.5">
                  {organizationName && (
                    <p className="text-xs font-normal text-content/80 leading-normal">
                      {organizationName}
                    </p>
                  )}
                  <p className="text-xs font-bold text-content leading-normal">
                    {roleName}
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={notificationsModal.onOpen}
              className="bg-background border border-[#E0E0E0] hover:!bg-[#EAEAE9] hover:!text-black rounded-[8px] p-[10px] h-auto w-auto relative"
            >
              <Bell className="size-[20px]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-dark text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </Button>

            {/* Switch d'organisation - icône pour mobile */}
            <OrganizationSwitcher />

            <Link href={profilePath} className="inline-flex items-center">
              <div className="size-8 rounded-full bg-content text-background flex items-center justify-center shrink-0">
                <User className="size-4" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      <NotificationsModal
        open={notificationsModal.open}
        onOpenChange={notificationsModal.onOpenChange}
        notifications={notificationsData?.notifications || []}
        onMarkAsRead={handleMarkAsRead}
        onMarkAllAsRead={handleMarkAllAsRead}
      />
    </nav>
  );
};

export default Header;
