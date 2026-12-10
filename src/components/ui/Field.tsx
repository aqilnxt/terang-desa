import type { ReactNode } from "react";
import { CircleAlert } from "lucide-react";

type Props = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

/** Pembungkus label + petunjuk + pesan error untuk Input, Select, Textarea (UI-UX §3 Form validation). */
export function Field({ id, label, hint, error, children }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-body-md font-semibold text-text-primary">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-pesan`} className="flex items-center gap-1.5 text-label-sm text-error-text">
          <CircleAlert className="size-4 shrink-0 text-error" strokeWidth={1.75} aria-hidden />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-pesan`} className="text-label-sm text-text-secondary">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/** Kelas kotak isian bersama (DESIGN.md input). */
export function kelasIsian(error?: string) {
  return [
    "w-full rounded-md border bg-surface px-3.5 py-3 text-body-lg text-text-primary placeholder:text-text-disabled",
    "focus:outline-2 focus:outline-offset-0 focus:outline-focus-ring",
    error ? "border-error" : "border-border-strong",
  ].join(" ");
}
