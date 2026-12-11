import type { SleepHours } from "../../types";
import styles from "./Sleep.module.css";
import { Sleep as SleepIcon } from "../../components/icons";
import { DashboardCard } from "../../components";
import { SLEEP_CONFIG } from "../../constants";

type SleepProps = {
  sleepHours: SleepHours;
};

export function Sleep({ sleepHours }: SleepProps) {
  return (
    <DashboardCard variant="compact" className={styles.sleepCard}>
      <div className={styles.sleepContainer}>
        <div className={styles.sleepHeader}>
          <SleepIcon width={22} height={22} />
          <span>Sleep</span>
        </div>
        <div className={styles.sleepLabel}>
          {SLEEP_CONFIG[sleepHours].label}
        </div>
      </div>
    </DashboardCard>
  );
}
