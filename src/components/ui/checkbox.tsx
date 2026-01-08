"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, checked, ...props }, ref) => {
    return (
      <label className={cn("flex items-center gap-3 cursor-pointer group", className)}>
        <div className="relative">
          <input
            type="checkbox"
            ref={ref}
            checked={checked}
            className="sr-only peer"
            {...props}
          />
          <div
            className={cn(
              "shrink-0 size-5 rounded-[5px] border-2 transition-colors flex items-center justify-center",
              checked
                ? "bg-input-default border-input-default"
                : "bg-input-default border-input-normal group-hover:border-content/50"
            )}
          >
            {checked && (
              <Check className="w-3 h-3 text-content stroke-[3]" />
            )}
          </div>
        </div>
        {label && (
          <span className="text-sm font-content text-content select-none">
            {label}
          </span>
        )}
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox };

