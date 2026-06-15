"use client";

import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast: "rounded-card border border-border shadow-lg bg-white text-text-primary text-sm",
          success: "border-success text-success",
          error: "border-error text-error",
          warning: "border-warning text-warning",
          info: "border-brand-plum text-brand-plum",
        },
      }}
    />
  );
}
