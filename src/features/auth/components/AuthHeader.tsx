import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronLeft, Droplets } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { cn } from '@/utils/cn';

type AuthHeaderProps = {
  title?: string;
  subtitle?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  className?: string;
};

export function AuthHeader({
  title = 'Welcome to Ndensi',
  subtitle = 'Guardians of Life’s Flow',
  showBackButton = true,
  onBackPress,
  className,
}: AuthHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
      return;
    }

    if (router.canGoBack()) {
      router.back();
    }
  };

  return (
    <View className={cn('mb-8', className)}>
      {showBackButton && (
        <Pressable
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={12}
          className="mb-7 h-10 w-10 items-center justify-center rounded-full border border-line bg-white"
        >
          <ChevronLeft size={21} color="#12261c" />
        </Pressable>
      )}

      <View className="mb-5 flex-row items-center gap-3">
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-leaf">
          <Droplets size={25} color="#FFFFFF" strokeWidth={2.2} />
        </View>

        <View>
          <Text className="font-heading text-xl font-bold text-ink">
            Ndensi
          </Text>
          <Text className="text-xs text-mute">
            Guardians of Life’s Flow
          </Text>
        </View>
      </View>

      <Text className="font-heading text-3xl font-bold leading-10 text-ink">
        {title}
      </Text>

      {subtitle ? (
        <Text className="mt-2 text-base leading-6 text-mute">
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

export default AuthHeader;