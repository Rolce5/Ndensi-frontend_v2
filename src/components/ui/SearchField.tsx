import React from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/ui/Icon';

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onClear?: () => void;
  disabled?: boolean;
};

export function SearchField({
  value,
  onChange,
  placeholder = 'Search...',
  onClear,
  disabled = false,
}: Props) {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else {
      onChange('');
    }
  };

  return (
    <View
      className={cn(
        'flex-row items-center gap-2 rounded-xl border border-line bg-white px-3',
        disabled && 'opacity-60',
      )}
    >
      <Icon name="Search" size={18} color="#5b6b62" />

      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        editable={!disabled}
        accessibilityLabel={placeholder}
        accessibilityState={{ disabled }}
        returnKeyType="search"
        className="min-h-12 flex-1 bg-transparent text-[15px] text-ink"
      />

      {value.length > 0 && (
        <Pressable
          onPress={handleClear}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={8}
          className="items-center justify-center p-1"
        >
          <Icon name="X" size={18} color="#5b6b62" />
        </Pressable>
      )}
    </View>
  );
}