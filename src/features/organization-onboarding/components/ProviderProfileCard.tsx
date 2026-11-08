import React from 'react';
import { View, Text, TextInput } from 'react-native';
import type { ProviderDraft } from '../types/organization.types';

interface Props {
  provider: ProviderDraft;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const LABELS: Record<ProviderDraft['providerType'], string> = {
  WATER_PROVIDER: 'Water provider',
  WASTE_PRODUCER: 'Waste producer',
  RECYCLER: 'Recycler',
  PROCESSOR: 'Waste processor',
  TRANSPORTER: 'Transporter',
};

export function ProviderProfileCard({
  provider,
  onChange,
  disabled = false,
}: Props) {
  return (
    <View className="bg-white border border-[#E1E8E0] rounded-2xl p-4 mb-4">
      <Text className="text-xs font-semibold text-[#1B5E20] uppercase mb-2">
        Provider profile
      </Text>

      <Text className="text-base font-bold text-[#263238] mb-3">
        {LABELS[provider.providerType]}
      </Text>

      <Text className="text-sm text-[#718078] mb-2">
        Profile display name
      </Text>

      <TextInput
        value={provider.displayName}
        onChangeText={onChange}
        editable={!disabled}
        placeholder="e.g. Ndensi Water Supply"
        placeholderTextColor="#9AA69D"
        className="h-12 px-3 rounded-xl border border-[#E0E7DF] text-[#263238]"
      />
    </View>
  );
}