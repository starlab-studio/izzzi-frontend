"use client";

import * as React from "react";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MoveUpRight, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import CustomButton from "@/components/CustomButton";
import { messageModalSchema, MessageModalFormData } from "@/components/forms/schemas/messageModalSchema";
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
  const form = useForm<MessageModalFormData>({
    resolver: zodResolver(messageModalSchema),
    defaultValues: {
      subject: defaultSubject,
      message: defaultMessage,
    },
  });

  React.useEffect(() => {
    form.reset({
      subject: defaultSubject,
      message: defaultMessage,
    });
  }, [defaultSubject, defaultMessage, form]);

  const handleSubmit = (data: MessageModalFormData) => {
    if (onSend) {
      onSend(data.subject, data.message);
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
    form.reset();
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
    form.reset();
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

        <form id="message-form" onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col gap-4">
          <Controller
            name="subject"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex flex-col gap-3">
                <FieldLabel htmlFor="subject" className="text-[14px] font-content text-content font-normal">
                  Objet
                </FieldLabel>
                <Input
                  {...field}
                  id="subject"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez l'objet du message"
                  className="h-[50px] px-5 py-[19px] border-input-normal text-base"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="message"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex flex-col gap-3">
                <FieldLabel htmlFor="message" className="text-[14px] font-content text-content font-normal">
                  Message
                </FieldLabel>
                <Textarea
                  {...field}
                  id="message"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez votre message"
                  className="min-h-[200px] sm:min-h-[250px] border-input-normal text-base px-5 py-[19px]"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <DialogFooter className="flex-col sm:flex-row mt-4 gap-4">
            <CustomButton
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="flex items-center justify-center gap-[29px] px-[26px] bg-white border-input-default h-auto py-3 font-content text-base"
            >
              Annuler
              <X className="h-4 w-4" />
            </CustomButton>

            <CustomButton
              type="submit"
              form="message-form"
              className="flex items-center justify-center gap-[29px] px-[26px]  bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
            >
              Envoyer le message
              <MoveUpRight className="h-4 w-4" />
            </CustomButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

