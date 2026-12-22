// Einheitliche Erfolgs-/Fehlermeldung (FR019). role="alert" sorgt dafür, dass
// Screenreader die Meldung sofort vorlesen.

import type { ReactNode } from "react";

const VARIANTS = {
  error: "border-red-200 bg-red-50 text-red-800",
  success: "border-green-200 bg-green-50 text-green-800",
  info: "border-indigo-200 bg-indigo-50 text-indigo-800",
};

type AlertProps = {
  variant?: keyof typeof VARIANTS;
  children?: ReactNode;
};

export default function Alert({ variant = "info", children }: AlertProps) {
  if (!children) return null;
  return (
    <p role={variant === "error" ? "alert" : "status"} className={`rounded-lg border px-3 py-2 text-sm ${VARIANTS[variant]}`}>
      {children}
    </p>
  );
}
