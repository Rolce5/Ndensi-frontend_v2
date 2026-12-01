
import React, { useMemo, useRef } from "react";
import { Pressable, Text, View } from "react-native";

import AppBottomSheet, {
  type BottomSheetRef,
} from "@/components/sheet/AppBottomSheet";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";
import { toneCls } from "@/theme/tones";
import type { Tone } from "@/types";

export type SelectOption = {
  id: string;
  label: string;
};

type BottomSheetSelectProps = {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  error?: string;
  tone?: Tone;
  placeholder?: string;
};

export default function BottomSheetSelect({
  label,
  value,
  options,
  onChange,
  error,
  tone = "waste",
  placeholder = "Select",
}: BottomSheetSelectProps) {
  const sheetRef = useRef<BottomSheetRef>(null);

  const currentOption = useMemo(
    () => options.find((option) => option.id === value),
    [options, value]
  );

  const selectedTone = toneCls[tone];

  const openSheet = () => {
    sheetRef.current?.present();
  };

  const closeSheet = () => {
    sheetRef.current?.dismiss();
  };

  const handleSelect = (option: SelectOption) => {
    onChange(option.id);
    closeSheet();
  };

  return (
    <View className="mb-4">
      <Text className="mb-1.5 text-sm font-medium text-ink">
        {label}
      </Text>

      <Pressable
        onPress={openSheet}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint="Opens a list of options"
        className={cn(
          "min-h-12 w-full flex-row items-center justify-between rounded-xl border bg-white px-3",
          error ? "border-bad" : "border-line"
        )}
      >
        <Text
          className={cn(
            "flex-1 text-[15px]",
            currentOption ? "text-ink" : "text-mute"
          )}
        >
          {currentOption?.label ?? placeholder}
        </Text>

        <Icon
          name="ChevronDown"
          size={18}
          color="#64748B"
        />
      </Pressable>

      {error ? (
        <Text className="mt-1 text-[13px] text-bad">
          {error}
        </Text>
      ) : null}

      <AppBottomSheet
        ref={sheetRef}
        title={label}
        snapPoints={["45%", "75%"]}
      >
        <View>
          {options.map((option, index) => {
            const selected = option.id === value;

            return (
              <Pressable
                key={option.id}
                onPress={() => handleSelect(option)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                className={cn(
                  "min-h-12 w-full flex-row items-center justify-between border-b border-line my-1",
                  index === options.length - 1 && "border-b-0"
                )}
              >
                <Text
                  className={cn(
                    "flex-1 text-[15px]",
                    selected ? "font-semibold text-ink" : "text-ink"
                  )}
                >
                  {option.label}
                </Text>

                {selected ? (
                  <Icon
                    name="Check"
                    size={18}
                    color={tone === "water" ? "#0E6BA8" : "#1F7A4D"}
                  />
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </AppBottomSheet>
    </View>
  );
}
