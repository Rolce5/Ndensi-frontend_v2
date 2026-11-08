import { Pressable, Text, View } from 'react-native';
import { Check, ChevronRight } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

import { Icon } from '@/components/ui/Icon';
import { cn } from '@/utils/cn';

import { getRolePresentation } from '../utils/role-presentation';
import { toneCls } from '@/theme/tones';

type Props = {
  role: string;
  onPress: (role: string) => void;
  disabled: boolean;
  selected?: boolean;
  label?: string;
  description?: string;
};

export function RoleCard({
  role,
  onPress,
  disabled,
  selected = false,
  label: contextLabel,
  description: contextDescription,
}: Props) {
  const { t } = useTranslation();
  const presentation = getRolePresentation(role);
  const tone = toneCls[presentation.tone];
  const label =
    contextLabel ??
    t(`roles.${role}`, { defaultValue: presentation.label });
  const description =
    contextDescription ??
    t(`workspace.roleDescriptions.${role}`, {
      defaultValue: presentation.description,
    });

  return (
    <Pressable
      onPress={() => onPress(role)}
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked: selected, disabled }}
      className="min-h-[72px] flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4 active:opacity-80"
      disabled={disabled}
    >
      <View
        className={cn(
          'h-12 w-12 items-center justify-center rounded-2xl',
          tone.bg,
        )}
      >
        <Icon
          name={presentation.icon}
          size={24}
          color="#FFFFFF"
        />
      </View>

      <View className="flex-1">
        <Text className="font-semibold text-ink">
          {label}
        </Text>

        <Text className="mt-1 text-[13px] text-mute">
          {description}
        </Text>
      </View>

      {selected ? (
        <Check size={20} color="#1f7a4d" />
      ) : (
        <ChevronRight size={20} color="#5B6B62" />
      )}
    </Pressable>
  );
}