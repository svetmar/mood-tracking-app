export type MoodValue = -2 | -1 | 0 | 1 | 2;
export type SleepHours = 1 | 3.5 | 5.5 | 7.5 | 9;

export type MoodEntry = {
  createdAt: string;
  mood: MoodValue;
  feelings: string[];
  journalEntry: string;
  sleepHours: SleepHours;
};

export type TrendEntry = Pick<MoodEntry, "createdAt" | "mood" | "sleepHours">;
