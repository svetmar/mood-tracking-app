import styles from "./DashboardCard.module.css";
import clsx from "clsx";

export type DashboardCardProps = {
  children: React.ReactNode;
  variant?: "average" | "trends" | "feeling" | "compact";
  className?: string;
};

export function DashboardCard({
  children,
  variant = "compact",
  className,
}: DashboardCardProps) {
  return (
    <div className={clsx(styles.dashboardCard, className, styles[variant])}>
      {children}
    </div>
  );
}
