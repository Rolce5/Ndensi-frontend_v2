import React from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { OnboardingHeader } from "./OnboardingHeader";
import { OnboardingProgress } from "./OnboardingProgress";

interface Props {
  title: string;
  subtitle: string;
  step: number;
  children: React.ReactNode;
  onContinue?: () => void;
  continueLabel?: string;
  loading?: boolean;
  disabled?: boolean;
  showBack?: boolean;
}

const STEP_LABELS = [
  "Details",
  "Services",
  "Profiles",
  "Verify",
  "Documents",
  "Finish",
];

export function OnboardingScreen({
  title,
  subtitle,
  step,
  children,
  onContinue,
  continueLabel = "Continue",
  loading = false,
  disabled = false,
  showBack = true,
}: Props) {
  return (
    <SafeAreaView
      className="flex-1 bg-[#F7F8F5]"
      edges={["top", "right", "bottom", "left"]}
    >
      <View className="flex-1" style={{ flex: 1 }}>
        <OnboardingHeader
          title={title}
          subtitle={subtitle}
          showBack={showBack}
        />

        <View className="px-5 pb-5">
          <OnboardingProgress
            currentStep={step}
            totalSteps={6}
            labels={STEP_LABELS}
          />
        </View>

        <ScrollView
          className="flex-1"
          style={{ flex: 1 }}
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 20,
            paddingBottom: 28,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>

        {onContinue && (
          <View
            className="px-5 py-4 border-t border-[#E5E9E3] bg-[#F7F8F5]"
            style={{ flexShrink: 0 }}
          >
            <Pressable
              disabled={disabled || loading}
              onPress={onContinue}
              className={`h-14 rounded-2xl items-center justify-center ${
                disabled || loading ? "bg-[#A5B5A5]" : "bg-[#1B5E20]"
              }`}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-white font-bold text-base">
                  {continueLabel}
                </Text>
              )}
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
