"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CheckboxOption {
  id: string;
  label: string;
  value: string;
}

interface CheckboxGroupProps {
  options: CheckboxOption[];
  value?: string[];
  onChange: (values: string[]) => void;
  className?: string;
  disabled?: boolean;
  name?: string;
}

export function CheckboxGroup({
  options,
  value = [],
  onChange,
  className,
  disabled = false,
  name,
}: CheckboxGroupProps) {
  const handleChange = (optionValue: string, checked: boolean) => {
    if (disabled) return;

    if (checked) {
      onChange([...value, optionValue]);
    } else {
      onChange(value.filter((v) => v !== optionValue));
    }
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {options.map((option) => {
        const isSelected = value.includes(option.value);

        return (
          <label
            key={option.id}
            className={cn(
              "flex gap-4 items-center cursor-pointer",
              disabled && "cursor-not-allowed opacity-50"
            )}
          >
            <input
              type="checkbox"
              name={name || `checkbox-${option.id}`}
              value={option.value}
              checked={isSelected}
              onChange={(e) => handleChange(option.value, e.target.checked)}
              disabled={disabled}
              className="hidden"
            />
            <div
              className={cn(
                "shrink-0 size-5 rounded-[5px] border-2 transition-colors flex items-center justify-center",
                isSelected
                  ? "bg-[#EAEAE9] border-[#EAEAE9]"
                  : "bg-[#EAEAE9] border-[#EAEAE9]"
              )}
            >
              {isSelected && (
                <svg
                  className="w-3 h-3 text-content"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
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

