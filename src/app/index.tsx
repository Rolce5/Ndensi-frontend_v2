import { useEffect, useState } from 'react';

import { Redirect, router } from 'expo-router';

import {
  ActivityIndicator,
  Text,
  View,
} from 'react-native';

import { Button } from '@/components/ui/Button';
import { FlowLoader } from '@/components/ui/FlowLoader';

import { getAuthenticatedLandingRoute } from '@/features/onboarding/utils/profile-setup';
import { useAuth } from '@/providers/AuthProvider';

type LandingRoute = Awaited<
  ReturnType<typeof getAuthenticatedLandingRoute>
>;

export default function Index() {
  const {
    isAuthenticated,
    status,
    user,
  } = useAuth();

  const [destination, setDestination] = useState<LandingRoute | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setDestination(null);
    setError(null);

    if (status === 'loading' || !isAuthenticated) {
      return;
    }

    const resolveLandingRoute = async () => {
      try {
        const route = await getAuthenticatedLandingRoute(
          user?.id,
          user?.roles,
          user?.workspaces,
        );

        if (!cancelled) {
          setDestination(route);
        }
      } catch (caught) {
        if (!cancelled) {
          setError(
            caught instanceof Error
              ? caught.message
              : 'Unable to load your profile setup.',
          );
        }
      }
    };

    void resolveLandingRoute();

    return () => {
      cancelled = true;
    };
  }, [
    isAuthenticated,
    status,
    user?.id,
    user?.roles,
    user?.workspaces,
  ]);

  if (status === 'loading') {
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
        <Text className="mb-4 text-center text-bad">
          {error}
        </Text>

        <Button
          onPress={() => router.replace('/(app)/profile-setup')}
        >
          Continue to profile setup
        </Button>
      </View>
    );
  }

  if (!destination) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Redirect href={destination as never} />
  );
}