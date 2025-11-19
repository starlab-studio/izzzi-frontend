"use client";

import * as React from "react";
import { MoveUpRight, X } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

interface ArchiveClassModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onArchive?: () => void;
  onCancel?: () => void;
  className?: string;
}

export function ArchiveClassModal({
  open,
  onOpenChange,
  onArchive,
  onCancel,
  className,
}: ArchiveClassModalProps) {
  const handleArchive = () => {
    if (onArchive) {
      onArchive();
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("sm:max-w-[531px] p-12 gap-6", className)}
    >
      <div className="flex flex-col gap-6 items-start">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Archiver cette classe ?
        </DialogTitle>

        <p className="text-[16px] font-content text-content leading-normal w-full max-w-[435px]">
          Cette classe ne sera plus modifiable, ni restaurable, mais restera consultable à tout
          moment dans vos classes archivées.
        </p>

        <div className="flex items-center gap-6 w-full justify-end">
          <button
            type="button"
            onClick={handleCancel}
            className="flex items-center gap-[10px] font-content text-base text-content hover:opacity-80 transition-opacity"
          >
            Annuler
            <MoveUpRight className="h-4 w-4" />
          </button>

          <CustomButton
            type="button"
            onClick={handleArchive}
            className="flex items-center justify-center gap-[29px] px-[26px] py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
          >
            Archiver
            <MoveUpRight className="h-4 w-4" />
          </CustomButton>
        </div>
      </div>
    </Modal>
  );
}

