import type { MoodValue } from "../../types";
import { DashboardCard } from "../../components";
import styles from "./ImFeeling.module.css";
import { MOOD_CONFIG } from "../../constants";
import { Quote as QuoteIcon } from "../../components/icons";

export type ImFeelingProps = {
  moodLevel: MoodValue;
  quote: string;
};

export function ImFeeling({ moodLevel, quote }: ImFeelingProps) {
  const { label, image } = MOOD_CONFIG[moodLevel];

  return (
    <DashboardCard variant="feeling">
      <div className={styles.imFeelingContainer}>
        <div className={styles.mood}>
          <span className={styles.heading}>I'm feeling</span>
          <span className={styles.moodLabel}>{label}</span>
        </div>
        <img className={styles.image} src={image} alt={label} />
        <div className={styles.quote}>
          <QuoteIcon />
          <span className={styles.quoteText}>“{quote}”</span>
        </div>
      </div>
    </DashboardCard>
  );
}
