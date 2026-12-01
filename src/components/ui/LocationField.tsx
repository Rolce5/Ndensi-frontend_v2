
import React from "react";
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

import { Icon } from "@/components/ui/Icon";
import { Tone } from "@/types";
import { toneCls } from "@/theme/tones";
import { cn } from "@/utils/cn";

import type { LocationSelection } from "@/features/location/types/location.types";
import { openLocationPicker } from "@/features/location/utils/locationPickerBridge";

type Props = {
  label: string;
  value: LocationSelection | null;
  onChange: (location: LocationSelection) => void;
  error?: string;
  tone?: Tone;
};

export function LocationField({
  label,
  value,
  onChange,
  error,
  tone = "water",
}: Props) {
  const { t } = useTranslation();
  const router = useRouter();

  const tc = toneCls[tone];

  const handleOpenPicker = () => {
    openLocationPicker(value, onChange);

    router.push("/(app)/location-picker");
  };

  return (
    <View className="mb-4">
      <Text className="mb-2 text-sm font-medium text-ink">
        {label}
        <Text className="text-bad"> *</Text>
      </Text>

      <Pressable
        onPress={handleOpenPicker}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint={t("Opens the location picker")}
        className={cn(
          "min-h-14 w-full flex-row items-center gap-3 rounded-xl border bg-white px-3",
          error ? "border-bad" : "border-line"
        )}
      >
        <View
          className={cn(
            "h-9 w-9 items-center justify-center rounded-lg",
            tc.soft
          )}
        >
          <Icon
            name="MapPin"
            size={19}
            color={tone === "water" ? "#0e6ba8" : "#1f7a4d"}
          />
        </View>

        <View className="flex-1">
          {value ? (
            <>
              <Text
                numberOfLines={1}
                className="text-[15px] font-medium text-ink"
              >
                {value.label ||
                  `${value.latitude.toFixed(5)}, ${value.longitude.toFixed(5)}`}
              </Text>

              {value.locality ? (
                <Text
                  numberOfLines={1}
                  className="mt-0.5 text-[13px] text-mute"
                >
                  {value.locality}
                </Text>
              ) : null}
            </>
          ) : (
            <Text className="text-[15px] text-mute">
              {t("Choose on map")}
            </Text>
          )}
        </View>

        <Text className={cn("text-sm font-semibold", tc.text)}>
          {value ? t("Change") : t("Select")}
        </Text>

        <Icon name="ChevronRight" size={18} color="#94A3B8" />
      </Pressable>

      {error ? (
        <Text className="mt-1.5 text-[13px] text-bad">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

export default LocationField;
