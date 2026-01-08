"use client";

import { cn } from "@/lib/utils";

interface SpinnerProps {
  message?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  containerClassName?: string;
}

const sizeClasses = {
  sm: {
    spinner: "size-12",
    border: "border-[6px]",
    gap: "gap-3",
  },
  md: {
    spinner: "size-20",
    border: "border-[10px]",
    gap: "gap-4",
  },
  lg: {
    spinner: "size-28",
    border: "border-[14px]",
    gap: "gap-6",
  },
};

export function Spinner({
  message,
  size = "md",
  className,
  containerClassName,
}: SpinnerProps) {
  const sizeConfig = sizeClasses[size];
  
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center",
        sizeConfig.gap,
        containerClassName
      )}
    >
      <div
        className={cn(
          "rounded-full border-secondary-dark border-t-transparent animate-spin",
          sizeConfig.spinner,
          sizeConfig.border,
          className
        )}
      />
      {message && (
        <p className="text-sm font-content text-content/70 text-center max-w-md">
          {message}
        </p>
      )}
    </div>
  );
}

