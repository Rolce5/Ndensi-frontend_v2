import '../../global.css';

import React, { useMemo } from 'react';

import { Stack } from 'expo-router';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { AppProvider } from '@/providers/AppProvider';
import { AuthProvider, useAuth } from '@/providers/AuthProvider';

import { FlowLoader } from '@/components/ui/FlowLoader';

import {
  ActiveContextProvider,
  useActiveContext,
} from '@/features/workspace/context/ActiveContextProvider';

import { mapWorkspacesToContexts } from '@/features/workspace/utils/mapWorkspacesToContexts';

function AuthenticatedNavigator() {
  const { isAuthenticated } = useAuth();
  const { isReady } = useActiveContext();

  // Prevent authenticated screens and their queries from mounting
  // before the selected workspace has been restored.
  if (isAuthenticated && !isReady) {
    return (
      <FlowLoader full />
    );
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}

function RootNavigator() {
  const { user, isAuthenticated } = useAuth();

  const contexts = useMemo(
    () => {
      if (!isAuthenticated || !user) {
        return [];
      }

      return mapWorkspacesToContexts(user.workspaces);
    },
    [
      isAuthenticated,
      user?.id,
      user?.workspaces,
    ],
  );

  return (
    <ActiveContextProvider
      userId={isAuthenticated ? user?.id ?? null : null}
      contexts={contexts}
    >
      <AuthenticatedNavigator />
    </ActiveContextProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <BottomSheetModalProvider>
          <SafeAreaView
            edges={['top', 'right', 'bottom', 'left']}
            style={{
              flex: 1,
              backgroundColor: '#f6f8f5',
            }}
          >
            <AppProvider>
              <AuthProvider>
                <RootNavigator />
              </AuthProvider>
            </AppProvider>
          </SafeAreaView>
        </BottomSheetModalProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}