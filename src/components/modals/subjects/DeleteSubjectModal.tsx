"use client";

import * as React from "react";
import { MoveUpRight } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

interface DeleteSubjectModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onDelete?: () => void;
  onCancel?: () => void;
  className?: string;
}

export function DeleteSubjectModal({
  open,
  onOpenChange,
  onDelete,
  onCancel,
  className,
}: DeleteSubjectModalProps) {
  const handleDelete = () => {
    if (onDelete) {
      onDelete();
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
      <div className="flex flex-col gap-7 items-start">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Supprimer cette matière ?
        </DialogTitle>

        <p className="text-[16px] font-content text-content leading-normal w-full max-w-[435px]">
          Cette action est irréversible. La matière et toutes ses informations associées seront
          définitivement supprimées. Voulez-vous vraiment continuer ?
        </p>

        <div className="flex items-center gap-7 w-full">
          <CustomButton
            type="button"
            onClick={handleDelete}
            className="flex items-center justify-center gap-[29px] px-[26px] py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
          >
            Supprimer la matière
            <MoveUpRight className="h-4 w-4" />
          </CustomButton>

          <button
            type="button"
            onClick={handleCancel}
            className="flex items-center gap-[10px] font-content text-base text-content hover:opacity-80 transition-opacity"
          >
            Annuler
            <MoveUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Modal>
  );
}

