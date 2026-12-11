import {
  MOOD_CONFIG,
  SLEEP_CONFIG,
  TREND_CONFIG,
  AVERAGE_CHECK_INS,
  TREND_CHECK_INS,
} from "../../constants";
import type { MoodValue, SleepHours, TrendEntry } from "../../types/mood";

export function calculateAverageMood(entries: TrendEntry[]) {
  if (entries.length < AVERAGE_CHECK_INS) {
    return null;
  }

  const sum =
    entries
      .slice(-AVERAGE_CHECK_INS)
      .reduce((acc, entry) => acc + entry.mood, 0) / AVERAGE_CHECK_INS;
  const averageMood = Math.round(sum) as MoodValue;

  return MOOD_CONFIG[averageMood];
}

export function calculateAverageSleep(entries: TrendEntry[]) {
  if (entries.length < AVERAGE_CHECK_INS) {
    return null;
  }

  const sleepValues: SleepHours[] = [1, 3.5, 5.5, 7.5, 9];
  const average =
    entries
      .slice(-AVERAGE_CHECK_INS)
      .reduce((acc, entry) => acc + entry.sleepHours, 0) / AVERAGE_CHECK_INS;

  const closest = sleepValues.reduce((prev, curr) =>
    Math.abs(average - curr) < Math.abs(average - prev) ? curr : prev,
  );

  return SLEEP_CONFIG[closest];
}

export function getTrend(entries: TrendEntry[], field: "mood" | "sleepHours") {
  if (entries.length < TREND_CHECK_INS) {
    return null;
  }

  const currentSum = entries
    .slice(-AVERAGE_CHECK_INS)
    .reduce((sum, entry) => sum + entry[field], 0);

  const previousSum = entries
    .slice(-AVERAGE_CHECK_INS, -TREND_CHECK_INS)
    .reduce((sum, entry) => sum + entry[field], 0);

  if (currentSum > previousSum) {
    return TREND_CONFIG.increase;
  } else if (currentSum < previousSum) {
    return TREND_CONFIG.decrease;
  } else {
    return TREND_CONFIG.same;
  }
}
