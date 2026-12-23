import type { ReactNode } from "react";
import styles from "./AuthCard.module.css";

export type AuthCardProps = {
  heading: string;
  description?: string;
  children: ReactNode;
};

export function AuthCard({ heading, description, children }: AuthCardProps) {
  return (
    <div className={styles.authCardContainer}>
      <header className={styles.authCardHeader}>
        <h1 className={styles.authCardHeading}>{heading}</h1>
        {description && (
          <p className={styles.authCardDescription}>{description}</p>
        )}
      </header>
      <div className={styles.authCardContent}>{children}</div>
    </div>
  );
}
