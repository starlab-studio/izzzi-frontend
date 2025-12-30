"use client";

import * as React from "react";
import { MoveUpRight } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { DialogTitle } from "@/components/ui/dialog";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

interface DeleteAccountModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

export function DeleteAccountModal({
  open,
  onOpenChange,
  className,
  onConfirm,
  onCancel,
  isLoading = false,
}: DeleteAccountModalProps) {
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
        Supprimer votre compte ?
      </DialogTitle>

      <p className="text-base font-content text-content leading-normal">
        <span className="font-bold">Cette action est définitive.</span> Votre
        compte, vos classes, et toutes vos données associées seront supprimés de
        façon permanente. Vous ne pourrez plus revenir en arrière.
      </p>

      <div className="flex items-center justify-between mt-6">
        <CustomButton
          onClick={handleConfirm}
          isLoading={isLoading}
          disabled={isLoading}
          className="flex items-center justify-center gap-3 px-5 py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
        >
          Supprimer mon compte
          <MoveUpRight className="w-4 h-4" />
        </CustomButton>

        <CustomButton
          onClick={handleCancel}
          disabled={isLoading}
          variant="outline"
          className="bg-white border border-input-normal hover:bg-background text-content font-content text-base px-5 py-4 h-auto flex items-center gap-[29px]"
        >
          Annuler
          <MoveUpRight className="h-4 w-4" />
        </CustomButton>
      </div>
    </Modal>
  );
}
