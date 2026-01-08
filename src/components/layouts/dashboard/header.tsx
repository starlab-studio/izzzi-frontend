"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bell, User, Menu, X, LayoutDashboard, GraduationCap, Crown } from "lucide-react";
import { usePathname } from "next/navigation";

import images from "@/constants/images";
import { Button } from "@/components/ui/button";
import Switch from "@/components/ui/switch";
import { OrganizationSwitcher } from "@/components/organization";
import { useCurrentSubscription } from "@/hooks/subscription/useCurrentSubscription";
import { useUserFullName, useCurrentUser } from "@/hooks/user/useCurrentUser";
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
import { cn } from "@/lib/utils";

const Header = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentMembership } = useCurrentMembership();
  const { data: currentSubscription } = useCurrentSubscription();
  const notificationsModal = useModal();
  const { data: notificationsData } = useNotifications();
  const markAsReadMutation = useMarkNotificationAsRead();
  const markAllAsReadMutation = useMarkAllNotificationsAsRead();

  const pathname = usePathname();
  const { data: classesData } = useClasses();

  const userName = useUserFullName();
  const { data: currentUser } = useCurrentUser();
  const organizationName = currentMembership?.organization.name || "";
  const roleName = getRoleLabel(currentMembership?.role || "");
  const unreadCount = notificationsData?.unreadCount || 0;

  const getPlanDisplayName = () => {
    if (!currentSubscription?.plan) return null;
    const planName = currentSubscription.plan.name;
    if (planName === "izzzi") return "Izzzi";
    if (planName === "super-izzzi") return "Super Izzzi";
    return planName;
  };

  const planDisplayName = getPlanDisplayName();

  const hasAnyClasses = (classesData?.data?.length ?? 0) > 0;
  const isOnClassesPage = pathname?.startsWith("/classes");
  const shouldMuteClassesTab = isOnClassesPage && !hasAnyClasses;

  const profilePath = currentMembership?.role === "admin" ? "/profile/admin" : "/profile";

  const handleMarkAsRead = (notificationId: string, read: boolean) => {
    markAsReadMutation.mutate({ notificationId, read });
  };

  const handleMarkAllAsRead = () => {
    markAllAsReadMutation.mutate();
  };

  const closeSidebar = () => setSidebarOpen(false);

  const navItems = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      active: pathname === "/dashboard",
    },
    {
      label: "Mes classes",
      href: "/classes",
      icon: GraduationCap,
      active: isOnClassesPage,
      muted: shouldMuteClassesTab,
    },
  ];

  return (
    <>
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

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block z-10">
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

          <div className="absolute right-4 sm:right-[20px] top-1/2 -translate-y-1/2 flex items-center gap-2 lg:gap-4 z-10">
          <Button
            variant="outline"
            size="icon"
            onClick={notificationsModal.onOpen}
              className="hidden lg:inline-flex bg-background border border-[#E0E0E0] hover:!bg-[#EAEAE9] hover:!text-black rounded-[8px] p-[10px] h-auto w-auto relative"
          >
            <Bell className="size-[26px]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary-dark text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </Button>

            <div className="hidden lg:flex items-center gap-3">
            <OrganizationSwitcher />

            <Link
              href={profilePath}
              className="flex items-center gap-[10px] cursor-pointer"
            >
              <div className="relative size-[51px] rounded-full bg-content text-background flex items-center justify-center overflow-hidden shrink-0">
                {currentUser?.avatarUrl ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt={userName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="size-6" />
                )}
              </div>
              <div className="flex flex-col gap-0.5 items-start justify-center">
                <p className="text-base font-normal text-content leading-normal whitespace-nowrap">
                  {userName}
                </p>
                <div className="flex flex-col gap-0.5">
                  {organizationName && (
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-xs font-normal text-content/80 leading-normal">
                        {organizationName}
                      </p>
                      {planDisplayName && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] bg-primary-dark text-white font-medium text-[10px] leading-tight whitespace-nowrap">
                          <Crown className="w-2.5 h-2.5" />
                          {planDisplayName}
                        </span>
                      )}
                    </div>
                  )}
                  <p className="text-xs font-bold text-content leading-normal">
                    {roleName}
                  </p>
                </div>
              </div>
            </Link>
          </div>

            <div className="lg:hidden flex items-center gap-2">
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

              <div className="hidden md:block">
            <OrganizationSwitcher />
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={() => setSidebarOpen(true)}
                className="bg-background border border-[#E0E0E0] hover:!bg-[#EAEAE9] hover:!text-black rounded-[8px] p-[10px] h-auto w-auto"
              >
                <Menu className="size-[20px]" />
              </Button>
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

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[60] lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-[280px] bg-white z-[70] transform transition-transform duration-300 ease-in-out lg:hidden shadow-xl",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-[#E0E0E0]">
          <Image
            src={images.LogoHeader}
            alt="Logo IZZZI"
            width={90}
            height={43}
            className="h-[43px] w-auto"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={closeSidebar}
            className="hover:bg-[#EAEAE9] rounded-[8px] p-2 h-auto w-auto"
          >
            <X className="size-5" />
          </Button>
        </div>

        <div className="p-4 border-b border-[#E0E0E0]">
          <Link
            href={profilePath}
            onClick={closeSidebar}
            className="flex items-center gap-3"
          >
            <div className="size-12 rounded-full bg-content text-background flex items-center justify-center overflow-hidden shrink-0">
              {currentUser?.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={userName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="size-5" />
              )}
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-base font-medium text-content leading-normal">
                {userName}
              </p>
              <div className="flex flex-col gap-0.5">
                {organizationName && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-xs font-normal text-content/80 leading-normal">
                      {organizationName}
                    </p>
                    {planDisplayName && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] bg-primary-dark text-content font-medium text-[10px] leading-tight whitespace-nowrap">
                        <Crown className="w-2.5 h-2.5" />
                        {planDisplayName}
                      </span>
                    )}
                  </div>
                )}
                <p className="text-xs font-bold text-content leading-normal">
                  {roleName}
                </p>
              </div>
            </div>
          </Link>
        </div>

        <div className="p-4 border-b border-[#E0E0E0] md:hidden">
          <p className="text-xs font-medium text-content/60 uppercase mb-2">
            Organisation
          </p>
          <OrganizationSwitcher />
        </div>

        <div className="p-4">
          <p className="text-xs font-medium text-content/60 uppercase mb-3">
            Navigation
          </p>
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeSidebar}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-[8px] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  item.muted
                    ? "bg-[#EDEDE9] text-white pointer-events-none"
                    : item.active
                      ? "bg-content text-background"
                      : "text-content hover:bg-accent"
                )}
              >
                <item.icon className="size-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Header;
