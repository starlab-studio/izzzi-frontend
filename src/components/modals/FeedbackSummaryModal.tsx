"use client";

import * as React from "react";
import { FileText, MoveUpRight } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

interface FeedbackSummaryModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  summary?: string;
  onClose?: () => void;
}

export function FeedbackSummaryModal({
  open,
  onOpenChange,
  className,
  summary = "Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna extra. Deep ipsum steak thin personal party. Personal mouth large broccoli bbq crust Hawaiian pesto mushrooms. Lasagna extra.",
  onClose,
}: FeedbackSummaryModalProps) {
  const handleClose = () => {
    if (onClose) {
      onClose();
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
        <div className="flex items-center gap-2.5 mb-6">
          <div className="flex items-center justify-center rounded">
            <FileText className="w-4 h-4 text-content" />
          </div>
          <h2 className="text-[18px] font-title text-content leading-normal">
            Synthèse des retours
          </h2>
        </div>

        <p className="text-[14px] font-content text-content leading-normal">
          {summary}
        </p>

        <div className="flex items-center mt-6">
          <CustomButton
            onClick={handleClose}
            variant="ghost"
            className="flex items-center justify-start gap-2.5 px-0 py-0 h-auto font-content text-base text-content"
          >
            Fermer
            <MoveUpRight className="h-4 w-4" />
          </CustomButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}

