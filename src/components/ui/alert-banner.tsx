"use client";

import { Info, CircleAlert, MoveUpRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";

interface AlertBannerProps {
  variant: "trial-active" | "trial-ended" | "warning";
  message: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  className?: string;
}

export function AlertBanner({
  variant,
  message,
  actionLabel = "Je passe au plan Super Izzzi",
  actionHref = "/subscription",
  onActionClick,
  className,
}: AlertBannerProps) {
  const router = useRouter();

  const handleClick = () => {
    if (onActionClick) {
      onActionClick();
    } else {
      router.push(actionHref);
    }
  };

  const isActive = variant === "trial-active";
  const isWarning = variant === "warning";

  return (
    <div
      className={cn(
        "ml-auto flex w-full max-w-[680px] flex-col items-start gap-3 rounded-lg border px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-5 lg:px-5",
        isActive
          ? "border-primary-light bg-primary-light/15"
          : isWarning
          ? "border-primary-dark bg-primary-dark/10"
          : "border-primary-dark bg-primary-dark/10",
        className
      )}
    >
      <div className="flex w-full items-center gap-2.5 sm:w-auto">
        {isActive ? (
          <Info className="h-8 w-8 text-primary-light" />
        ) : (
          <CircleAlert className="h-8 w-8 text-primary-dark" />
        )}
        <p
          className={cn(
            "font-content text-[11px] font-semibold leading-relaxed sm:text-[13px]",
            isActive ? "text-primary-light" : "text-primary-dark"
          )}
          dangerouslySetInnerHTML={{ __html: message }}
        />
      </div>
      {actionLabel && (
        <button
          onClick={handleClick}
          className={cn(
            "inline-flex w-full items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:w-auto sm:text-sm",
            isActive
              ? "text-primary-light hover:bg-primary-light/10"
              : "text-primary-dark hover:bg-primary-dark/10"
          )}
        >
          {actionLabel}
          <MoveUpRight className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
        </button>
      )}
    </div>
  );
}