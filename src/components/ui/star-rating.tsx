"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
  maxStars?: number;
  className?: string;
  disabled?: boolean;
}

export function StarRating({
  value,
  onChange,
  maxStars = 5,
  className,
  disabled = false,
}: StarRatingProps) {
  const handleClick = (starValue: number) => {
    if (!disabled) {
      onChange(starValue);
    }
  };

  return (
    <div className={cn("flex gap-3 items-center", className)}>
      {Array.from({ length: maxStars }, (_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= value;

        return (
          <button
            key={starValue}
            type="button"
            onClick={() => handleClick(starValue)}
            disabled={disabled}
            className={cn(
              "transition-colors",
              disabled ? "cursor-not-allowed" : "cursor-pointer",
              isFilled ? "text-[#FFE552]" : "text-[#E0E0E0]"
            )}
          >
            <Star
              className={cn(
                "w-[22px] h-[22px]",
                isFilled ? "fill-current" : "fill-none"
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

