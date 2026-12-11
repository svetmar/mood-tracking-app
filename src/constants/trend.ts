import { TrendDecrease, TrendIncrease, TrendSame } from "../components/icons";

export const TREND_CONFIG = {
  increase: {
    label: "Increase from the previous 5 check-ins",
    Icon: TrendIncrease,
  },
  decrease: {
    label: "Decrease from the previous 5 check-ins",
    Icon: TrendDecrease,
  },
  same: {
    label: "Same as the previous 5 check-ins",
    Icon: TrendSame,
  },
};
