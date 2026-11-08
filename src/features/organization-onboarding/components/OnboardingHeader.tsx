import React from 'react';
import {
  View,
  Text,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Building2,
} from 'lucide-react-native';

interface Props {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export function OnboardingHeader({
  title,
  subtitle,
  showBack = true,
  onBack,
  rightAction,
}: Props) {
  const router = useRouter();

  function handleBack() {
    if (onBack) {
      onBack();
      return;
    }

    router.back();
  }

  return (
    <View className="px-5 pt-3 pb-5">
      <View className="flex-row items-center justify-between mb-7">
        {showBack ? (
          <Pressable
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="h-11 w-11 rounded-full bg-white border border-[#E1E8E0] items-center justify-center"
          >
            <ArrowLeft size={20} color="#263238" />
          </Pressable>
        ) : (
          <View className="h-11 w-11 rounded-full bg-[#E8F5E9] items-center justify-center">
            <Building2 size={21} color="#1B5E20" />
          </View>
        )}

        <View className="flex-1 items-center">
          <Text className="text-sm font-bold text-[#263238]">
            Ndensi
          </Text>
          <Text className="text-[10px] text-[#849188]">
            Organization onboarding
          </Text>
        </View>

        <View className="w-11 items-end">
          {rightAction}
        </View>
      </View>

      <Text className="text-2xl font-bold text-[#263238]">
        {title}
      </Text>

      {!!subtitle && (
        <Text className="text-sm leading-6 text-[#718078] mt-2">
          {subtitle}
        </Text>
      )}
    </View>
  );
}