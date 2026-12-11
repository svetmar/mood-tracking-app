import {
  MoodVerySad,
  MoodSad,
  MoodNeutral,
  MoodHappy,
  MoodVeryHappy,
} from "../components/icons";
import type { MoodValue } from "../types/mood";
import {
  verySadImage,
  sadImage,
  neutralImage,
  happyImage,
  veryHappyImage,
} from "../assets/moods";
import type { IconProps } from "../components/icons/types";

export type MoodConfigItem = {
  label: string;
  color: string;
  Icon: React.ComponentType<IconProps>;
  image: string;
};

export const MOOD_CONFIG: Record<MoodValue, MoodConfigItem> = {
  [-2]: {
    label: "Very Sad",
    color: "var(--color-mood-very-sad)",
    Icon: MoodVerySad,
    image: verySadImage,
  },
  [-1]: {
    label: "Sad",
    color: "var(--color-mood-sad)",
    Icon: MoodSad,
    image: sadImage,
  },
  0: {
    label: "Neutral",
    color: "var(--color-mood-neutral)",
    Icon: MoodNeutral,
    image: neutralImage,
  },
  1: {
    label: "Happy",
    color: "var(--color-mood-happy)",
    Icon: MoodHappy,
    image: happyImage,
  },
  2: {
    label: "Very Happy",
    color: "var(--color-mood-very-happy)",
    Icon: MoodVeryHappy,
    image: veryHappyImage,
  },
};
