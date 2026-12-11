import styles from "./AverageCards.module.css";
import { AverageCard } from "../../components";
import type { TrendEntry } from "../../types/mood";
import { calculateAverageMood, calculateAverageSleep, getTrend } from "./utils";
import { AVERAGE_CHECK_INS, TREND_CHECK_INS } from "../../constants";
import { Sleep as SleepIcon } from "../../components/icons";

export type AverageCardsProps = {
  entries: TrendEntry[];
};

export function AverageCards({ entries }: AverageCardsProps) {
  const hasEnoughDataForAverage = entries.length >= AVERAGE_CHECK_INS;
  const hasEnoughDataForTrend = entries.length >= TREND_CHECK_INS;

  const averageMood = hasEnoughDataForAverage
    ? calculateAverageMood(entries)
    : null;
  const averageSleep = hasEnoughDataForAverage
    ? calculateAverageSleep(entries)
    : null;
  const moodTrend = hasEnoughDataForTrend ? getTrend(entries, "mood") : null;
  const sleepTrend = hasEnoughDataForTrend
    ? getTrend(entries, "sleepHours")
    : null;

  return (
    <div className={styles.averageCardsContainer}>
      <AverageCard
        title="Average Mood "
        value={
          averageMood ? (
            <>
              <averageMood.Icon width={24} height={24} />
              <span>{averageMood.label}</span>
            </>
          ) : (
            <span>Keep tracking!</span>
          )
        }
        description={
          moodTrend ? (
            <>
              <moodTrend.Icon width={10} height={10} />
              <span>{moodTrend.label}</span>
            </>
          ) : (
            <span>Log 5 check-ins to see your average mood.</span>
          )
        }
        backgroundColor={
          averageMood
            ? "var(--color-mood-neutral)"
            : "var(--color-border-light)"
        }
      />
      <AverageCard
        textColor="var(--color-bg)"
        title="Average Sleep "
        value={
          averageSleep ? (
            <>
              <SleepIcon width={24} height={24} />
              <span>{averageSleep.label}</span>
            </>
          ) : (
            <span>Not enough data yet!</span>
          )
        }
        description={
          sleepTrend ? (
            <>
              <sleepTrend.Icon width={16} height={21} />
              <span>{sleepTrend.label}</span>
            </>
          ) : (
            <span>Track 5 nights to view average sleep.</span>
          )
        }
        backgroundColor={
          averageSleep ? "var(--color-accent)" : "var(--color-border-light)"
        }
      />
    </div>
  );
}
