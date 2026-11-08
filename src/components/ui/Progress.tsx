import { toneCls } from "@/theme/tones";
import { Tone } from "@/types";
import { cn } from "@/utils/cn";
import { View } from "react-native";

export const Progress = ({ v, tone = "water" }: { v: number; tone?: Tone }) => (
  <View
    className="h-2 rounded-full bg-line overflow-hidden"
    role="progressbar"
    aria-valuenow={v}
  >
    <div
      className={cn("h-full rounded-full", toneCls[tone].bg)}
      style={{ width: v + "%" }}
    />
  </View>
);
