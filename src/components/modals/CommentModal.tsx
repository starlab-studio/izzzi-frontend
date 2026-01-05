"use client";

import * as React from "react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";

interface CommentModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onComment: (comment: string) => void;
  isLoading?: boolean;
}

export function CommentModal({
  open,
  onOpenChange,
  onComment,
  isLoading = false,
}: CommentModalProps) {
  const [comment, setComment] = React.useState("");

  const handleSubmit = () => {
    if (comment.trim()) {
      onComment(comment.trim());
      setComment("");
      onOpenChange?.(false);
    }
  };

  const handleClose = () => {
    setComment("");
    onOpenChange?.(false);
  };

  return (
    <Modal
      open={open ?? false}
      onOpenChange={handleClose}
      className="sm:max-w-[500px] p-12 gap-7"
    >
      <DialogTitle className="text-[18px] font-title text-content leading-normal">
        Commenter l'alerte
      </DialogTitle>

      <div className="flex flex-col gap-4">
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Ajoutez votre commentaire..."
          className="min-h-[120px] resize-none"
          disabled={isLoading}
        />
      </div>

      <div className="flex gap-4 justify-end">
        <CustomButton
          onClick={handleClose}
          variant="outline"
          className="px-6 py-2"
          disabled={isLoading}
        >
          Annuler
        </CustomButton>
        <CustomButton
          onClick={handleSubmit}
          className="px-6 py-2 bg-secondary-dark hover:bg-secondary-dark/90"
          disabled={isLoading || !comment.trim()}
        >
          {isLoading ? "Envoi..." : "Commenter"}
        </CustomButton>
      </div>
    </Modal>
  );
}
