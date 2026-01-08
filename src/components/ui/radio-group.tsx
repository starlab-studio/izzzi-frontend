"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface RadioOption {
  id: string;
  label: string;
  value: string;
}

interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  onChange: (value: string) => void;
  className?: string;
  disabled?: boolean;
  name?: string;
}

export function RadioGroup({
  options,
  value,
  onChange,
  className,
  disabled = false,
  name,
}: RadioGroupProps) {
  const handleChange = (optionValue: string) => {
    if (!disabled) {
      onChange(optionValue);
    }
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {options.map((option) => {
        const isSelected = value === option.value;

        return (
          <label
            key={option.id}
            className={cn(
              "flex gap-4 items-center cursor-pointer",
              disabled && "cursor-not-allowed opacity-50"
            )}
          >
            <input
              type="radio"
              name={name || `radio-${option.id}`}
              value={option.value}
              checked={isSelected}
              onChange={() => handleChange(option.value)}
              disabled={disabled}
              className="hidden"
            />
            <div
              className={cn(
                "shrink-0 size-5 rounded-full border-2 transition-colors flex items-center justify-center",
                isSelected
                  ? "bg-[#EAEAE9] border-[#EAEAE9]"
                  : "bg-[#EAEAE9] border-[#EAEAE9]"
              )}
            >
              {isSelected && (
                <div className="w-2.5 h-2.5 rounded-full bg-content" />
              )}
            </div>
            <span className="text-base font-content text-content">
              {option.label}
            </span>
          </label>
        );
      })}
    </div>
  );
}

