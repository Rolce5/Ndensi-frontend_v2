import { router, useCanGoBack } from "expo-router";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, Text, View } from "react-native";

import { cn } from "@/utils/cn";
import { IconBtn } from "../ui/IconBtn";

interface ScreenProps {
  title?: string | null;
  sub?: string;
  children?: ReactNode;
  footer?: ReactNode;
  right?: ReactNode;
  noBack?: boolean;
  onBack?: () => void;
  pad?: boolean;
}

export function Screen({
  title,
  sub,
  children,
  footer,
  right,
  noBack = false,
  onBack,
  pad = true,
}: ScreenProps) {
  const canGoBack = useCanGoBack();
  const { t } = useTranslation();

  return (
    <View className="flex-1 bg-paper anim-fade">
      {title != null && (
        <View className="flex-row items-center gap-2 bg-paper px-3 pb-2 pt-3">
          {canGoBack && !noBack ? (
            <IconBtn
              icon="ChevronLeft"
              label={t("common.back", { defaultValue: "Back" })}
              onPress={onBack ?? (() => router.back())}
            />
          ) : (
            <View className="w-1" />  
          )}
          <View className="flex-1 min-w-0 px-1">
            <Text className="font-head text-[19px] font-semibold leading-6">
              {title}
            </Text>
            {sub ? (
              <Text className="text-xs text-mute" numberOfLines={1}>
                {sub}
              </Text>
            ) : null}
          </View>
          {right}
        </View>
      )}
      <ScrollView
        className="flex-1"
        contentContainerClassName={cn("flex-grow", pad && "px-4 pb-6 pt-2")}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
      {footer ? (
        <View className="shrink-0 flex gap-2 border-t border-line bg-white px-4 pb-4 pt-3">
          {footer}
        </View>
      ) : null}
    </View>
  );
}


