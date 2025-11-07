"use client";

import { Info, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";

interface AlertBannerProps {
  variant: "trial-active" | "trial-ended";
  message: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export function AlertBanner({
  variant,
  message,
  actionLabel = "Je passe au plan Super Izzzi",
  actionHref = "/subscription",
  onActionClick,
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

  return (
    <div
      className={`flex items-center gap-14 justify-center p-4 rounded-lg border ${
        isActive
          ? "bg-[rgba(246,157,4,0.2)] border-primary-light"
          : "bg-[#FDD2B7] border-[#F26103]"
      }`}
    >
      <div className="flex items-center gap-2">
        {isActive ? (
          <Info className="w-[26px] h-[26px] text-primary-light flex-shrink-0" />
        ) : (
          <AlertTriangle className="w-[26px] h-[26px] text-[#F26103] flex-shrink-0" />
        )}
        <p
          className={`font-bold text-xs leading-normal ${
            isActive ? "text-primary-light" : "text-[#F26103]"
          }`}
          dangerouslySetInnerHTML={{ __html: message }}
        />
      </div>
      <button
        onClick={handleClick}
        className={`flex items-center gap-2.5 font-content text-base hover:underline flex-shrink-0 ${
          isActive ? "text-primary-light" : "text-[#F26103]"
        }`}
      >
        {actionLabel}
        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
          <path
            d="M6 12L10 8L6 4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

