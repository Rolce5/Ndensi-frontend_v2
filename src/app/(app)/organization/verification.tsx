import { useRouter } from "expo-router";
import { ShieldCheck } from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

import { markProfileSetupComplete } from "@/features/onboarding/utils/profile-setup";
import { OnboardingScreen } from "@/features/organization-onboarding/components/OnboardingScreen";
import { useOrganizationOnboarding } from "@/features/organization-onboarding/hooks/useOrganizationOnboarding";
import { useAuth } from "@/providers/AuthProvider";

export default function VerificationScreen() {
  const router = useRouter();
  const { organizationId } = useOrganizationOnboarding();
  const { user, refreshCurrentUser } = useAuth();
  const [finishing, setFinishing] = useState(false);
  const [error, setError] = useState("");

  function verifyNow() {
    router.replace("/(app)/organization/verification-details");
  }

  async function skipVerification() {
    if (finishing) return;

    if (!organizationId) {
      setError("Create your organization before finishing setup.");
      return;
    }

    setFinishing(true);
    setError("");

    try {
      await markProfileSetupComplete(user?.id, "ORGANIZATION");
      await refreshCurrentUser();
      router.replace("/(app)/permissions" as never);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Unable to finish organization setup.",
      );
      setFinishing(false);
    }
  }

  return (
    <OnboardingScreen
      title="Verify your provider profile"
      subtitle="Verification helps build trust between your organization and the Ndensi community."
      step={4}
      showBack
    >
      <View className="bg-white border border-[#E1E8E0] rounded-3xl p-5 mb-5">
        <View className="h-14 w-14 rounded-2xl bg-[#E8F5E9] items-center justify-center mb-4">
          <ShieldCheck size={28} color="#1B5E20" />
        </View>

        <Text className="text-lg font-bold text-[#263238]">
          Build customer confidence
        </Text>

        <Text className="text-sm leading-6 text-[#718078] mt-2">
          Submit the relevant information and documents for review. Your
          verification status can be tracked from your organization workspace.
        </Text>
      </View>

      <View className="gap-3">
        <Text
          onPress={verifyNow}
          className="text-center bg-[#1B5E20] text-white font-bold py-4 rounded-2xl overflow-hidden"
        >
          Start verification
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: finishing }}
          disabled={finishing}
          onPress={() => void skipVerification()}
          className="min-h-12 items-center justify-center"
        >
          {finishing ? (
            <ActivityIndicator />
          ) : (
            <Text className="text-center font-semibold text-[#1B5E20]">
              I’ll do this later
            </Text>
          )}
        </Pressable>
        {!!error && (
          <Text className="text-center text-sm text-red-600">{error}</Text>
        )}
      </View>
    </OnboardingScreen>
  );
}
