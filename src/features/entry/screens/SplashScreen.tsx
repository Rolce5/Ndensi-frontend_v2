import { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';

// import { Logo } from '@/components/brand/Logo';

export default function SplashScreen() {
  useEffect(() => {
    const timeout = setTimeout(() => {
      router.replace('/welcome');
    }, 1800);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-leaf-deep">
      <View className="h-24 w-24 items-center justify-center rounded-3xl bg-white/10">
        {/* <Logo size={60} light /> */}
      </View>

      <Text className="mt-6 font-heading text-4xl font-semibold tracking-wider text-white">
        NDENSI
      </Text>

      <Text className="mt-2 text-sm text-white/70">
        Guardians of Life's Flow
      </Text>

      <ActivityIndicator
        size="small"
        color="#FFFFFF"
        className="mt-12 opacity-60"
      />
    </View>
  );
}