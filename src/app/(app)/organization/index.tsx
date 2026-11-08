import React, { useRef, useState } from "react";
import { View, Text, Pressable, Modal, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { Check, ChevronDown } from "lucide-react-native";

import { OnboardingScreen } from "@/features/organization-onboarding/components/OnboardingScreen";
import { useOrganizationOnboarding } from "@/features/organization-onboarding/hooks/useOrganizationOnboarding";

import type { CountryOption } from "@/features/organization-onboarding/types/organization.types";
import { Field } from "@/components/ui/Field";
import AppBottomSheet, { BottomSheetRef } from "@/components/sheet/AppBottomSheet";

interface PickerProps<T> {
  label: string;
  placeholder: string;
  options: T[];
  selectedId?: string;
  getId: (item: T) => string;
  getLabel: (item: T) => string;
  onSelect: (item: T) => void;
}

function LookupPicker<T>({
  label,
  placeholder,
  options,
  selectedId,
  getId,
  getLabel,
  onSelect,
}: PickerProps<T>) {
  const sheetRef = useRef<BottomSheetRef>(null);

  const selected = options.find((item) => getId(item) === selectedId);

  const openPicker = () => {
    sheetRef.current?.present();
  };

  const closePicker = () => {
    sheetRef.current?.dismiss();
  };

  const handleSelect = (item: T) => {
    onSelect(item);
    closePicker();
  };

  return (
    <>
      <View className="mb-5">
        <Text className="text-sm font-semibold text-[#263238] mb-2">
          {label}
        </Text>

        <Pressable
          onPress={openPicker}
          accessibilityRole="button"
          className="h-14 px-4 bg-white border border-[#E0E7DF] rounded-2xl flex-row items-center justify-between"
        >
          <Text className={selected ? "text-[#263238]" : "text-[#9AA69D]"}>
            {selected ? getLabel(selected) : placeholder}
          </Text>

          <ChevronDown size={18} color="#718078" />
        </Pressable>
      </View>

      <AppBottomSheet ref={sheetRef} title={label}>
        {options.length === 0 ? (
          <Text className="text-sm text-[#718078] py-6">
            No options are currently available.
          </Text>
        ) : (
          options.map((item) => {
            const active = getId(item) === selectedId;

            return (
              <Pressable
                key={getId(item)}
                onPress={() => handleSelect(item)}
                className="py-4 border-b border-[#EEF1ED] flex-row items-center justify-between"
              >
                <Text
                  className={
                    active ? "text-[#1B5E20] font-semibold" : "text-[#263238]"
                  }
                >
                  {getLabel(item)}
                </Text>

                {active && <Check size={18} color="#1B5E20" />}
              </Pressable>
            );
          })
        )}
      </AppBottomSheet>
    </>
  );
}

export default function OrganizationDetailsScreen() {
  const router = useRouter();

  const { organization, setOrganization, countries } =
    useOrganizationOnboarding();

  const [error, setError] = useState("");

  function continueNext() {
    if (!organization.name.trim()) {
      setError("Enter your organization name.");
      return;
    }

    if (!organization.countryId) {
      setError("Select your organization country.");
      return;
    }

    setError("");
    router.push("/(app)/organization/services");
  }

  return (
    <OnboardingScreen
      title="Tell us about your organization"
      subtitle="Add the basic information that identifies your organization on Ndensi."
      step={1}
      onContinue={continueNext}
    >
      <View className="bg-[#E8F5E9] rounded-2xl p-4 mb-6">
        <Text className="font-semibold text-[#1B5E20]">
          Your organization account
        </Text>
        <Text className="text-sm text-[#45664A] leading-5 mt-1">
          Your personal Ndensi account will be the initial owner of this
          organization.
        </Text>
      </View>

      <Field
        label="Organization name"
        placeholder="e.g. Green Future Cooperative"
        value={organization.name}
        onChange={(value) =>
          setOrganization((current) => ({ ...current, name: value }))
        }
        autoCapitalize="words"
      />

      <Field
        label="Registration number"
        placeholder="Enter registration number"
        value={organization.registrationNumber}
        onChange={(value) =>
          setOrganization((current) => ({
            ...current,
            registrationNumber: value,
          }))
        }
        hint="Optional. You can provide this information later if needed."
      />

      <LookupPicker<CountryOption>
        label="Country"
        placeholder="Select country"
        options={countries}
        selectedId={organization.countryId}
        getId={(item) => item.id}
        getLabel={(item) => item.name}
        onSelect={(item) =>
          setOrganization((current) => ({
            ...current,
            countryId: item.id,
            locationId: undefined,
          }))
        }
      />

      {!!error && <Text className="text-sm text-red-600 mb-4">{error}</Text>}
    </OnboardingScreen>
  );
}
