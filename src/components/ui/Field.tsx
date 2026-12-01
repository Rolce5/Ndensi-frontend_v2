import React from 'react';
import { Text, TextInput, View } from 'react-native';

type KeyBoard = "numeric" | "number-pad" | "email-address" | "decimal-pad" | "phone-pad";
type AutoCapitalize = "none" | "sentences" | "words" | "characters";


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
  autoCapitalize?: AutoCapitalize,
  secureTextEntry?: boolean;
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
  keyboardType,
  autoCapitalize = "none",
  secureTextEntry = false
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
        autoCapitalize={autoCapitalize}
        secureTextEntry={secureTextEntry}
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
        <Text className="mt-1 text-xs text-[#849188]">
          {hint}
        </Text>
      ) : null}
    </View>
  );
}