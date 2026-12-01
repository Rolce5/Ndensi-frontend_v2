import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { cn } from '@/utils/cn';

type Props = {
  on: boolean;
  onChange: (value: boolean) => void;
  label: string;
  sub?: string;
  disabled?: boolean;
};

export function Switch({
  on,
  onChange,
  label,
  sub,
  disabled = false,
}: Props) {
  return (
    <Pressable
      onPress={() => onChange(!on)}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityHint={sub}
      accessibilityState={{   
        checked: on,
        disabled,
      }}
      className={cn(
        'min-h-12 w-full flex-row items-center gap-3 py-1',
        disabled && 'opacity-50',
      )}
    >
      {/* Label */}
      <View className="flex-1">
        <Text className="text-[15px] font-medium text-ink">
          {label}
        </Text>

        {sub && (
          <Text className="text-[13px] text-mute">
            {sub}
          </Text>
        )}
      </View>

      {/* Switch track */}
      <View
        className={cn(
          'h-7 w-12 shrink-0 justify-center rounded-full p-0.5',
          on ? 'bg-leaf' : 'bg-line',
        )}
      >
        {/* Switch thumb */}
        <View
          className={cn(
            'h-6 w-6 rounded-full bg-white shadow-sm',
            on && 'translate-x-5',
          )}
        />
      </View>
    </Pressable>
  );
}