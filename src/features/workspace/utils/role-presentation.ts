import type { Tone } from '@/types';

export type RolePresentation = {
  label: string;
  description: string;
  icon: string;
  tone: Tone;
};

// These are display configurations, not authorization rules.
export const rolePresentation: Record<string, RolePresentation> = {
  CUSTOMER: {
    label: 'Customer',
    description: 'Order water and access waste services.',
    icon: 'user-round',
    tone: 'water',
  },

  WATER_PROVIDER: {
    label: 'Water provider',
    description: 'Manage water sources and offerings.',
    icon: 'droplets',
    tone: 'water',
  },

  WASTE_PRODUCER: {
    label: 'Waste producer',
    description: 'Manage recyclable material listings.',
    icon: 'recycle',
    tone: 'waste',
  },

  RECYCLER: {
    label: 'Recycler',
    description: 'Discover and process recyclable materials.',
    icon: 'recycle',
    tone: 'waste',
  },

  PROCESSOR: {
    label: 'Processor',
    description: 'Manage waste processing activities.',
    icon: 'factory',
    tone: 'waste',
  },

  TRANSPORTER: {
    label: 'Transporter',
    description: 'Manage transportation activities.',
    icon: 'truck',
    tone: 'gold',
  },
};

export function getRolePresentation(role: string) {
  return (
    rolePresentation[role] ?? {
      label: role.replace(/_/g, ' '),
      description: 'Access your authorized workspace.',
      icon: 'user-round',
      tone: 'neutral' as Tone,
    }
  );
}