import { useRouter } from "expo-router";
import { Building2, CheckCircle2, ShieldCheck } from "lucide-react-native";
import { useState } from "react";
import { Alert, Text, View } from "react-native";

import { markProfileSetupComplete } from "@/features/onboarding/utils/profile-setup";
import {
  createProviderVerification,
  uploadVerificationDocument,
} from "@/features/organization-onboarding/api/organization-onboarding.api";
import { OnboardingScreen } from "@/features/organization-onboarding/components/OnboardingScreen";
import { clearSavedOrganizationOnboarding } from "@/features/organization-onboarding/context/OrganizationOnboardingContext";
import { useOrganizationOnboarding } from "@/features/organization-onboarding/hooks/useOrganizationOnboarding";
import { useAuth } from "@/providers/AuthProvider";

export default function OrganizationCompleteScreen() {
  const router = useRouter();
  const {
    organization,
    organizationId,
    providers,
    createdProviderIds,
    verification,
    verificationId,
    setVerificationId,
    uploadedDocumentUris,
    markDocumentUploaded,
    reset,
  } = useOrganizationOnboarding();
  const { user, refreshCurrentUser } = useAuth();

  const [loading, setLoading] = useState(false);
  const [created, setCreated] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    if (loading || created) return;

    setLoading(true);
    setError("");

    try {
      if (!organizationId) {
        throw new Error(
          "Create your organization before submitting verification.",
        );
      }

      if (!verification.providerType || !verification.verificationType) {
        throw new Error("Select a provider profile and verification type.");
      }

      const providerId = createdProviderIds[verification.providerType];

      if (!providerId) {
        throw new Error("The selected provider profile could not be found.");
      }

      let requestId = verificationId;

      if (!requestId) {
        const request = await createProviderVerification(
          providerId,
          verification.verificationType,
        );
        requestId = request.id;
        setVerificationId(requestId);
      }

      for (const document of verification.documents) {
        if (uploadedDocumentUris.includes(document.uri)) continue;

        await uploadVerificationDocument(requestId, document);
        markDocumentUploaded(document.uri);
      }

      setCreated(true);
    } catch (caught) {
      const message =
        caught instanceof Error
          ? caught.message
          : "We could not complete your organization setup.";
      setError(message);
      Alert.alert(
        "Verification incomplete",
        `${message}\n\nYour organization and provider profiles are already saved. You can retry verification without recreating them.`,
      );
    } finally {
      setLoading(false);
    }
  }

  async function finish() {
    try {
      await markProfileSetupComplete(user?.id, "ORGANIZATION");
      await refreshCurrentUser();
      await clearSavedOrganizationOnboarding(user?.id);
      reset();
      router.replace("/(app)/permissions" as never);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Unable to refresh your account.",
      );
    }
  }

  if (created) {
    return (
      <OnboardingScreen
        title="Your organization is ready"
        subtitle="Your organization and provider profiles have been created."
        step={6}
        showBack={false}
      >
        <View className="items-center py-10">
          <View className="h-24 w-24 items-center justify-center rounded-full bg-[#E8F5E9]">
            <CheckCircle2 size={54} color="#1B5E20" />
          </View>
          <Text className="mt-6 text-xl font-bold text-[#263238]">
            Setup completed
          </Text>
          <Text className="mt-3 text-center text-sm leading-6 text-[#718078]">
            {organization.name} has been created on Ndensi. Your provider
            verification request is pending review.
          </Text>

          <View className="mt-6 w-full flex-row items-center rounded-2xl bg-[#E8F5E9] p-4">
            <ShieldCheck size={24} color="#1B5E20" />
            <View className="ml-3 flex-1">
              <Text className="font-semibold text-[#1B5E20]">
                Verification submitted
              </Text>
              <Text className="mt-1 text-xs text-[#45664A]">
                Your documents are pending review.
              </Text>
            </View>
          </View>

          {!!error && (
            <Text className="mt-4 text-sm text-red-600">{error}</Text>
          )}

          <Text
            onPress={() => void finish()}
            className="mt-8 w-full overflow-hidden rounded-2xl bg-[#1B5E20] py-4 text-center font-bold text-white"
          >
            Continue to Ndensi
          </Text>
        </View>
      </OnboardingScreen>
    );
  }

  return (
    <OnboardingScreen
      title="Review your organization"
      subtitle="Check your organization and provider profiles before submitting verification."
      step={6}
      onContinue={() => void submit()}
      continueLabel="Submit verification"
      loading={loading}
      disabled={loading}
    >
      <View className="mb-4 rounded-3xl border border-[#E1E8E0] bg-white p-5">
        <View className="mb-4 flex-row items-center">
          <View className="h-11 w-11 items-center justify-center rounded-xl bg-[#E8F5E9]">
            <Building2 size={22} color="#1B5E20" />
          </View>
          <View className="ml-3 flex-1">
            <Text className="text-xs text-[#849188]">ORGANIZATION</Text>
            <Text className="text-base font-bold text-[#263238]">
              {organization.name}
            </Text>
          </View>
        </View>

        <SummaryRow
          label="Registration number"
          value={organization.registrationNumber || "Not provided"}
        />
        <SummaryRow
          label="Provider profiles"
          value={providers.length.toString()}
        />
        <SummaryRow
          label="Verification profile"
          value={
            verification.providerType?.replaceAll("_", " ") ?? "Not selected"
          }
        />
      </View>

      <View className="mb-4 rounded-3xl border border-[#E1E8E0] bg-white p-5">
        <Text className="mb-3 font-bold text-[#263238]">Provider profiles</Text>
        {providers.map((provider) => (
          <View
            key={provider.providerType}
            className="border-b border-[#EEF1ED] py-3 last:border-b-0"
          >
            <Text className="font-semibold text-[#263238]">
              {provider.displayName}
            </Text>
            <Text className="mt-1 text-xs text-[#849188]">
              {provider.providerType.replaceAll("_", " ")}
            </Text>
          </View>
        ))}
      </View>

      <View className="mb-5 rounded-2xl bg-[#E8F5E9] p-4">
        <Text className="font-semibold text-[#1B5E20]">Verification</Text>
        <Text className="mt-1 text-sm leading-5 text-[#45664A]">
          Your verification request and supporting documents will be submitted.
        </Text>
      </View>

      {!!error && <Text className="mb-4 text-sm text-red-600">{error}</Text>}
    </OnboardingScreen>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row justify-between py-2">
      <Text className="text-sm text-[#849188]">{label}</Text>
      <Text className="text-sm font-semibold text-[#263238]">{value}</Text>
    </View>
  );
}
