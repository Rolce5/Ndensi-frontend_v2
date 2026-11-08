import React from 'react';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Stack } from 'expo-router';

import { Button } from '@/components/ui/Button';
import {
  OrganizationOnboardingProvider,
} from '@/features/organization-onboarding/context/OrganizationOnboardingContext';
import { getCountries } from '@/features/organization-onboarding/api/organization-onboarding.api';
import type { CountryOption } from '@/features/organization-onboarding/types/organization.types';

export default function OrganizationLayout() {
  const [countries, setCountries] = useState<CountryOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    getCountries()
      .then(result => {
        if (active) setCountries(result);
      })
      .catch(caught => {
        if (active) {
          setError(
            caught instanceof Error
              ? caught.message
              : 'Unable to load countries.',
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [retry]);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <ActivityIndicator />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center bg-paper px-5">
        <Text className="mb-4 text-center text-bad">{error}</Text>
        <Button
          onClick={() => {
            setError('');
            setLoading(true);
            setRetry(value => value + 1);
          }}
        >
          Retry
        </Button>
      </View>
    );
  }

  return (
    <OrganizationOnboardingProvider countries={countries}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="services" />
        <Stack.Screen name="providers" />
        <Stack.Screen name="verification" />
        <Stack.Screen name="verification-details" />
        <Stack.Screen name="documents" />
        <Stack.Screen name="complete" />
      </Stack>
    </OrganizationOnboardingProvider>
  );
}