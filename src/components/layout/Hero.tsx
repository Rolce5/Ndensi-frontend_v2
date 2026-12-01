import React, { type ReactNode } from 'react';

import {
  View,
} from 'react-native';

import type { Tone } from '@/types';
import { cn } from '@/utils/cn';

type Props = {
  tone: Tone;
  children: ReactNode;
  className?: string;
};

export function Hero({
  tone,
  children,
  className = '',
}: Props) {
  const background =
    tone === 'water'
      ? 'bg-aqua-deep'
      : tone === 'waste'
        ? 'bg-leaf-deep'
        : 'bg-ink';

  return (
    <View
      className={cn('relative overflow-hidden rounded-3xl p-5 ',background, className)}
    >
      <View
        pointerEvents="none"
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10"
      />
      <View
        pointerEvents="none"
        className="absolute -right-2 top-10 h-20 w-20 rounded-full bg-white/5"
      />

      <View className="relative">
        {children}
      </View>
    </View>
  );
}   