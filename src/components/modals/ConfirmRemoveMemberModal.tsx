"use client";

import * as React from "react";
import { MoveUpRight } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { DialogTitle } from "@/components/ui/dialog";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

interface ConfirmRemoveMemberModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  memberName?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export function ConfirmRemoveMemberModal({
  open,
  onOpenChange,
  className,
  memberName = "ce membre",
  onConfirm,
  onCancel,
}: ConfirmRemoveMemberModalProps) {
  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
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
      className={cn("sm:max-w-[531px] p-12 gap-7", className)}
    >
      <DialogTitle className="text-[18px] font-title text-content leading-normal mb-8">
        Retirer {memberName} de l'organisation ?
      </DialogTitle>

      <p className="text-base font-content text-content leading-normal">
        <span className="font-bold">Cette action est définitive.</span> {memberName} perdra l'accès à cette organisation et ne pourra plus accéder aux classes et données associées.
      </p>

      <div className="flex items-center gap-7 mt-6">
        <CustomButton
          onClick={handleConfirm}
          className="flex items-center justify-center gap-7 px-[26px] py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
        >
          Retirer le membre
          <MoveUpRight className="w-4 h-4" />
        </CustomButton>

        <CustomButton
          onClick={handleCancel}
          variant="ghost"
          className="flex items-center justify-start gap-2.5 px-0 py-0 h-auto font-content text-base text-content"
        >
          Annuler
          <MoveUpRight className="h-4 w-4" />
        </CustomButton>
      </div>
    </Modal>
  );
}

