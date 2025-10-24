"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import {
  Controller,
  FormProvider,
  useFormContext,
  type Control,
  type ControllerFieldState,
  type ControllerRenderProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const FormFieldContext = React.createContext<{ name?: string; message?: string } | null>(null);

export const Form = FormProvider;

export type FormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName;
  control?: Control<TFieldValues>;
  rules?: Parameters<typeof Controller<TFieldValues, TName>>[0]["rules"];
  render: (props: {
    field: ControllerRenderProps<TFieldValues, TName>;
    fieldState: ControllerFieldState;
  }) => React.ReactNode;
};

export function FormField<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues>>(
  props: FormFieldProps<TFieldValues, TName>
) {
  const ctx = useFormContext<TFieldValues>();
  const control = props.control ?? ctx.control;

  return (
    <Controller
      control={control}
      name={props.name}
      rules={props.rules}
      render={({ field, fieldState }) => (
        <FormFieldContext.Provider
          value={{ name: String(props.name), message: fieldState.error?.message }}
        >
          {props.render({ field, fieldState })}
        </FormFieldContext.Provider>
      )}
    />
  );
}

export const FormItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => (
    <div ref={ref} className={cn(className)} {...rest} />
  )
);
FormItem.displayName = "FormItem";

export const FormLabel = React.forwardRef<
  React.ElementRef<typeof Label>,
  React.ComponentPropsWithoutRef<typeof Label>
>(({ className, ...rest }, ref) => (
  <Label ref={ref} className={cn(className)} {...rest} />
));
FormLabel.displayName = "FormLabel";

export const FormControl = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof Slot>
>(({ className, ...rest }, ref) => <Slot ref={ref} className={cn(className)} {...rest} />);
FormControl.displayName = "FormControl";

export const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...rest }, ref) => {
  const fieldCtx = React.useContext(FormFieldContext);
  const message = children ?? fieldCtx?.message;
  if (!message) return null;
  return (
    <p ref={ref} className={cn("text-sm text-red-600", className)} {...rest}>
      {message}
    </p>
  );
});
FormMessage.displayName = "FormMessage";