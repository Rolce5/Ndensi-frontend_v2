import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { Icon } from './Icon';
import { FlowLoader } from './FlowLoader';

type Tone = 'water' | 'waste' | 'gold' | 'neutral';

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'soft';
  tone?: Tone;
  icon?: string;
  disabled?: boolean;
  loading?: boolean;
  full?: boolean;
  small?: boolean;
};

const toneStyles = {
  water: {
    background: '#01579B',
    text: '#01579B',
  },
  waste: {
    background: '#1B5E20',
    text: '#1B5E20',
  },
  gold: {
    background: '#F9A825',
    text: '#9A6700',
  },
  neutral: {
    background: '#263238',
    text: '#263238',
  },
};

export function Button({
  children,
  onClick,
  variant = 'primary',
  tone = 'waste',
  icon,
  disabled,
  loading,
  full = true,
  small,
}: Props) {
  const colors = toneStyles[tone];

  const background =
    variant === 'primary'
      ? colors.background
      : variant === 'danger'
        ? '#C62828'
        : variant === 'soft'
          ? '#E8F5E9'
          : '#FFFFFF';

  const foreground =
    variant === 'primary' || variant === 'danger'
      ? '#FFFFFF'
      : variant === 'soft'
        ? colors.text
        : '#263238';

  return (
    <Pressable
      onPress={onClick}
      disabled={disabled || loading}
      className={`flex-row items-center justify-center gap-2 rounded-xl ${
        small ? 'min-h-10 px-3' : 'min-h-12 px-5'
      } ${full ? 'w-full' : 'self-start'}`}
      style={{
        backgroundColor: background,
        opacity: disabled ? 0.45 : 1,
      }}
    >
      {loading ? (
        <FlowLoader />
      ) : (
        <>
          {icon && <Icon name={icon} size={18} color={foreground} />}
          <Text
            className="font-semibold"
            style={{ color: foreground }}
          >
            {children}
          </Text>
        </>
      )}
    </Pressable>
  );
}