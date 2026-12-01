import { isAxiosError } from "axios";
import { Redirect, Stack, useSegments } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { FlowLoader } from "@/components/ui/FlowLoader";
import { getCurrentCustomerProfile } from "@/features/onboarding/api/profile.api";
import { useActiveContext } from "@/features/workspace/context/ActiveContextProvider";
import { useAuth } from "@/providers/AuthProvider";

export default function AppLayout() {
  const { isAuthenticated, status, user } = useAuth();
  const { t } = useTranslation();

  const { activeContext, isReady } = useActiveContext();

  const segments = useSegments();
  const routeSegments: string[] = segments;
  const isCustomerDashboard = routeSegments.includes("(customer)");
  const hasCustomerRole = user?.roles?.includes("CUSTOMER") ?? false;
  const userId = user?.id ?? null;
  const [customerAccess, setCustomerAccess] = useState<{
    userId: string | null;
    status: "checking" | "allowed" | "missing" | "error";
    error?: string;
  }>({ userId: null, status: "checking" });
  const [customerCheckAttempt, setCustomerCheckAttempt] = useState(0);

  useEffect(() => {
    if (!isAuthenticated || !isCustomerDashboard || hasCustomerRole) return;

    let active = true;
    setCustomerAccess({ userId, status: "checking" });

    getCurrentCustomerProfile()
      .then(() => {
        if (active) setCustomerAccess({ userId, status: "allowed" });
      })
      .catch((error) => {
        if (!active) return;

        if (isAxiosError(error) && error.response?.status === 404) {
          setCustomerAccess({ userId, status: "missing" });
          return;
        }

        setCustomerAccess({
          userId,
          status: "error",
          error:
            error instanceof Error
              ? error.message
              : t("onboarding.profileLookupFailed"),
        });
      });

    return () => {
      active = false;
    };
  }, [
    customerCheckAttempt,
    hasCustomerRole,
    isAuthenticated,
    isCustomerDashboard,
    t,
    userId,
  ]);

  // Wait for authentication initialization.
  if (status === "loading") {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <FlowLoader />
      </View>
    );
  }

  // Only authenticated users can access this route group.
  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  // Wait until the saved context has been restored.
  if (!isReady) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <FlowLoader />
      </View>
    );
  }

  const customerAccessStatus =
    customerAccess.userId === userId ? customerAccess.status : "checking";

  if (
    isCustomerDashboard &&
    !hasCustomerRole &&
    customerAccessStatus === "checking"
  ) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <FlowLoader />
      </View>
    );
  }

  if (
    isCustomerDashboard &&
    !hasCustomerRole &&
    customerAccessStatus === "missing"
  ) {
    return <Redirect href="/(app)/profile-setup" />;
  }

  if (
    isCustomerDashboard &&
    !hasCustomerRole &&
    customerAccessStatus === "error"
  ) {
    return (
      <View className="flex-1 justify-center bg-paper px-5">
        <Text className="mb-4 text-center text-bad">
          {customerAccess.error || t("onboarding.profileLookupFailed")}
        </Text>
        <Button onPress={() => setCustomerCheckAttempt((value) => value + 1)}>
          {t("common.retry")}
        </Button>
      </View>
    );
  }

  const isContextSelector = routeSegments.includes("context-selector");
  const isProfileSetup = routeSegments.includes("profile-setup");
  const isPermissions = routeSegments.includes("permissions");
  const isProfile = routeSegments.includes("profile");
  const isOrganizationSetup = routeSegments.includes("organization");
  // No selected context? Require the user to select one.
  if (
    !activeContext &&
    !isContextSelector &&
    !isProfileSetup &&
    !isPermissions &&
    !isProfile &&
    !isOrganizationSetup &&
    !isCustomerDashboard
  ) {
    return <Redirect href="/(app)/context-selector" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
