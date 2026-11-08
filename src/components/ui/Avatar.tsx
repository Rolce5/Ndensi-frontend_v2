import { Text, View } from 'react-native';

import { toneCls } from '@/theme/tones';
import type { Tone } from '@/types';
import { cn } from '@/utils/cn';

type Props = {
  name: string;
  tone?: Tone;
  size?: number;
};

export function Avatar({ name, tone = 'water', size = 40 }: Props) {
  const initials = name
    .trim()
    .split(/\s+/)
    .map(part => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={name}
      className={cn(
        'shrink-0 items-center justify-center rounded-full',
        toneCls[tone].soft,
      )}
      style={{ width: size, height: size }}
    >
      <Text className={cn('font-head text-sm font-semibold', toneCls[tone].text)}>
        {initials || '?'}
      </Text>
    </View>
  );
}