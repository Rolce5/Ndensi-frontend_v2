import React from 'react';
import { Pressable, View, Text } from 'react-native';
import { Check } from 'lucide-react-native';

interface Props {
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
}

export function SelectionCard({
  title,
  description,
  selected,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      className={`p-4 mb-3 rounded-2xl border ${
        selected
          ? 'border-[#1B5E20] bg-[#E8F5E9]'
          : 'border-[#E1E8E0] bg-white'
      }`}
    >
      <View className="flex-row items-start">
        <View className="flex-1 pr-3">
          <Text className="font-bold text-[#263238]">{title}</Text>
          <Text className="text-sm text-[#718078] mt-1 leading-5">
            {description}
          </Text>
        </View>

        <View
          className={`h-6 w-6 rounded-full items-center justify-center border ${
            selected
              ? 'bg-[#1B5E20] border-[#1B5E20]'
              : 'bg-white border-[#CBD5CC]'
          }`}
        >
          {selected && <Check size={14} color="#FFFFFF" />}
        </View>
      </View>
    </Pressable>
  );
}