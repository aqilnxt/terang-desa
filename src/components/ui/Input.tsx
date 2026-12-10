"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Field, kelasIsian } from "./Field";

type Props = Omit<ComponentProps<"input">, "id"> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
};

/** Input teks / email / password (DESIGN.md Input, varian Type=Password dengan ikon mata). */
export function Input({ id, label, hint, error, type = "text", ...rest }: Props) {
  const [terlihat, setTerlihat] = useState(false);
  const sandi = type === "password";
  const isian = (
    <input
      id={id}
      type={sandi && terlihat ? "text" : type}
      className={kelasIsian(error) + (sandi ? " pr-12" : "")}
      aria-invalid={error ? true : undefined}
      aria-describedby={error || hint ? `${id}-pesan` : undefined}
      {...rest}
    />
  );

  return (
    <Field id={id} label={label} hint={hint} error={error}>
      {sandi ? (
        <div className="relative">
          {isian}
          <button
            type="button"
            onClick={() => setTerlihat((v) => !v)}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-md text-text-secondary"
            aria-label={terlihat ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
          >
            {terlihat ? <EyeOff className="size-5" strokeWidth={1.75} /> : <Eye className="size-5" strokeWidth={1.75} />}
          </button>
        </div>
      ) : (
        isian
      )}
    </Field>
  );
}
