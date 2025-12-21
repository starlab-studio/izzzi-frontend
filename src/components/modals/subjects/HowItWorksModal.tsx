"use client";

import * as React from "react";
import { MoveUpRight } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

interface HowItWorksModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onConfirm?: () => void;
  className?: string;
}

export function HowItWorksModal({
  open,
  onOpenChange,
  onConfirm,
  className,
}: HowItWorksModalProps) {
  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("sm:max-w-[531px] p-12 gap-7", className)}
      contentProps={{
        showClose: true,
      }}
    >
      <div className="flex flex-col gap-7 items-start">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Comment ça marche ?
        </DialogTitle>

        <ul className="text-[16px] font-content text-content leading-normal list-disc space-y-0 w-full max-w-[435px] pl-6">
          <li className="mb-0">
            <span className="leading-normal">
              Le format de date attendu est le format américain{" "}
              <br />
              (&quot;2025-01-31&quot; pour le 31 janvier 2025 par exemple)
            </span>
          </li>
          <li className="mb-0">
            <span className="leading-normal">Ne renommez pas les colonnes</span>
          </li>
          <li>
            <span className="leading-normal">Exportez bien en CSV</span>
          </li>
        </ul>

        <div className="flex items-center justify-end w-full">
          <CustomButton
            type="button"
            onClick={handleConfirm}
            className="flex items-center justify-center gap-[29px] px-[26px] py-[20px] bg-[#FFE552] hover:bg-[#FFE552]/90 h-auto font-content text-base text-content"
          >
            J&apos;ai compris
            <MoveUpRight className="h-4 w-4" />
          </CustomButton>
        </div>
      </div>
    </Modal>
  );
}

