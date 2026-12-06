import { toneCls } from "@/theme/tones";
import { Tone } from "@/types";
import { cn } from "@/utils/cn";
import { View, Text } from "react-native";

export const Stat = ({
  label,
  value,
  sub,
  tone = "neutral",
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: Tone;
}) => (
  <View className="flex-1 min-w-0">
    <Text className="text-xs text-mute leading-4">{label}</Text>
    <Text
      className={cn(
        "font-head font-semibold text-lg leading-6 break-words",
        tone !== "neutral" && toneCls[tone].text,
      )}
    >
      {value}
    </Text>
    {sub && <Text className="text-xs text-mute truncate">{sub}</Text>}
  </View>
);
