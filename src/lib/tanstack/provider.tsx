"use client";

import React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientProvider } from "./clients";

export const TanstackProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <QueryClientProvider client={queryClientProvider}>
      {children}
    </QueryClientProvider>
  );
};
