import React, { useState } from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';

import { OnboardingScreen } from '@/features/organization-onboarding/components/OnboardingScreen';
import { ProviderProfileCard } from '@/features/organization-onboarding/components/ProviderProfileCard';
import { useOrganizationOnboarding } from '@/features/organization-onboarding/hooks/useOrganizationOnboarding';
import { createProvider } from '@/features/organization-onboarding/api/organization-onboarding.api';

export default function ProviderProfilesScreen() {
  const router = useRouter();

  const {
    organizationId,
    providers,
    createdProviderIds,
    setCreatedProviderId,
    updateProviderName,
  } = useOrganizationOnboarding();

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function continueNext() {
    if (!organizationId || loading) {
      setError('Create your organization before setting up provider profiles.');
      return;
    }

    const incomplete = providers.some(
      provider => !provider.displayName.trim(),
    );

    if (incomplete) {
      setError('Enter a display name for every provider profile.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      for (const provider of providers) {
        if (createdProviderIds[provider.providerType]) continue;

        const created = await createProvider(organizationId, provider);
        setCreatedProviderId(provider.providerType, created.id);
      }

      router.replace('/(app)/organization/verification');
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : 'Unable to create provider profiles.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <OnboardingScreen
      title="Set up your provider profiles"
      subtitle="Each service will have its own provider profile under your organization."
      step={3}
      onContinue={() => void continueNext()}
      loading={loading}
    >
      <Text className="text-sm text-[#718078] mb-5">
        Provider profiles help customers identify the specific service
        your organization offers.
      </Text>

      {providers.map(provider => (
        <ProviderProfileCard
          key={provider.providerType}
          provider={provider}
          disabled={Boolean(createdProviderIds[provider.providerType])}
          onChange={value =>
            updateProviderName(provider.providerType, value)
          }
        />
      ))}

      {!!error && (
        <Text className="text-sm text-red-600 mb-3">{error}</Text>
      )}
    </OnboardingScreen>
  );
}