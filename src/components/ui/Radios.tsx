import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/ui/Icon';
import { Tone } from '@/types';
import { toneCls } from '@/theme/tones';

type RadioOption<T extends string> = {
  id: T;
  label: string;
  sub?: string;
  icon?: string;
  right?: string;
};

type Props<T extends string> = {
  value: T;
  onChange: (value: T) => void;
  options: RadioOption<T>[];
  tone?: Tone;
  disabled?: boolean;
};

export function Radios<T extends string>({
  value,
  onChange,
  options,
  tone = 'waste',
  disabled = false,
}: Props<T>) {
  const tc = toneCls[tone];

  return (
    <View>
      {options.map((option) => {
        const selected = option.id === value;

        return (
          <Pressable
            key={option.id}
            onPress={() => onChange(option.id)}
            disabled={disabled}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityHint={option.sub}
            accessibilityState={{
              checked: selected,
              disabled,
            }}
            className={cn(
              'mb-2 min-h-14 w-full flex-row items-center gap-3 rounded-xl border-2 bg-white p-3',
              selected ? tc.border : 'border-line',
              disabled && 'opacity-50',
            )}
          >
            {/* Radio indicator */}
            <View
              className={cn(
                'h-5 w-5 shrink-0 items-center justify-center rounded-full border-2',
                selected ? tc.border : 'border-mute',
              )}
            >
              {selected && (
                <View
                  className={cn(
                    'h-2.5 w-2.5 rounded-full',
                    tc.bg,
                  )}
                />
              )}
            </View>

            {/* Optional icon */}
            {option.icon && (
              <Icon
                name={option.icon}
                size={20}
                color={tone === 'water' ? '#0e6ba8' : '#1f7a4d'}
              />
            )}

            {/* Label and description */}
            <View className="flex-1">
              <Text className="text-[15px] font-medium text-ink">
                {option.label}
              </Text>

              {option.sub && (
                <Text className="mt-0.5 text-[13px] text-mute">
                  {option.sub}
                </Text>
              )}
            </View>

            {/* Optional right-side information */}
            {option.right && (
              <Text className="text-sm font-semibold text-ink">
                {option.right}
              </Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}