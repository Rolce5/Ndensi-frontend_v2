import React from 'react';
import { View, Text } from 'react-native';
import { Check } from 'lucide-react-native';

interface Props {
  currentStep: number;
  totalSteps: number;
  labels?: string[];
}

export function OnboardingProgress({
  currentStep,
  totalSteps,
  labels = [],
}: Props) {
  const progress = Math.min(
    100,
    Math.max(0, (currentStep / totalSteps) * 100),
  );

  return (
    <View className="w-full">
      <View className="flex-row items-center justify-between mb-3">
        <Text className="text-sm font-semibold text-[#263238]">
          Organization setup
        </Text>

        <Text className="text-xs font-medium text-[#718078]">
          {currentStep} of {totalSteps}
        </Text>
      </View>

      <View className="h-1.5 w-full bg-[#E5EAE3] rounded-full overflow-hidden">
        <View
          className="h-full bg-[#1B5E20] rounded-full"
          style={{ width: `${progress}%` }}
        />
      </View>

      {labels.length > 0 && (
        <View className="flex-row justify-between mt-4">
          {labels.map((label, index) => {
            const step = index + 1;
            const completed = step < currentStep;
            const active = step === currentStep;

            return (
              <View
                key={`${label}-${step}`}
                className="flex-1 items-center"
              >
                <View
                  className={`h-7 w-7 rounded-full items-center justify-center ${
                    completed || active
                      ? 'bg-[#1B5E20]'
                      : 'bg-[#E5EAE3]'
                  }`}
                >
                  {completed ? (
                    <Check size={14} color="#FFFFFF" />
                  ) : (
                    <Text
                      className={`text-xs font-bold ${
                        active ? 'text-white' : 'text-[#849188]'
                      }`}
                    >
                      {step}
                    </Text>
                  )}
                </View>

                <Text
                  numberOfLines={1}
                  className={`text-[9px] mt-2 ${
                    active
                      ? 'font-bold text-[#1B5E20]'
                      : 'text-[#849188]'
                  }`}
                >
                  {label}
                </Text>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}