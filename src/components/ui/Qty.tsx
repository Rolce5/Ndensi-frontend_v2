import { toneCls } from "@/theme/tones";
import { Tone } from "@/types";
import { cn } from "@/utils/cn";
import { Minus, Plus } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { Pressable, View, Text, TextInput } from "react-native";

type QtyProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  tone?: Tone;
  decimal?: boolean;
};

export function Qty({
  value,
  onChange,
  min = 1,
  max = 99999,
  step = 1,
  unit,
  tone = "water",
  decimal = false,
}: QtyProps) {
  const { t } = useTranslation();
  const tc = toneCls[tone];

  const clamp = (n: number) => Math.min(max, Math.max(min, n));

  const decrease = () => onChange(clamp(value - step));
  const increase = () => onChange(clamp(value + step));

  return (
    <View className="flex-row items-center gap-3">
      {/* Decrease */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("Decrease")}
        onPress={decrease}
        disabled={value <= min}
        className="h-12 w-12 items-center justify-center rounded-xl border border-line bg-white active:opacity-70 disabled:opacity-40"
      >
        <Minus size={20} color="#263238" />
      </Pressable>

      {/* Quantity input */}
      <View className="flex-1 items-center">
        <TextInput
          accessibilityLabel={t("Quantity")}
          value={String(value)}
          onChangeText={(text) => {
            const cleaned = decimal
              ? text.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1")
              : text.replace(/\D/g, "");

            if (cleaned === "") {
              onChange(0);
              return;
            }

            onChange(Number(cleaned));
          }}
          onBlur={() => onChange(clamp(value))}
          keyboardType={decimal ? "decimal-pad" : "number-pad"}
          selectTextOnFocus
          className="w-full text-center font-head text-3xl font-semibold text-ink"
        />

        {unit && (
          <Text className={cn("text-sm font-medium", tc.text)}>
            {unit}
          </Text>
        )}
      </View>

      {/* Increase */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("Increase")}
        onPress={increase}
        disabled={value >= max}
        className={cn(
          "h-12 w-12 items-center justify-center rounded-xl active:opacity-70 disabled:opacity-40",
          tc.bg,
        )}
      >
        <Plus size={20} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}