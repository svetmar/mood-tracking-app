import type { InputHTMLAttributes } from "react";
import styles from "./Input.module.css";
import clsx from "clsx";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

export function Input({ hasError = false, className, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={clsx(styles.input, className, hasError && styles.error)}
    />
  );
}
