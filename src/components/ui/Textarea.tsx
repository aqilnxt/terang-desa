import type { ComponentProps } from "react";
import { Field, kelasIsian } from "./Field";

type Props = Omit<ComponentProps<"textarea">, "id"> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
};

export function Textarea({ id, label, hint, error, rows = 4, ...rest }: Props) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <textarea
        id={id}
        rows={rows}
        className={kelasIsian(error) + " resize-y"}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-pesan` : undefined}
        {...rest}
      />
    </Field>
  );
}
