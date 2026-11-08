import React, { type ReactNode } from 'react';

import {
  View,
  Text,
} from 'react-native';

import { Avatar } from '@/components/ui/Avatar';
import type { Tone } from '@/types';

type Props = {
  name: string;
  sub?: string;
  tone?: Tone;
  right?: ReactNode;
};

export function Person({
  name,
  sub,
  tone = 'water',
  right,
}: Props) {
  return (
    <View className="flex-row items-center gap-3">
      <Avatar
        name={name}
        tone={tone}
      />

      <View className="min-w-0 flex-1">
        <Text
          numberOfLines={1}
          className="font-medium text-ink"
        >
          {name}
        </Text>

        {sub && (
          <Text
            numberOfLines={1}
            className="text-[13px] text-mute"
          >
            {sub}
          </Text>
        )}
      </View>

      {right}
    </View>
  );
}