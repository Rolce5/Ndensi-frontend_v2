import { Pressable, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';

import { Icon } from '@/components/ui/Icon';
import { cn } from '@/utils/cn';

import { getRolePresentation } from '../utils/role-presentation';
import { toneCls } from '@/theme/tones';

type Props = {
  role: string;
  onPress: (role: string) => void;
  disabled: boolean
};

export function RoleCard({ role, onPress, disabled }: Props) {
  const presentation = getRolePresentation(role);
  const tone = toneCls[presentation.tone];

  return (
    <Pressable
      onPress={() => onPress(role)}
      accessibilityRole="button"
      accessibilityLabel={presentation.label}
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
          {presentation.label}
        </Text>

        <Text className="mt-1 text-[13px] text-mute">
          {presentation.description}
        </Text>
      </View>

      <ChevronRight size={20} color="#5B6B62" />
    </Pressable>
  );
}