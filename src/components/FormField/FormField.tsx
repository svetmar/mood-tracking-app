import styles from "./FormField.module.css";
import type { InputHTMLAttributes } from "react";
import { Input } from "../";
import { Info as InfoIcon } from "../icons";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
  errorMessage?: string;
};

export function FormField({
  label,
  errorMessage,
  id,
  ...inputProps
}: FormFieldProps) {
  return (
    <div className={styles.formFieldContainer}>
      <label htmlFor={id} className={styles.formFieldLabel}>
        <span>{label}</span>
        <Input {...inputProps} id={id} aria-invalid={Boolean(errorMessage)} aria-describedby={errorMessage ? `${id}-error`: undefined} />
      </label>
      {errorMessage && (
        <div className={styles.errorMessageContainer}>
          <InfoIcon aria-hidden="true" />
          {errorMessage}
        </div>
      )}
    </div>
  );
}
