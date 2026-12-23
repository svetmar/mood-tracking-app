import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";
import clsx from "clsx";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  children,
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={clsx(styles.button, className)} {...props}>
      {children}
    </button>
  );
}
