
import { Pressable, ScrollView, Text } from "react-native";

import { cn } from "@/utils/cn";
import { Tone } from "@/types";
import { toneCls } from "@/theme/tones";

type ChipOption = {
  id: string;
  label: string;
};

type Props = {
  value: string;
  onChange: (value: string) => void;
  options: ChipOption[];
  tone?: Tone;
  disabled?: boolean;
};

export function Chips({
  value,
  onChange,
  options,
  tone = "waste",
  disabled = false,
}: Props) {
  const tc = toneCls[tone];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 4,
      }}
      className="-mx-4"
    >
      {options.map((option) => {
        const selected = option.id === value;

        return (
          <Pressable
            key={option.id}
            onPress={() => onChange(option.id)}
            disabled={disabled}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{
              checked: selected,
              disabled,
            }}
            className={cn(
              "min-h-10 shrink-0 flex-row items-center justify-center rounded-full border px-4",
              selected
                ? cn(tc.bg, "border-transparent")
                : "border-line bg-white",
              disabled && "opacity-50"
            )}
          >
            <Text
              className={cn(
                "text-sm font-medium",
                selected ? "text-white" : "text-ink"
              )}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export default Chips;
