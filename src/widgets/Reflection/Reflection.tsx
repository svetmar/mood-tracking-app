import { DashboardCard } from "../../components";
import styles from "./Reflection.module.css";
import { Stars as StarsIcon } from "../../components/icons";

export type ReflectionProps = {
  feelings: string[];
  journalEntry: string;
};

export function Reflection({ feelings, journalEntry }: ReflectionProps) {
  return (
    <DashboardCard variant="compact" className={styles.reflectionCard}>
      <div className={styles.reflectionContainer}>
        <div className={styles.reflectionHeader}>
          <StarsIcon />
          <span>Reflection of the day</span>
        </div>
        <div className={styles.journalEntry}>{journalEntry}</div>
        <div className={styles.feelings}>
          {feelings.map((feeling) => (
            <span key={feeling}>#{feeling}</span>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}
