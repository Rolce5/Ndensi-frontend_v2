import { Redirect, router } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { FlowLoader } from "@/components/ui/FlowLoader";
import { getAuthenticatedLandingRoute } from "@/features/onboarding/utils/profile-setup";
import { useAuth } from "@/providers/AuthProvider";

export default function Index() {
  const { isAuthenticated, status, user } = useAuth();
  const [destination, setDestination] = useState<Awaited<
    ReturnType<typeof getAuthenticatedLandingRoute>
  > | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    if (status === "loading") return;

    if (!isAuthenticated) return;

    void getAuthenticatedLandingRoute(user?.id, user?.roles)
      .then((route) => {
        if (active) setDestination(route);
      })
      .catch((caught) => {
        if (active) {
          setError(
            caught instanceof Error
              ? caught.message
              : "Unable to load your profile setup.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, [isAuthenticated, status, user?.id]);

  if (status === "loading") {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <FlowLoader full />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/splash" />;
  }

  if (error) {
    return (
      <View className="flex-1 justify-center bg-paper px-5">
        <Text className="mb-4 text-center text-bad">{error}</Text>
        <Button onClick={() => router.replace("/(app)/profile-setup")}>
          Continue to profile setup
        </Button>
      </View>
    );
  }

  if (!destination) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <FlowLoader />
      </View>
    );
  }

  return <Redirect href={destination as never} />;
}
