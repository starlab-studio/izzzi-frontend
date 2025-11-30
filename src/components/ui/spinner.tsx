"use client";

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SpinnerProps {
  message?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  containerClassName?: string;
}

const sizeClasses = {
  sm: "w-4 h-4",
  md: "w-8 h-8",
  lg: "w-12 h-12",
};

export function Spinner({
  message,
  size = "md",
  className,
  containerClassName,
}: SpinnerProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4",
        containerClassName
      )}
    >
      <Loader2
        className={cn(
          "animate-spin text-primary-dark",
          sizeClasses[size],
          className
        )}
      />
      {message && (
        <p className="text-sm text-muted-foreground font-content text-center">
          {message}
        </p>
      )}
    </div>
  );
}

