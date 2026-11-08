import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  ActivityIndicator,
  View,
  Text,
  Pressable,
} from 'react-native';

import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetScrollView,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';

import { Icon } from '@/components/ui/Icon';
import { useTranslation } from 'react-i18next';
import { useActiveContext } from '../context/ActiveContextProvider';
import { RoleCard } from './RoleCard';

type Props = {
  open: boolean;
  onClose: () => void;
};

export function WorkspaceSheet({
  open,
  onClose,
}: Props) {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const { t } = useTranslation();
  const {
    availableContexts,
    activeContext,
    setActiveContext,
  } = useActiveContext();
  const [selectingContextId, setSelectingContextId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const snapPoints = useMemo(
    () => ['55%', '85%'],
    [],
  );

  useEffect(() => {
    if (open) {
      setError(null);
      bottomSheetRef.current?.present();
    } else {
      bottomSheetRef.current?.dismiss();
    }
  }, [open]);

  const closeSheet = useCallback(() => {
    bottomSheetRef.current?.dismiss();
    onClose();
  }, [onClose]);

  async function handleSelectContext(contextId: string) {
    if (contextId === activeContext?.id || selectingContextId) {
      closeSheet();
      return;
    }

    setSelectingContextId(contextId);
    setError(null);

    try {
      await setActiveContext(contextId);
      closeSheet();
    } catch {
      setError(t('workspace.selectFailed'));
    } finally {
      setSelectingContextId(null);
    }
  }

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={0.45}
        pressBehavior="close"
      />
    ),
    [],
  );

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      index={0}
      snapPoints={snapPoints}
      enablePanDownToClose
      onDismiss={onClose}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={{
        backgroundColor: '#cbd5ce',
        width: 40,
      }}
      backgroundStyle={{
        backgroundColor: '#ffffff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
      }}
    >
      <View className="flex-1 px-5">
        {/* Header */}
        <View className="mb-4 flex-row items-center justify-between border-b border-line pb-4">
          <View className="flex-1">
            <Text className="text-lg font-semibold text-ink">
              {t('workspace.switch')}
            </Text>

            <Text className="mt-1 text-sm text-mute">
              {t('workspace.switchDescription')}
            </Text>
          </View>

          <Pressable
            onPress={closeSheet}
            accessibilityRole="button"
            accessibilityLabel={t('common.close')}
            hitSlop={10}
            className="rounded-full bg-paper p-2"
          >
            <Icon
              name="X"
              size={18}
              color="#5b6b62"
            />
          </Pressable>
        </View>

        {/* Workspace options */}
        <BottomSheetScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {error ? (
            <Text accessibilityRole="alert" className="mb-3 text-sm text-bad">
              {error}
            </Text>
          ) : null}
          <View className="gap-2">
            {availableContexts.map(context => (
              <RoleCard
                key={context.id}
                role={context.role}
                onPress={() => void handleSelectContext(context.id)}
                disabled={selectingContextId !== null}
                selected={context.id === activeContext?.id}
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
          {availableContexts.length === 0 ? (
            <Text className="py-6 text-center text-sm text-mute">
              {t('workspace.noAvailableRoles')}
            </Text>
          ) : null}
          {selectingContextId ? (
            <ActivityIndicator className="mt-4" />
          ) : null}
        </BottomSheetScrollView>
      </View>
    </BottomSheetModal>
  );
}