"use client";

import * as React from "react";
import { Modal } from "@/components/ui/modal";
import { DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface LoaderModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  title?: string;
  subtitle?: string;
}

export function LoaderModal({
  open,
  onOpenChange,
  className,
  title = "Votre matière a bien été ajoutée.",
  subtitle = "Redirection en cours…",
}: LoaderModalProps) {
  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("sm:max-w-[450px] p-12 gap-2 border border-input-default", className)}
      contentProps={{ showClose: false }}
    >
        <div className="flex items-center justify-center mb-4">
          <div className="relative w-[181px] h-[181px]">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 181 181"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="90.5"
                cy="90.5"
                r="64.5"
                stroke="#EAEAE9"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            
            <svg
              className="absolute inset-0 w-full h-full animate-spin"
              viewBox="0 0 181 181"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ animationDuration: "1s" }}
            >
              <circle
                cx="90.5"
                cy="90.5"
                r="64.5"
                stroke="#FFE552"
                strokeWidth="26"
                fill="none"
                strokeDasharray="270 135"
                strokeLinecap="round"
                transform="rotate(-90 90.5 90.5)"
              />
            </svg>
          </div>
        </div>

        <div className="flex flex-col gap-4 items-center justify-center text-center">
          <DialogTitle className="text-[18px] font-title text-content leading-normal">
            {title}
          </DialogTitle>
          <p className="text-base font-content text-content leading-normal">
            {subtitle}
          </p>
        </div>
    </Modal>
  );
}

