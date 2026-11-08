import React, { useState } from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';

import { OnboardingScreen } from '@/features/organization-onboarding/components/OnboardingScreen';
import { SelectionCard } from '@/features/organization-onboarding/components/SelectionCard';
import { VERIFICATION_OPTIONS } from '@/features/organization-onboarding/constants/organization-services';
import { useOrganizationOnboarding } from '@/features/organization-onboarding/hooks/useOrganizationOnboarding';

import type {
  ProviderType,
  VerificationType,
} from '@/features/organization-onboarding/types/organization.types';

export default function VerificationDetailsScreen() {
  const router = useRouter();

  const {
    providers,
    verification,
    setVerification,
  } = useOrganizationOnboarding();

  const [error, setError] = useState('');

  const selectedProvider = providers.find(
    provider => provider.providerType === verification.providerType,
  );

  function continueNext() {
    if (!verification.providerType) {
      setError('Select the provider profile to verify.');
      return;
    }

    if (!verification.verificationType) {
      setError('Select a verification category.');
      return;
    }

    setError('');
    router.push('/(app)/organization/documents');
  }

  return (
    <OnboardingScreen
      title="Choose what to verify"
      subtitle="Select the provider profile and the verification category that applies to it."
      step={4}
      onContinue={continueNext}
    >
      <Text className="text-sm font-semibold text-[#263238] mb-3">
        PROVIDER PROFILE
      </Text>

      {providers.map(provider => (
        <SelectionCard
          key={provider.providerType}
          title={provider.displayName}
          description={provider.providerType.replaceAll('_', ' ')}
          selected={verification.providerType === provider.providerType}
          onPress={() =>
            setVerification(current => ({
              ...current,
              providerType: provider.providerType as ProviderType,
            }))
          }
        />
      ))}

      <Text className="text-sm font-semibold text-[#263238] mt-5 mb-3">
        VERIFICATION CATEGORY
      </Text>

      {VERIFICATION_OPTIONS.map(option => (
        <SelectionCard
          key={option.id}
          title={option.title}
          description={option.description}
          selected={verification.verificationType === option.id}
          onPress={() =>
            setVerification(current => ({
              ...current,
              verificationType: option.id as VerificationType,
            }))
          }
        />
      ))}

      <Text className="text-xs text-[#849188] leading-5 mt-2">
        The available verification categories are those supported by the
        current API contract. There are no separate verification categories
        for recyclers, processors or waste producers in that contract.
      </Text>

      {!!error && (
        <Text className="text-sm text-red-600 mt-4">{error}</Text>
      )}
    </OnboardingScreen>
  );
}