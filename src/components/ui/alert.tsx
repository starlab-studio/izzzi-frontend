"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { X, Info, AlertTriangle, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

const alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-sm [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg+div]:pl-8",
  {
    variants: {
      variant: {
        info: "bg-blue-50 border-blue-200 text-blue-900 [&>svg]:text-blue-600",
        warning: "bg-yellow-50 border-yellow-200 text-yellow-900 [&>svg]:text-yellow-600",
        success: "bg-green-50 border-green-200 text-green-900 [&>svg]:text-green-600",
        error: "bg-red-50 border-red-200 text-red-900 [&>svg]:text-red-600",
        trial: "bg-primary-light/10 border-primary-light/30 text-content [&>svg]:text-primary-dark",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
);

const iconMap = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  error: AlertCircle,
  trial: Info,
};

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      className,
      variant = "info",
      title,
      children,
      dismissible = false,
      onDismiss,
      action,
      ...props
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = React.useState(true);

    const handleDismiss = () => {
      setIsVisible(false);
      onDismiss?.();
    };

    if (!isVisible) return null;

    const Icon = iconMap[variant || "info"];

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        <Icon className="h-5 w-5" />
        <div className="flex-1 pl-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              {title && (
                <h5 className="mb-1 font-semibold leading-none tracking-tight font-content">
                  {title}
                </h5>
              )}
              <div className="text-sm [&_p]:leading-relaxed font-content">{children}</div>
            </div>
            {action && (
              <Button
                size="sm"
                variant="outline"
                onClick={action.onClick}
                className="h-9 whitespace-nowrap flex-shrink-0 bg-white hover:bg-gray-50"
              >
                {action.label}
                <span className="ml-2">→</span>
              </Button>
            )}
          </div>
        </div>
        {dismissible && (
          <button
            onClick={handleDismiss}
            className="absolute right-3 top-3 rounded-md p-1 hover:bg-black/5 transition-colors"
            aria-label="Fermer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }
);
Alert.displayName = "Alert";

export { Alert, alertVariants };





