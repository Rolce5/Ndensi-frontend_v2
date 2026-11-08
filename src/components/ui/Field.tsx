import React from 'react';
import { Text, TextInput, View } from 'react-native';

type KeyBoard = "number-pad" | "email-address";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  hint?: string;
  multiline?: boolean;
  required?: boolean;
  disabled?: boolean;
  keyboardType?: KeyBoard
};

export function Field({
  label,
  value,
  onChange,
  placeholder,
  error,
  hint,
  multiline,
  required,
  disabled,
  keyboardType
}: Props) {
  return (
    <View className="mb-4">
      <Text className="mb-2 text-sm font-medium text-ink">
        {label}
        {required && <Text className="text-bad"> *</Text>}
      </Text>

      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        editable={!disabled}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        textAlignVertical={multiline ? 'top' : 'center'}
        keyboardType={keyboardType}
        placeholderTextColor="#9CA3AF"
        className={`min-h-12 rounded-xl border bg-white px-3 py-3 text-[15px] ${
          error ? 'border-bad' : 'border-line'
        }`}
      />

      {error ? (
        <Text className="mt-1 text-sm text-bad">
          {error}
        </Text>
      ) : hint ? (
        <Text className="mt-1 text-sm text-mute">
          {hint}
        </Text>
      ) : null}
    </View>
  );
}