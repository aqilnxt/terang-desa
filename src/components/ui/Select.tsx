import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { Field, kelasIsian } from "./Field";

type Opsi = { value: string; label: string };

type Props = Omit<ComponentProps<"select">, "id"> & {
  id: string;
  label: string;
  opsi: Opsi[];
  placeholder?: string;
  hint?: string;
  error?: string;
};

/** Select bawaan browser bergaya DESIGN.md (dropdown native supaya ramah HP dan pembaca layar). */
export function Select({ id, label, opsi, placeholder, hint, error, ...rest }: Props) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        <select
          id={id}
          className={kelasIsian(error) + " appearance-none pr-12"}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${id}-pesan` : undefined}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {opsi.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-text-secondary" strokeWidth={1.75} aria-hidden />
      </div>
    </Field>
  );
}
