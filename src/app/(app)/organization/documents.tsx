import React, { useState } from 'react';
import { View, Text, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { FileText, Trash2, Upload } from 'lucide-react-native';

import { OnboardingScreen } from '@/features/organization-onboarding/components/OnboardingScreen';
import { useOrganizationOnboarding } from '@/features/organization-onboarding/hooks/useOrganizationOnboarding';

export default function VerificationDocumentsScreen() {
  const router = useRouter();

  const {
    verification,
    setVerification,
  } = useOrganizationOnboarding();

  const [error, setError] = useState('');

  async function chooseDocuments() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        multiple: true,
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const files = result.assets.map(file => ({
        uri: file.uri,
        name: file.name,
        mimeType: file.mimeType ?? undefined,
      }));

      setVerification(current => ({
        ...current,
        documents: [...current.documents, ...files],
      }));

      setError('');
    } catch {
      Alert.alert(
        'Unable to select documents',
        'Please try again.',
      );
    }
  }

  function removeDocument(uri: string) {
    setVerification(current => ({
      ...current,
      documents: current.documents.filter(file => file.uri !== uri),
    }));
  }

  function continueNext() {
    if (verification.documents.length === 0) {
      setError('Select at least one supporting document.');
      return;
    }

    setError('');
    router.push('/(app)/organization/complete');
  }

  return (
    <OnboardingScreen
      title="Upload supporting documents"
      subtitle="Add the documents needed to support your verification request."
      step={5}
      onContinue={continueNext}
      continueLabel="Review and create organization"
    >
      <Pressable
        onPress={chooseDocuments}
        className="border-2 border-dashed border-[#B9C9B9] bg-white rounded-3xl p-7 items-center mb-5"
      >
        <View className="h-14 w-14 rounded-2xl bg-[#E8F5E9] items-center justify-center">
          <Upload size={25} color="#1B5E20" />
        </View>

        <Text className="font-bold text-[#263238] mt-4">
          Select documents
        </Text>

        <Text className="text-sm text-[#718078] text-center mt-2">
          PDF and image files are supported.
        </Text>

        <Text className="text-sm font-semibold text-[#1B5E20] mt-4">
          Browse files
        </Text>
      </Pressable>

      {verification.documents.map(file => (
        <View
          key={file.uri}
          className="flex-row items-center bg-white border border-[#E1E8E0] rounded-2xl p-4 mb-3"
        >
          <FileText size={22} color="#1B5E20" />

          <View className="flex-1 ml-3">
            <Text
              numberOfLines={1}
              className="text-sm font-semibold text-[#263238]"
            >
              {file.name}
            </Text>
            <Text className="text-xs text-[#849188] mt-1">
              {file.mimeType ?? 'Document'}
            </Text>
          </View>

          <Pressable
            onPress={() => removeDocument(file.uri)}
            hitSlop={10}
          >
            <Trash2 size={18} color="#C62828" />
          </Pressable>
        </View>
      ))}

      {!!error && (
        <Text className="text-sm text-red-600 mt-3">{error}</Text>
      )}

      <Text className="text-xs text-[#849188] leading-5 mt-4">
        Your selected files will be uploaded to the verification request
        when you submit the organization setup.
      </Text>
    </OnboardingScreen>
  );
}