"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MoveUpRight, X } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/ui/date-picker";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import CustomButton from "@/components/CustomButton";
import { subjectModalSchema, SubjectModalFormData } from "@/components/forms/schemas/subjectModalSchema";
import { ClassSubjectDetails } from "@/types/class";
import { cn } from "@/lib/utils";

// No need to format dates - we use type="date" which expects YYYY-MM-DD format

interface EditSubjectModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  subjectData?: ClassSubjectDetails | null;
  onSubmit?: (data: SubjectModalFormData) => void;
  onCancel?: () => void;
  className?: string;
}

export function EditSubjectModal({
  open,
  onOpenChange,
  subjectData,
  onSubmit,
  onCancel,
  className,
}: EditSubjectModalProps) {
  const form = useForm<SubjectModalFormData>({
    resolver: zodResolver(subjectModalSchema),
    defaultValues: {
      name: "",
      instructorName: "",
      instructorEmail: "",
      firstCourseDate: "",
      lastCourseDate: "",
    },
  });

  React.useEffect(() => {
    if (subjectData && open) {
      form.reset({
        name: subjectData.name || "",
        instructorName: subjectData.instructorName || "",
        instructorEmail: subjectData.instructorEmail || "",
        firstCourseDate: subjectData.firstCourseDate || "",
        lastCourseDate: subjectData.lastCourseDate || "",
      });
    }
  }, [subjectData, open, form]);

  React.useEffect(() => {
    if (!open) {
      form.reset();
    }
  }, [open, form]);

  const handleSubmit = (data: SubjectModalFormData) => {
    if (onSubmit) {
      onSubmit(data);
    }
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  const handleCancel = () => {
    form.reset();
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
      className={cn("sm:max-w-[540px] p-12 gap-6", className)}
    >
      <div className="flex flex-col gap-6 items-start">
        <DialogTitle className="text-[18px] font-title text-content leading-normal">
          Modifier la matière
        </DialogTitle>

        <form
          id="edit-subject-form"
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-6 w-full"
        >
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-3">
                <FieldLabel htmlFor="name" className="text-[14px] font-content text-content font-normal">
                  Nom de la matière
                </FieldLabel>
                <Input
                  {...field}
                  id="name"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez le nom de la matière"
                  autoComplete="off"
                  className={cn(
                    "h-[50px] px-5 py-[19px] border-input-normal text-base",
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
            name="instructorName"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-3">
                <FieldLabel htmlFor="instructorName" className="text-[14px] font-content text-content font-normal">
                  Nom de l'intervenant
                </FieldLabel>
                <Input
                  {...field}
                  id="instructorName"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez le nom de l'intervenant"
                  autoComplete="off"
                  className={cn(
                    "h-[50px] px-5 py-[19px] border-input-normal text-base",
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
            name="instructorEmail"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="flex flex-col gap-3">
                <FieldLabel htmlFor="instructorEmail" className="text-[14px] font-content text-content font-normal">
                  Email de l'intervenant
                </FieldLabel>
                <Input
                  {...field}
                  id="instructorEmail"
                  type="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="Entrez l'email de l'intervenant"
                  autoComplete="off"
                  className={cn(
                    "h-[50px] px-5 py-[19px] border-input-normal text-base",
                    fieldState.invalid && "border-input-error focus-visible:ring-input-error focus-visible:border-input-error"
                  )}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                )}
              </Field>
            )}
          />

          <div className="flex gap-6 items-start">
            <Controller
              name="firstCourseDate"
              control={form.control}
              render={({ field, fieldState }) => {
                // Convert string YYYY-MM-DD to Date object
                const parseDate = (dateStr: string | undefined): Date | null => {
                  if (!dateStr || !dateStr.trim()) return null;
                  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
                    const [year, month, day] = dateStr.split("-").map(Number);
                    return new Date(year, month - 1, day);
                  }
                  return null;
                };

                return (
                  <Field className="flex flex-col gap-3 flex-1">
                    <FieldLabel htmlFor="firstCourseDate" className="text-[14px] font-content text-content font-normal">
                      Date du premier cours
                    </FieldLabel>
                    <DatePicker
                      selectedDate={parseDate(field.value)}
                      onChange={(date) => {
                        field.onChange(date ? date.toISOString().split("T")[0] : "");
                      }}
                      placeholder="JJ/MM/AAAA"
                      error={fieldState.invalid}
                      onBlur={field.onBlur}
                      name={field.name}
                      className="w-full"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                    )}
                  </Field>
                );
              }}
            />

            <Controller
              name="lastCourseDate"
              control={form.control}
              render={({ field, fieldState }) => {
                // Convert string YYYY-MM-DD to Date object
                const parseDate = (dateStr: string | undefined): Date | null => {
                  if (!dateStr || !dateStr.trim()) return null;
                  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
                    const [year, month, day] = dateStr.split("-").map(Number);
                    return new Date(year, month - 1, day);
                  }
                  return null;
                };

                return (
                  <Field className="flex flex-col gap-3 flex-1">
                    <FieldLabel htmlFor="lastCourseDate" className="text-[14px] font-content text-content font-normal">
                      Date du dernier cours
                    </FieldLabel>
                    <DatePicker
                      selectedDate={parseDate(field.value)}
                      onChange={(date) => {
                        field.onChange(date ? date.toISOString().split("T")[0] : "");
                      }}
                      placeholder="JJ/MM/AAAA"
                      error={fieldState.invalid}
                      onBlur={field.onBlur}
                      name={field.name}
                      className="w-full"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-primary-dark" />
                    )}
                  </Field>
                );
              }}
            />
          </div>

          <div className="flex items-center gap-6 w-full justify-end mt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center gap-[10px] font-content text-base text-content hover:opacity-80 transition-opacity"
            >
              Annuler
              <X className="h-4 w-4" />
            </button>

            <CustomButton
              type="submit"
              form="edit-subject-form"
              className="flex items-center justify-center gap-[29px] px-[26px] py-4 bg-secondary-dark hover:bg-secondary-dark/90 h-auto font-content text-base text-content"
            >
              Modifier la matière
              <MoveUpRight className="h-4 w-4" />
            </CustomButton>
          </div>
        </form>
      </div>
    </Modal>
  );
}

