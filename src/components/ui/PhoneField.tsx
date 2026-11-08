import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/ui/Icon';

type Props = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
};

export function PhoneField({
  value,
  onChange,
  error,
  label = 'Phone number',
  required = true,
  disabled = false,
}: Props) {
  const handleChange = (text: string) => {
    onChange(text.replace(/[^\d ]/g, ''));
  };

  return (
    <View className="mb-4">
      <Text className="mb-1.5 text-sm font-medium text-ink">
        {label}
        {required && <Text className="text-bad"> *</Text>}
      </Text>

      <View
        className={cn(
          'flex-row items-center overflow-hidden rounded-xl border bg-white',
          error ? 'border-bad' : 'border-line',
          disabled && 'opacity-60',
        )}
      >
        {/* Country calling code */}
        <View className="flex-row items-center border-r border-line bg-paper px-3 min-h-12">
          <Text className="text-[15px] font-medium text-ink">
            CM +237
          </Text>
        </View>

        {/* Phone input */}
        <TextInput
          value={value}
          onChangeText={handleChange}
          placeholder="6 70 12 34 56"
          placeholderTextColor="#9CA3AF"
          keyboardType="phone-pad"
          editable={!disabled}
          maxLength={12}
          accessibilityLabel={label}
          accessibilityState={{ disabled }}
          className="min-h-12 flex-1 bg-transparent px-3 text-[15px] text-ink"
        />
      </View>

      {error && (
        <View className="mt-1 flex-row items-center gap-1">
          <Icon name="AlertCircle" size={14} color="#b83227" />
          <Text className="text-[13px] text-bad">
            {error}
          </Text>
        </View>
      )}
    </View>
  );
}