"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MoveUpRight, X } from "lucide-react";
import { DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import CustomButton from "@/components/CustomButton";
import { classModalSchema, ClassModalFormData, ClassModalFormInputType } from "@/components/forms/schemas/classModalSchema";
import { ClassDetails } from "@/types/class";
import { cn } from "@/lib/utils";

interface EditClassModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  classData?: ClassDetails | null;
  onSubmit?: (data: ClassModalFormData) => void;
  onCancel?: () => void;
  className?: string;
}

export function EditClassModal({
  open,
  onOpenChange,
  classData,
  onSubmit,
  onCancel,
  className,
}: EditClassModalProps) {
  const form = useForm<ClassModalFormInputType, unknown, ClassModalFormData>({
    resolver: zodResolver(classModalSchema),
    defaultValues: {
      name: classData?.name || "",
      studentsCount: "" as unknown as number,
      studentEmails: classData?.students?.map((s) => s.email).join("; ") || classData?.studentEmails?.join("; ") || "",
      description: classData?.description || "",
    },
  });

  React.useEffect(() => {
    if (classData && open) {
      form.reset({
        name: classData.name || "",
        studentsCount: (classData.student_count || classData.studentsCount || 0) as unknown as string,
        studentEmails: classData.students?.map((s) => s.email).join("; ") || classData.studentEmails?.join("; ") || "",
        description: classData.description || "",
      });
    }
  }, [classData, open, form]);

  const handleSubmit = (data: ClassModalFormData) => {
    if (onSubmit) {
      onSubmit(data);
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
    if (classData) {
      form.reset({
        name: classData.name || "",
        studentsCount: (classData.student_count || classData.studentsCount || 0) as unknown as string,
        studentEmails: classData.students?.map((s) => s.email).join("; ") || classData.studentEmails?.join("; ") || "",
        description: classData.description || "",
      });
    }
  };

  return (
    <Modal
      open={open ?? false}
      onOpenChange={onOpenChange ?? (() => {})}
      className={cn("sm:max-w-[438px] p-12 gap-6", className)}
    >
      <div className="flex flex-col gap-6 items-start">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Modifier la classe
        </DialogTitle>

        <form
          id="edit-class-form"
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-6 w-full"
        >
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-3">
                <FieldLabel htmlFor="name" className="text-[14px] font-content text-content font-normal">
                  Nom de la classe
                </FieldLabel>
                <Input
                  {...field}
                  id="name"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez le nom de la classe"
                  autoComplete="off"
                  className={cn(
                    "h-[58px] px-5 py-[19px] border-input-normal text-base",
                    fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                  )}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                )}
              </Field>
            )}
          />

          <Controller
            name="studentsCount"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-3">
                <FieldLabel
                  htmlFor="studentsCount"
                  className="text-[14px] font-content text-content font-normal"
                >
                  Nombre d'étudiants
                </FieldLabel>
                <Input
                  {...field}
                  id="studentsCount"
                  type="number"
                  inputMode="numeric"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez le nombre d'étudiants"
                  min="1"
                  value={String(field.value ?? "")}
                  onChange={(e) => {
                    field.onChange(e.target.value ? Number(e.target.value) : 0);
                  }}
                  autoComplete="off"
                  className={cn(
                    "h-[58px] px-5 py-[19px] border-input-normal text-base",
                    fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                  )}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                )}
              </Field>
            )}
          />

          <Controller
            name="studentEmails"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-3">
                <FieldLabel
                  htmlFor="studentEmails"
                  className="text-[14px] font-content text-content font-normal"
                >
                  Adresses mail des étudiants
                </FieldLabel>
                <Textarea
                  {...field}
                  id="studentEmails"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez les adresses mails étudiants séparées par un point virgule (;)"
                  className={cn(
                    "min-h-[100px] border-input-normal text-base px-5 py-[19px]",
                    fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                  )}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                )}
              </Field>
            )}
          />

          <Controller
            name="description"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-3">
                <FieldLabel
                  htmlFor="description"
                  className="text-[14px] font-content text-content font-normal"
                >
                  Description (facultatif)
                </FieldLabel>
                <Input
                  {...field}
                  id="description"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez une description (spé, rythme...)"
                  autoComplete="off"
                  className={cn(
                    "h-[58px] px-5 py-[19px] border-input-normal text-base",
                    fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                  )}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                )}
              </Field>
            )}
          />

          <DialogFooter className="flex justify-end mt-0 pt-0">
            <CustomButton
              type="submit"
              form="edit-class-form"
              className="flex items-center justify-center gap-[29px] px-[26px] py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
            >
              Modifier la classe
              <MoveUpRight className="h-4 w-4" />
            </CustomButton>
          </DialogFooter>
        </form>
      </div>
    </Modal>
  );
}

