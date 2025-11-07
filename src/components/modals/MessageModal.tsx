"use client";

import * as React from "react";
import { ArrowRight, MoveUpRight, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import CustomButton from "@/components/CustomButton";
import { cn } from "@/lib/utils";

interface MessageModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  defaultSubject?: string;
  defaultMessage?: string;
  onSend?: (subject: string, message: string) => void;
  onCancel?: () => void;
  className?: string;
}

export function MessageModal({
  open,
  onOpenChange,
  title = "Envoyer un message aux étudiants",
  description = "Ce message est généré via IA, vous pouvez le modifier avant de l'envoyer.",
  defaultSubject = "",
  defaultMessage = "",
  onSend,
  onCancel,
  className,
}: MessageModalProps) {
  const [subject, setSubject] = React.useState(defaultSubject);
  const [message, setMessage] = React.useState(defaultMessage);

  React.useEffect(() => {
    setSubject(defaultSubject);
    setMessage(defaultMessage);
  }, [defaultSubject, defaultMessage]);

  const handleSend = () => {
    if (onSend) {
      onSend(subject, message);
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
          "max-w-[calc(100%-2rem)] sm:max-w-[683px] p-6 sm:p-12 gap-6",
          className
        )}
      >
        <div className="flex flex-col gap-4">
          <h2 className="text-[18px] font-title text-content leading-normal">
            {title}
          </h2>
          <p className="text-[12px] font-content text-content leading-normal">
            {description}
          </p>
        </div>

        <Separator className="bg-input-normal h-px my-4" />

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <Label htmlFor="subject" className="text-[14px] font-content text-content font-normal">
              Objet
            </Label>
            <Input
              id="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Entrez l'objet du message"
              className="h-[50px] px-5 py-[19px] border-input-normal text-base"
            />
          </div>

          <div className="flex flex-col gap-3">
            <Label htmlFor="message" className="text-[14px] font-content text-content font-normal">
              Message
            </Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Entrez votre message"
              className="min-h-[200px] sm:min-h-[250px] border-input-normal text-base px-5 py-[19px]"
            />
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row mt-4 gap-4">
          <CustomButton
            onClick={handleCancel}
            variant="outline"
            className="flex items-center justify-center gap-[29px] px-[26px] bg-white border-input-default h-auto py-3 font-content text-base"
          >
            Annuler
            <X className="h-4 w-4" />
          </CustomButton>

          <CustomButton
            onClick={handleSend}
            className="flex items-center justify-center gap-[29px] px-[26px]  bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
          >
            Envoyer le message
            <MoveUpRight className="w-4 h-4" />
          </CustomButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

