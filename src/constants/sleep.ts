import type { SleepHours } from "../types/mood";

type SleepLabel =
  "0-2 hours" | "3-4 hours" | "5-6 hours" | "7-8 hours" | "9+ hours";
type SleepLevel = 1 | 2 | 3 | 4 | 5;

export type SleepConfigItem = {
  label: SleepLabel;
  level: SleepLevel;
};

export const SLEEP_CONFIG: Record<SleepHours, SleepConfigItem> = {
  1: { label: "0-2 hours", level: 1 },
  3.5: { label: "3-4 hours", level: 2 },
  5.5: { label: "5-6 hours", level: 3 },
  7.5: { label: "7-8 hours", level: 4 },
  9: { label: "9+ hours", level: 5 },
};
