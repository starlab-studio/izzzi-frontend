"use client";

import { useSubscriptionAlerts } from '@/hooks/subscription/useSubscriptionAlerts';
import { AlertBanner } from '@/components/ui/alert-banner';
import { cn } from '@/lib/utils';

interface SubscriptionAlertBannerProps {
  className?: string;
}

interface SubscriptionAlertBannerProps {
  className?: string;
  currentClassesCount?: number;
}

export function SubscriptionAlertBanner({ 
  className,
  currentClassesCount 
}: SubscriptionAlertBannerProps) {
  const alert = useSubscriptionAlerts({ currentClassesCount });

  if (!alert) return null;

  return (
    <div className={cn("mb-6", className)}>
      <AlertBanner
        variant={alert.variant}
        message={typeof alert.message === 'string' ? alert.message : String(alert.message)}
        actionLabel={alert.actionLabel}
        actionHref={alert.actionHref}
      />
    </div>
  );
}

