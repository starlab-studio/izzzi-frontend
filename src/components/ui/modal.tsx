"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type DialogContentProps = React.ComponentPropsWithoutRef<typeof DialogContent>;

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
  contentProps?: Omit<DialogContentProps, "children"> & {
    className?: string;
  };
}

export function Modal({
  open,
  onOpenChange,
  children,
  className,
  contentProps,
}: ModalProps) {
  const { className: contentClassName, ...restContentProps } = contentProps || {};
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn("max-w-[calc(100%-2rem)]", className, contentClassName)}
        {...restContentProps}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}
