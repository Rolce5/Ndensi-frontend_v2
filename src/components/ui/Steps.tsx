import { toneCls } from "@/theme/tones";
import { Tone } from "@/types";
import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

export const Steps = ({
  n,
  of,
  tone = "water",
}: {
  n: number;
  of: number;
  tone?: Tone;
}) => {
  const { t } = useTranslation();
  return (
    <View className="mb-4">
      <View className="flex-row gap-1.5">
        {Array.from({ length: of }).map((_, i) => (
          <Text
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full",
              i < n ? toneCls[tone].bg : "bg-line",
            )}
          />
        ))}
      </View>
      <Text className="text-xs text-mute mt-1.5">
        {t("Step")} {n} / {of}
      </Text>
    </View>
  );
};
