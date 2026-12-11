import type { MoodValue } from "../../../types/mood";

export function getRandomQuote(
  moodQuotes: Record<MoodValue, string[]>,
  moodLevel: MoodValue,
): string {
  const quotes = moodQuotes[moodLevel];

  return quotes[Math.floor(Math.random() * quotes.length)];
}
