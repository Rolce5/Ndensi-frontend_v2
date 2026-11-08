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
    icon: 'UserRound',
    tone: 'water',
  },

  WATER_PROVIDER: {
    label: 'Water provider',
    description: 'Manage water sources and offerings.',
    icon: 'Droplets',
    tone: 'water',
  },

  WASTE_PRODUCER: {
    label: 'Waste producer',
    description: 'Manage recyclable material listings.',
    icon: 'Recycle',
    tone: 'waste',
  },

  RECYCLER: {
    label: 'Recycler',
    description: 'Discover and process recyclable materials.',
    icon: 'Recycle',
    tone: 'waste',
  },

  PROCESSOR: {
    label: 'Processor',
    description: 'Manage waste processing activities.',
    icon: 'Factory',
    tone: 'waste',
  },

  TRANSPORTER: {
    label: 'Transporter',
    description: 'Manage transportation activities.',
    icon: 'Truck',
    tone: 'gold',
  },
};

export function getRolePresentation(role: string) {
  return (
    rolePresentation[role] ?? {
      label: role.replace(/_/g, ' '),
      description: 'Access your authorized workspace.',
      icon: 'UserRound',
      tone: 'neutral' as Tone,
    }
  );
}