import type { MoodEntry, MoodValue } from "./";

export type AppData = {
  moodEntries: MoodEntry[];
  moodQuotes: Record<MoodValue, string[]>;
};
