"use client";

import { useEffect } from "react";
import { useCurrentUser } from "@/hooks/user/useCurrentUser";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import { useCurrentSubscription } from "@/hooks/subscription/useCurrentSubscription";
import { useOrganizationStats } from "@/hooks/organization/useOrganizationStats";
import { useAnalytics } from "@/hooks/useAnalytics";

export function PostHogIdentify() {
  const { data: user, isLoading: isLoadingUser } = useCurrentUser();
  const { currentOrganization, currentOrganizationId } =
    useCurrentOrganization();
  const { data: subscription } = useCurrentSubscription();
  const { data: orgStats } = useOrganizationStats(
    currentOrganizationId || null
  );
  const analytics = useAnalytics();

  useEffect(() => {
    if (!isLoadingUser && user) {
      const userRole = user.role || "admin";
      const organizationId = currentOrganizationId || undefined;

      analytics.identify({
        userId: user.id,
        email: user.email,
        name: `${user.firstName} ${user.lastName}`,
        role: userRole as "admin" | "learning_manager" | "super_admin",
        organizationId,
        subscriptionPlan: subscription?.plan?.name,
        createdAt: new Date(user.createdAt),
      });
    }
  }, [user, isLoadingUser, subscription, currentOrganizationId, analytics]);

  useEffect(() => {
    if (currentOrganization && currentOrganizationId) {
      const planName = subscription?.plan?.name || "free";
      const classCount = orgStats?.totalClasses || 0;
      const studentCount = 0;
      const teacherCount = orgStats?.totalUsers || 0;

      analytics.setOrganization({
        id: currentOrganization.id,
        name: currentOrganization.name,
        plan: planName,
        classCount,
        studentCount,
        teacherCount,
        createdAt: new Date(currentOrganization.createdAt),
      });
    }
  }, [
    currentOrganization,
    currentOrganizationId,
    subscription,
    orgStats,
    analytics,
  ]);

  return null;
}
