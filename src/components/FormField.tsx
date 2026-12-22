// Wiederverwendbares Eingabefeld mit Label (Tailwind-Styling).
// Wird von Sign-In und Sign-Up genutzt, kann aber auch für die Event-Formulare
// verwendet werden.

import type { ComponentPropsWithoutRef, ReactNode } from "react";

type FormFieldProps = ComponentPropsWithoutRef<"input"> & {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
};

export default function FormField({ id, label, hint, ...inputProps }: FormFieldProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 disabled:bg-slate-100"
        {...inputProps}
      />
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
