import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import {
  Droplets,
  Recycle,
  Truck,
} from 'lucide-react-native';

import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

const slides = [
  {
    icon: Droplets,
    tone: 'water',
    title: 'onboarding.water.title',
    description: 'onboarding.water.description',
  },
  {
    icon: Recycle,
    tone: 'waste',
    title: 'onboarding.waste.title',
    description: 'onboarding.waste.description',
  },
  {
    icon: Truck,
    tone: 'gold',
    title: 'onboarding.transport.title',
    description: 'onboarding.transport.description',
  },
] as const;

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);

  const slide = slides[index];
  const SlideIcon = slide.icon;

  const next = () => {
    if (index < slides.length - 1) {
      setIndex((current) => current + 1);
    } else {
      router.replace('/(auth)/login');
    }
  };

  const skip = () => {
    router.replace('/(auth)/login');
  };

  const background =
    slide.tone === 'water'
      ? 'bg-aqua-soft'
      : slide.tone === 'waste'
        ? 'bg-leaf-soft'
        : 'bg-gold-soft';

  const foreground =
    slide.tone === 'water'
      ? '#0E6BA8'
      : slide.tone === 'waste'
        ? '#1F7A4D'
        : '#A96A05';

  const buttonTone =
    slide.tone === 'water'
      ? 'water'
      : slide.tone === 'waste'
        ? 'waste'
        : 'gold';

  return (
    <View className="flex-1 bg-paper px-5 pb-6 pt-6">
      {/* Skip */}
      <View className="flex-row justify-end">
        <Pressable
          onPress={skip}
          accessibilityRole="button"
          className="min-h-11 justify-center px-2"
        >
          <Text className="font-semibold text-aqua">
            {t('common.skip')}
          </Text>
        </Pressable>
      </View>

      {/* Slide content */}
      <View
        key={index}
        className="flex-1 items-center justify-center"
      >
        <View
          className={`h-44 w-44 items-center justify-center rounded-[48px] ${background}`}
        >
          <SlideIcon size={72} color={foreground} />
        </View>

        <Text className="mt-10 text-center font-heading text-[26px] font-semibold leading-8 text-ink">
          {t(slide.title)}
        </Text>

        <Text className="mt-3 max-w-[300px] text-center leading-6 text-mute">
          {t(slide.description)}
        </Text>
      </View>

      {/* Pagination */}
      <View className="mb-6 flex-row justify-center gap-2">
        {slides.map((item, itemIndex) => (
          <View
            key={item.title}
            className={`h-2 rounded-full ${
              itemIndex === index
                ? 'w-6 bg-ink'
                : 'w-2 bg-line'
            }`}
          />
        ))}
      </View>

      {/* Actions */}
      <Button tone={buttonTone} onPress={next}>
        {index < slides.length - 1
          ? t('common.next')
          : t('common.continue')}
      </Button>

      {index > 0 && (
        <Pressable
          onPress={() => setIndex((current) => current - 1)}
          className="mt-2 min-h-11 items-center justify-center"
        >
          <Text className="text-sm text-mute">
            {t('common.back')}
          </Text>
        </Pressable>
      )}
    </View>
  );
}