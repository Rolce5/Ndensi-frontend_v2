import { toneCls } from "@/theme/tones";
import { Tone } from "@/types";
import { cn } from "@/utils/cn";
import React from "react";
import { Pressable, Text, View } from "react-native";


export type TabOption = {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
};

type Props = {
  value: string;
  onChange: (value: string) => void;
  options: TabOption[];
  tone?: Tone;
  disabled?: boolean;
};

export function Tabs({
  value,
  onChange,
  options,
  tone = "waste",
  disabled = false,
}: Props) {
  return (
    <View
      accessibilityRole="tablist"
      className="flex-row rounded-xl bg-line/60 p-1"
    >
      {options.map((option) => {
        const active = option.id === value;
        const isDisabled = disabled || option.disabled;

        return (
          <Pressable
            key={option.id}
            accessibilityRole="tab"
            accessibilityLabel={option.label}
            accessibilityState={{
              selected: active,
              disabled: isDisabled,
            }}
            disabled={isDisabled}
            onPress={() => onChange(option.id)}
            className={cn(
              "min-h-10 flex-1 flex-row items-center justify-center gap-1 rounded-lg px-3 py-2",
              active && "bg-white shadow-sm",
              isDisabled && "opacity-40",
            )}
          >
            <Text
              className={cn(
                "text-center text-sm font-semibold",
                active ? toneCls[tone].text : "text-mute",
              )}
            >
              {option.label}
            </Text>

            {option.count != null && (
              <Text
                className={cn(
                  "text-xs",
                  active ? toneCls[tone].text : "text-mute",
                )}
              >
                ({option.count})
              </Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

export default Tabs;