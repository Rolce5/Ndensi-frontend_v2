import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/ui/Icon';

type Props = {
  on: boolean;
  onChange: (value: boolean) => void;
  label: string;
  disabled?: boolean;
};

export function Checkbox({
  on,
  onChange,
  label,
  disabled = false,
}: Props) {
  return (
    <Pressable
      onPress={() => onChange(!on)}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{
        checked: on,
        disabled,
      }}
      className={cn(
        'min-h-11 flex-row items-center gap-3',
        disabled && 'opacity-50',
      )}
    >
      {/* Checkbox indicator */}
      <View
        className={cn(
          'h-6 w-6 shrink-0 items-center justify-center rounded-md border-2',
          on
            ? 'border-leaf bg-leaf'
            : 'border-mute bg-white',
        )}
      >
        {on && (
          <Icon
            name="Check"
            size={16}
            color="#FFFFFF"
          />
        )}
      </View>

      {/* Label */}
      <Text className="flex-1 text-[15px] text-ink">
        {label}
      </Text>
    </Pressable>
  );
}