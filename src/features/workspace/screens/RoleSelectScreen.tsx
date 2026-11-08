import { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { RoleCard } from '../components/RoleCard';
import { useActiveContext } from '../context/ActiveContextProvider';


const ROLE_ROUTES: Record<string, string> = {
  CUSTOMER: '/(app)/(customer)',
  WATER_PROVIDER: '/(app)/(water-provider)',
  WASTE_PRODUCER: '/(app)/(waste-producer)',
  RECYCLER: '/(app)/(recycler)',
  PROCESSOR: '/(app)/(processor)',
  TRANSPORTER: '/(app)/(transporter)',
};

export default function RoleSelectScreen() {
  const { t } = useTranslation();

  const {
    availableContexts,
    setActiveContext,
  } = useActiveContext();

  const [isSelecting, setIsSelecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelect = async (contextId: string) => {
    const context = availableContexts.find(
      (item) => item.id === contextId,
    );

    if (!context) {
      setError(t('workspace.notAvailable'));
      return;
    }

    const destination = ROLE_ROUTES[context.role];

    if (!destination) {
      setError(t('workspace.notSupported'));
      return;
    }

    try {
      setIsSelecting(true);
      setError(null);

      // Save the selected context first.
      await setActiveContext(context.id);

      // Then navigate to its workspace.
      router.replace(destination as never);
    } catch {
      setError(t('workspace.selectFailed'));
    } finally {
      setIsSelecting(false);
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-paper"
      contentContainerClassName="px-5 pb-8 pt-8"
    >
      <Text className="font-heading text-[26px] font-semibold leading-8 text-ink">
        {t('workspace.chooseWorkspace')}
      </Text>

      <Text className="mb-6 mt-2 leading-6 text-mute">
        {t('workspace.availableRoles')}
      </Text>

      {error && (
        <Text className="mb-4 text-sm text-bad">
          {error}
        </Text>
      )}

      <View className="gap-3">
        {availableContexts.map((context) => (
          <RoleCard
            key={context.id}
            role={context.role}
            onPress={() => handleSelect(context.id)}
            disabled={isSelecting}
            label={
              context.organizationName ||
              (context.label.toUpperCase() !==
              context.role.replaceAll('_', ' ').toUpperCase()
                ? context.label
                : undefined)
            }
            description={context.description}
          />
        ))}
      </View>

      {availableContexts.length === 0 && (
        <Text className="mt-5 text-sm text-mute">
          {t('workspace.noAvailableRoles')}
        </Text>
      )}

      {isSelecting && (
        <ActivityIndicator className="mt-5" />
      )}
    </ScrollView>
  );
}
