import type { Tone } from '@/types';

export const toneCls: Record<
  Tone,
  {
    bg: string;
    soft: string;
    text: string;
    border: string;
    ring: string;
  }
> = {
  water: {
    bg: 'bg-aqua',
    soft: 'bg-aqua-soft',
    text: 'text-aqua',
    border: 'border-aqua',
    ring: 'ring-aqua',
  },

  waste: {
    bg: 'bg-leaf',
    soft: 'bg-leaf-soft',
    text: 'text-leaf',
    border: 'border-leaf',
    ring: 'ring-leaf',
  },

  gold: {
    bg: 'bg-gold',
    soft: 'bg-gold-soft',
    text: 'text-warn',
    border: 'border-gold',
    ring: 'ring-gold',
  },

  neutral: {
    bg: 'bg-ink',
    soft: 'bg-paper',
    text: 'text-ink',
    border: 'border-ink',
    ring: 'ring-ink',
  },
};