"use client";
import { AxiosError } from "axios";
import toast from "react-hot-toast";

export function getApiErrorMessage(
  error: unknown,
  t: (key: string) => string
): string {
  let message = "Une erreur est survenue. Veuillez réessayer plus tard";

  if (error && typeof error === "object") {
    const axiosError = error as AxiosError<any>;

    const errors = axiosError.response?.data?.errors;
    if (errors && errors.length > 0) {
      const firstError = errors[0];
      if (firstError.code && t) {
        message = t(firstError.code);
      } else {
        message = firstError.message || message;
      }
    }
  }
  return message;
}

export function handleApiError(
  error: unknown,
  t: (key: string) => string
): void {
  const message = getApiErrorMessage(error, t);
  toast.error(message);
}
