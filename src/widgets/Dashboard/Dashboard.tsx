import styles from "./Dashboard.module.css";
import {
  ImFeeling,
  Sleep,
  Reflection,
  AverageCards,
  MoodAndSleepTrends,
} from "../";
import type { MoodEntry } from "../../types/mood";
import { MAX_CHART_BARS } from "../MoodAndSleepTrends/constants";

export type DashboardProps = {
  entries: MoodEntry[];
  quote: string;
  isMoodLogged: boolean;
};

export function Dashboard({ entries, quote, isMoodLogged }: DashboardProps) {
  const latestEntry = entries.at(-1);
  const trendEntries = entries
    .slice(-MAX_CHART_BARS)
    .map((entry) => ({ createdAt: entry.createdAt, entry }));

  return (
    <div className={styles.dashboardContainer}>
      {isMoodLogged && latestEntry && (
        <div className={styles.topGrid}>
          <ImFeeling moodLevel={latestEntry.mood} quote={quote} />
          <div className={styles.rightColumn}>
            <Sleep sleepHours={latestEntry.sleepHours} />
            <Reflection
              feelings={latestEntry.feelings}
              journalEntry={latestEntry.journalEntry}
            />
          </div>
        </div>
      )}
      <div className={styles.bottomGrid}>
        <AverageCards entries={entries} />
        <MoodAndSleepTrends slots={trendEntries} />
      </div>
    </div>
  );
}
