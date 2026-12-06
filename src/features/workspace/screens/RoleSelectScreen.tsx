import { useCallback, useState } from 'react';

import {
  ActivityIndicator,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { RoleCard } from '../components/RoleCard';
import { useActiveContext } from '../context/ActiveContextProvider';
import { getWorkspaceRoute } from '../utils/workspace-routes';

export default function RoleSelectScreen() {
  const { t } = useTranslation();

  const {
    availableContexts,
    isReady,
    setActiveContext,
  } = useActiveContext();

  const [isSelecting, setIsSelecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelect = useCallback(
    async (contextId: string) => {
      if (isSelecting || !isReady) {
        return;
      }

      const context = availableContexts.find(
        (item) => item.id === contextId,
      );

      if (!context) {
        setError(t('workspace.notAvailable'));
        return;
      }

      const destination = getWorkspaceRoute(context.role);

      if (!destination) {
        setError(t('workspace.notSupported'));
        return;
      }

      try {
        setIsSelecting(true);
        setError(null);

        // Persist the selection and update the workspace session.
        await setActiveContext(context.id);

        // Navigate only after the context switch succeeds.
        router.replace(destination as never);
      } catch (caught) {
        console.error('Workspace selection failed:', caught);
        setError(t('workspace.selectFailed'));
      } finally {
        setIsSelecting(false);
      }
    },
    [
      availableContexts,
      isReady,
      isSelecting,
      setActiveContext,
      t,
    ],
  );

  if (!isReady) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <ActivityIndicator size="large" />
      </View>
    );
  }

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
        <Text
          accessibilityRole="alert"
          className="mb-4 text-sm text-bad"
        >
          {error}
        </Text>
      )}

      {availableContexts.length > 0 ? (
        <View className="gap-3">
          {availableContexts.map((context) => {
            const formattedRole = context.role.replaceAll('_', ' ');

            const label =
              context.organizationName ||
              (
                context.label.toUpperCase() !== formattedRole
                  ? context.label
                  : undefined
              );

            return (
              <RoleCard
                key={context.id}
                role={context.role}
                label={label}
                description={context.description}
                onPress={() => handleSelect(context.id)}
                disabled={isSelecting}
              />
            );
          })}
        </View>
      ) : (
        <Text className="mt-5 text-sm text-mute">
          {t('workspace.noAvailableRoles')}
        </Text>
      )}

      {isSelecting && (
        <ActivityIndicator
          size="small"
          className="mt-5"
        />
      )}
    </ScrollView>
  );
}