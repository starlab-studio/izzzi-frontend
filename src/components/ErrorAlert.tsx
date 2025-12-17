"use client";

import React from "react";

type ErrorAlertProps = {
  title?: string;
  message?: string | null;
  errors?: string[] | null;
  className?: string;
};

export function ErrorAlert({
  title = "Erreur",
  message,
  errors,
  className = "",
}: ErrorAlertProps) {
  if (!message && (!errors || errors.length === 0)) return null;

  return (
    <div
      className={`mb-4 p-4 bg-destructive/10 border border-destructive text-destructive rounded-none ${className}`}
    >
      <p className="font-semibold mb-2">{title}</p>
      {errors && errors.length > 0 ? (
        <ul className="list-disc list-inside space-y-1 text-sm">
          {errors.map((error, index) => (
            <li className="list-none" key={index}>
              {error}
            </li>
          ))}
        </ul>
      ) : (
        message && <p className="text-sm">{message}</p>
      )}
    </div>
  );
}

export default ErrorAlert;
