// import { ServiceOptionCard } from '@/features/organization-onboarding/components/ServiceOptionCard';
import React from 'react';
import { Pressable, View, Text } from 'react-native';
import {
  Droplets,
  Recycle,
  RefreshCw,
  Factory,
  Truck,
  Check,
} from 'lucide-react-native';

import type { ProviderType } from '../types/organization.types';

interface Props {
  service: {
    id: ProviderType;
    title: string;
    description: string;
    color: string;
  };
  selected: boolean;
  onPress: () => void;
}

const SERVICE_ICONS = {
  WATER_PROVIDER: Droplets,
  WASTE_PRODUCER: Recycle,
  RECYCLER: RefreshCw,
  PROCESSOR: Factory,
  TRANSPORTER: Truck,
} as const;

export function ServiceOptionCard({
  service,
  selected,
  onPress,
}: Props) {
  const ServiceIcon = SERVICE_ICONS[service.id];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      className={`mb-3 rounded-2xl border p-4 ${
        selected
          ? 'border-[#1B5E20] bg-[#E8F5E9]'
          : 'border-[#E1E8E0] bg-white'
      }`}
    >
      <View className="flex-row items-center">
        <View
          className="h-12 w-12 rounded-xl items-center justify-center"
          style={{
            backgroundColor: `${service.color}15`,
          }}
        >
          <ServiceIcon size={23} color={service.color} />
        </View>

        <View className="flex-1 ml-3 mr-3">
          <Text className="text-base font-bold text-[#263238]">
            {service.title}
          </Text>

          <Text className="text-sm leading-5 text-[#718078] mt-1">
            {service.description}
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