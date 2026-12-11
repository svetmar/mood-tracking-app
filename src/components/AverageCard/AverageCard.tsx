import type { ReactNode } from "react";
import styles from "./AverageCard.module.css";

export type AverageCardProps = {
  title: string;
  value: ReactNode;
  description: ReactNode;
  backgroundColor: string;
  textColor?: string;
};

export function AverageCard({
  title,
  value,
  description,
  backgroundColor,
  textColor,
}: AverageCardProps) {
  return (
    <div className={styles.averageCardContainer}>
      <h4 className={styles.mainTitle}>
        <span className={styles.averageCardTitle}>{title}</span>
        <span className={styles.averageCardSubtitle}>(Last 5 check-ins)</span>
      </h4>
      <div
        className={styles.averageCard}
        style={
          {
            backgroundColor,
            "--card-text-color": textColor || "var(--color-text)",
          } as React.CSSProperties
        }
      >
        <div className={styles.value}>{value}</div>
        <div className={styles.description}>{description}</div>
      </div>
    </div>
  );
}
