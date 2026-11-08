import React, { useState } from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';

import { OnboardingScreen } from '@/features/organization-onboarding/components/OnboardingScreen';
import { SelectionCard } from '@/features/organization-onboarding/components/SelectionCard';
import { ORGANIZATION_SERVICES } from '@/features/organization-onboarding/constants/organization-services';
import { useOrganizationOnboarding } from '@/features/organization-onboarding/hooks/useOrganizationOnboarding';
import { createOrganization } from '@/features/organization-onboarding/api/organization-onboarding.api';

export default function OrganizationServicesScreen() {
  const router = useRouter();
  const {
    organization,
    organizationId,
    setOrganizationId,
    services,
    toggleService,
  } = useOrganizationOnboarding();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function continueNext() {
    if (services.length === 0 || loading) return;

    setError('');
    setLoading(true);

    try {
      if (!organizationId) {
        const createdOrganization = await createOrganization({
          ...organization,
          services,
        });
        setOrganizationId(createdOrganization.id);
      }

      router.replace('/(app)/organization/providers');
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : 'Unable to create the organization.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <OnboardingScreen
      title="What does your organization do?"
      subtitle="Choose all the services your organization intends to provide through Ndensi."
      step={2}
      loading={loading}
      disabled={services.length === 0}
      onContinue={() => void continueNext()}
    >
      <Text className="text-sm font-semibold text-[#718078] mb-4">
        SELECT ORGANIZATION SERVICES
      </Text>

      {ORGANIZATION_SERVICES.map(service => (
        <SelectionCard
          key={service.id}
          title={service.title}
          description={service.description}
          selected={services.includes(service.id)}
          onPress={() => toggleService(service.id)}
        />
      ))}

      {!!error && (
        <Text className="mb-3 text-sm text-red-600">{error}</Text>
      )}

      <Text className="text-xs text-[#849188] leading-5 mt-3">
        These selections describe your organization's activities. You will
        create a separate provider profile for each selected service.
      </Text>
    </OnboardingScreen>
  );
}