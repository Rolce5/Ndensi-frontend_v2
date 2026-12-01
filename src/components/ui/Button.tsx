
import React from "react";
import { Pressable, Text, View } from "react-native";

import { cn } from "@/utils/cn";
import { Icon } from "./Icon";
import { FlowLoader } from "./FlowLoader";

type Tone = "water" | "waste" | "gold" | "neutral";

type Variant = "primary" | "secondary" | "danger" | "soft";

type Props = {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: Variant;
  tone?: Tone;
  icon?: string;
  disabled?: boolean;
  loading?: boolean;
  full?: boolean;
  small?: boolean;
};

const backgroundStyles: Record<Tone, Record<Variant, string>> = {
  water: {
    primary: "bg-aqua",
    secondary: "bg-white",
    danger: "bg-bad",
    soft: "bg-aqua-soft",
  },
  waste: {
    primary: "bg-leaf",
    secondary: "bg-white",
    danger: "bg-bad",
    soft: "bg-leaf-soft",
  },
  gold: {
    primary: "bg-gold",
    secondary: "bg-white",
    danger: "bg-bad",
    soft: "bg-gold-soft",
  },
  neutral: {
    primary: "bg-ink",
    secondary: "bg-white",
    danger: "bg-bad",
    soft: "bg-paper",
  },
};

const textStyles: Record<Tone, Record<Variant, string>> = {
  water: {
    primary: "text-white",
    secondary: "text-ink",
    danger: "text-white",
    soft: "text-aqua-deep",
  },
  waste: {
    primary: "text-white",
    secondary: "text-ink",
    danger: "text-white",
    soft: "text-leaf-deep",
  },
  gold: {
    primary: "text-white",
    secondary: "text-ink",
    danger: "text-white",
    soft: "text-warn",
  },
  neutral: {
    primary: "text-white",
    secondary: "text-ink",
    danger: "text-white",
    soft: "text-ink",
  },
};

const iconColors: Record<Tone, Record<Variant, string>> = {
  water: {
    primary: "#FFFFFF",
    secondary: "#12261C",
    danger: "#FFFFFF",
    soft: "#084468",
  },
  waste: {
    primary: "#FFFFFF",
    secondary: "#12261C",
    danger: "#FFFFFF",
    soft: "#0F3D2A",
  },
  gold: {
    primary: "#FFFFFF",
    secondary: "#12261C",
    danger: "#FFFFFF",
    soft: "#A96A05",
  },
  neutral: {
    primary: "#FFFFFF",
    secondary: "#12261C",
    danger: "#FFFFFF",
    soft: "#12261C",
  },
};

export function Button({
  children,
  onPress,
  variant = "primary",
  tone = "waste",
  icon,
  disabled = false,
  loading = false,
  full = true,
  small = false,
}: Props) {
  const backgroundClass = backgroundStyles[tone][variant];
  const textClass = textStyles[tone][variant];
  const iconColor = iconColors[tone][variant];

  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
      className={cn(
        "flex-row items-center justify-center gap-2 rounded-xl",
        "active:opacity-80",
        small ? "min-h-10 px-3" : "min-h-12 px-5",
        backgroundClass,
        variant === "secondary" && "border border-line",
        full ? "w-full" : "self-start",
        isDisabled && "opacity-50"
      )}
    >
      {loading ? (
        <FlowLoader />
      ) : (
        <View className="flex-row items-center justify-center gap-2">
          {icon ? (
            <Icon
              name={icon}
              size={small ? 16 : 18}
              color={iconColor}
            />
          ) : null}

          <Text
            className={cn(
              "font-body font-semibold",
              small ? "text-sm" : "text-[15px]",
              textClass
            )}
          >
            {children}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
