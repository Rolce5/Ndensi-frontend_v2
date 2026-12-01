import "../../global.css";

import React, { useMemo } from "react";
import { Stack } from "expo-router";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";

import { AppProvider } from "@/providers/AppProvider";
import { AuthProvider, useAuth } from "@/providers/AuthProvider";

import { ActiveContextProvider } from "@/features/workspace/context/ActiveContextProvider";

import type { ActiveContext } from "@/features/workspace/types/active-context.types";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

function RootNavigator() {
  const { user, isAuthenticated } = useAuth();

  /**
   * Convert backend roles into selectable personal contexts.
   *
   * Only do this if the roles returned by your backend
   * represent the workspaces the user is allowed to select.
   *
   * Organization memberships must be resolved separately.
   */
  const contexts = useMemo<ActiveContext[]>(() => {
    if (!isAuthenticated || !user) {
      return [];
    }

    return (user.roles ?? []).map((role) => ({
      id: `role:${role}`,
      role,
      label: role.replaceAll("_", " "),
      type: "personal",
    }));
  }, [isAuthenticated, user?.id, user?.roles]);

  return (
    <ActiveContextProvider
      userId={isAuthenticated ? (user?.id ?? null) : null}
      contexts={contexts}
    >
      <Stack screenOptions={{ headerShown: false }} />
    </ActiveContextProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <SafeAreaView
          edges={["top", "right", "bottom", "left"]}
           style={{
        flex: 1,
        backgroundColor: "#f6f8f5",
      }}
        >
          <BottomSheetModalProvider>
            <AppProvider>
              <AuthProvider>
                <RootNavigator />
              </AuthProvider>
            </AppProvider>
          </BottomSheetModalProvider>
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
