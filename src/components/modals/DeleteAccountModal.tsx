"use client";

import * as React from "react";
import { MoveUpRight } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

interface DeleteAccountModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export function DeleteAccountModal({
  open,
  onOpenChange,
  className,
  onConfirm,
  onCancel,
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "max-w-[calc(100%-2rem)] sm:max-w-[531px] p-12 gap-7",
          className
        )}
      >
        <h2 className="text-[18px] font-title text-content leading-normal mb-8">
          Supprimer votre compte ?
        </h2>

        <p className="text-base font-content text-content leading-normal">
          <span className="font-bold">Cette action est définitive.</span> Votre compte, vos classes, et toutes vos données associées seront supprimés de façon permanente. Vous ne pourrez plus revenir en arrière.
        </p>

        <div className="flex items-center gap-7 mt-6">
          <CustomButton
            onClick={handleConfirm}
            className="flex items-center justify-center gap-7 px-[26px] py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
          >
            Supprimer mon compte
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
      </DialogContent>
    </Dialog>
  );
}

