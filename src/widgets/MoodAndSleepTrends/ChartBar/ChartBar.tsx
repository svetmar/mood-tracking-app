import type { ChartSlot } from "../types";
import styles from "./ChartBar.module.css";
import { MOOD_CONFIG } from "../../../constants/mood";
import { SLEEP_CONFIG } from "../../../constants/sleep";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
});

export type ChartBarProps = { slot: ChartSlot };

export function ChartBar({ slot }: ChartBarProps) {
  const { createdAt, entry } = slot;
  const moodConfig = entry ? MOOD_CONFIG[entry.mood] : null;
  const sleepConfig = entry ? SLEEP_CONFIG[entry.sleepHours] : null;

  const dateParts = dateFormatter.formatToParts(new Date(createdAt));
  const month = dateParts.find((part) => part.type === "month")?.value;
  const day = dateParts.find((part) => part.type === "day")?.value;

  return (
    <div className={styles.chartBarContainer}>
      <div className={styles.barTrack}>
        {moodConfig && sleepConfig && (
          <div
            className={styles.chartBar}
            style={{
              height: `${sleepConfig.level * 20}%`,
              backgroundColor: moodConfig.color,
            }}
          >
            <moodConfig.Icon />
          </div>
        )}
      </div>
      <time dateTime={createdAt} className={styles.date}>
        <span className={styles.dateMonth}>{month}</span>
        <span className={styles.dateDay}>{day}</span>
      </time>
    </div>
  );
}
