import type { ProviderType } from '../types/organization.types';

export const ORGANIZATION_SERVICES: {
  id: ProviderType;
  title: string;
  description: string;
  icon: string;
  color: string;
}[] = [
  {
    id: 'WATER_PROVIDER',
    title: 'Water supply',
    description: 'Supply drinking and other water types to customers.',
    icon: 'Droplets',
    color: '#01579B',
  },
  {
    id: 'WASTE_PRODUCER',
    title: 'Waste collection',
    description: 'Make recyclable or reusable waste available.',
    icon: 'Recycle',
    color: '#1B5E20',
  },
  {
    id: 'RECYCLER',
    title: 'Recycling',
    description: 'Collect and recycle recoverable waste materials.',
    icon: 'RefreshCw',
    color: '#2E7D32',
  },
  {
    id: 'PROCESSOR',
    title: 'Waste processing',
    description: 'Process organic or other waste materials.',
    icon: 'Factory',
    color: '#558B2F',
  },
  {
    id: 'TRANSPORTER',
    title: 'Transportation',
    description: 'Transport water or waste between locations.',
    icon: 'Truck',
    color: '#F9A825',
  },
];

export const VERIFICATION_OPTIONS = [
  {
    id: 'BUSINESS',
    title: 'Business verification',
    description: 'Verify the organization and its business details.',
  },
  {
    id: 'IDENTITY',
    title: 'Identity verification',
    description: 'Verify the identity of the responsible person.',
  },
  {
    id: 'WATER_PROVIDER',
    title: 'Water provider verification',
    description: 'Verify your water supply operation.',
  },
  {
    id: 'TRANSPORTER',
    title: 'Transporter verification',
    description: 'Verify your transportation operation.',
  },
] as const;