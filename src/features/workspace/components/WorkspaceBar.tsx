import { useState } from 'react';

import {
  View,
  Text,
  Pressable,
} from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { WorkspaceSheet } from './WorkspaceSheet';
import { LangToggle } from '@/components/LangToggle';
import { useTranslation } from 'react-i18next';
import { useActiveContext } from '../context/ActiveContextProvider';
import { getRolePresentation } from '../utils/role-presentation';
import { router } from 'expo-router';

type Props = {
  title?: string;
  sub?: string;
};

export function WorkspaceBar({
  title,
  sub,
}: Props) {
  const { t } = useTranslation();
  const { activeContext,  availableContexts } = useActiveContext();
  const [open, setOpen] = useState(false);

  const role = activeContext?.role ?? '';
  const rolePresentation = getRolePresentation(role);



  return (
    <>
      <View className="flex-row items-center gap-2 pb-1 pt-3 mr-3">
        <Pressable
            onPress={() => {
    console.log('Workspace button pressed. Current open:', open);
    setOpen(true);
  }}

          accessibilityRole="button"
          accessibilityLabel={t('workspace.switch')}
          accessibilityState={{ expanded: open }}
          className="min-h-11 flex-row items-center gap-2 rounded-full border border-line bg-white py-1 pl-1 pr-3"
        >
          <View
            className={`h-9 w-9 items-center justify-center rounded-full ${
              rolePresentation.tone === 'water'
                ? 'bg-aqua'
                : rolePresentation.tone === 'waste'
                  ? 'bg-leaf'
                  : rolePresentation.tone === 'gold'
                    ? 'bg-gold'
                    : 'bg-ink'
            }`}
          >
            <Icon
              name={rolePresentation.icon}
              size={18}
              color="#ffffff"
            />
          </View>

          <View>
            <Text className="text-[11px] leading-4 text-mute">
              {t('workspace.label')}
            </Text>

            <Text className="text-sm font-semibold text-ink">
              {activeContext
                ? activeContext.organizationName ||
                  t(`roles.${role}`, {
                    defaultValue:
                      activeContext.label || rolePresentation.label,
                  })
                : t('workspace.noAvailableRoles')}
            </Text>
          </View>

{availableContexts.length > 1 && (
          <Icon
            name="ChevronsUpDown"
            size={16}
            color="#5b6b62"
          />
          )}
        </Pressable>

        <View className="flex-1" />

        <LangToggle />
         <Pressable onClick={() => router.push('notifications')} className="relative size-11 shrink-0 items-center justify-center rounded-full bg-white border border-line">
          <Icon name="Bell" size={20} />
          {/* {unread > 0 &&  */}
          <View className="absolute top-2 right-2.5 size-2.5 rounded-full bg-bad border-2 border-white" />
          {/* // } */}
        </Pressable>
      </View>

      {title && (
        <View className="mt-3">
          <Text className="font-heading text-2xl font-semibold leading-8 text-ink">
            {title}
          </Text>

          {sub && (
            <Text className="mt-1 text-sm text-mute">
              {sub}
            </Text>
          )}
        </View>
      )}

      <WorkspaceSheet
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}