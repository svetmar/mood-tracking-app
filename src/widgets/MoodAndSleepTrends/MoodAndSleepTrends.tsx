import type { ChartSlot } from "../../widgets/MoodAndSleepTrends/types";
import styles from "./MoodAndSleepTrends.module.css";
import { DashboardCard } from "../../components";
import { SLEEP_CONFIG } from "../../constants";
import { Sleep } from "../../components/icons";
import { ChartBar } from "./ChartBar/ChartBar";
import { MAX_CHART_BARS } from "./constants";

const sleepLevels = Object.values(SLEEP_CONFIG).sort(
  (a, b) => b.level - a.level,
);

type MoodAndSleepTrendsProps = {
  slots: ChartSlot[];
};

function createChartSlots(slots: ChartSlot[]): ChartSlot[] {
  const chartSlots: ChartSlot[] = slots.slice(-MAX_CHART_BARS);

  if (chartSlots.length === MAX_CHART_BARS) {
    return chartSlots;
  }

  if (chartSlots.length === 0) {
    const today = new Date();

    return Array.from({ length: MAX_CHART_BARS }, (_, index) => {
      const date = new Date(today);

      date.setDate(today.getDate() - (10 - index));

      return {
        createdAt: [
          date.getFullYear(),
          String(date.getMonth() + 1).padStart(2, "0"),
          String(date.getDate()).padStart(2, "0"),
        ].join("-"),
      };
    });
  }

  const missingSlotsQuantity = MAX_CHART_BARS - chartSlots.length;
  const firstDate = new Date(chartSlots[0].createdAt);

  const missingSlots: ChartSlot[] = Array.from(
    { length: missingSlotsQuantity },
    (_, index) => {
      const date = new Date(firstDate);

      date.setDate(firstDate.getDate() - (missingSlotsQuantity - index));

      return {
        createdAt: [
          date.getFullYear(),
          String(date.getMonth() + 1).padStart(2, "0"),
          String(date.getDate()).padStart(2, "0"),
        ].join("-"),
      };
    },
  );

  return [...missingSlots, ...chartSlots];
}

export function MoodAndSleepTrends({ slots }: MoodAndSleepTrendsProps) {
  const chartSlots: ChartSlot[] = createChartSlots(slots);

  return (
    <DashboardCard variant="trends">
      <h3 className={styles.trendsHeading}>Mood and sleep trends</h3>
      <div className={styles.trendsContainer}>
        <div className={styles.yAxis}>
          {sleepLevels.map(({ label }) => (
            <div key={label} className={styles.yAxisItem}>
              <Sleep width={10} height={10} />
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className={styles.chartViewport}>
          <div className={styles.gridLines} aria-hidden="true">
            <hr className={styles.line} />
            <hr className={styles.line} />
            <hr className={styles.line} />
            <hr className={styles.line} />
            <hr className={styles.line} />
          </div>
          <div className={styles.chartBars}>
            {chartSlots.map((slot) => (
              <ChartBar key={slot.createdAt} slot={slot} />
            ))}
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}
