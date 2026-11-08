import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';

import type { VerificationType } from '../types/auth.types';

import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { authApi } from '../api/auth.api';

export default function VerifyScreen() {
  const { t } = useTranslation();

  const params = useLocalSearchParams<{
    type: VerificationType;
    identifier: string;
    emailRequired?: string;
    email?: string;
  }>();

  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const [resending, setResending] = useState(false);

  const type = params.type;
  const identifier = params.identifier;

  const verify = async () => {
    setError('');

    if (!type || !identifier || code.length === 0) {
      setError(t('auth.enterVerificationCode'));
      return;
    }

    setBusy(true);

    try {
      await authApi.verify({
        type,
        identifier,
        code,
      });

      // If the phone was verified but email verification is
      // also required, move to the email verification step.
      if (type === 'PHONE' && params.emailRequired === 'true' && params.email) {
        await authApi.sendVerification({
          type: 'EMAIL',
          identifier: params.email,
        });

        router.replace({
          pathname: '/(auth)/verify',
          params: {
            type: 'EMAIL',
            identifier: params.email,
          },
        });

        return;
      }

      // Verification is complete, but registration did not
      // create an authenticated session.
      router.replace('/(auth)/login');
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t('auth.verificationFailed'),
      );
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    if (!type || !identifier) return;

    setResending(true);
    setError('');

    try {
      await authApi.resendVerification({
        type,
        identifier,
      });
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t('auth.resendFailed'),
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-paper"
      contentContainerClassName="px-5 pb-10 pt-8"
      keyboardShouldPersistTaps="handled"
    >
      <Text className="font-heading text-2xl font-semibold text-ink">
        {type === 'EMAIL'
          ? t('auth.verifyEmail')
          : t('auth.verifyPhone')}
      </Text>

      <Text className="mt-2 text-sm leading-6 text-mute">
        {t('auth.enterCodeSentTo')} {identifier}
      </Text>

      {error ? (
        <Text className="mt-4 text-sm text-bad">
          {error}
        </Text>
      ) : null}

      <View className="mt-6">
        <Field
          label={t('auth.verificationCode')}
          value={code}
          onChange={(value) =>
            setCode(value.replace(/\D/g, '').slice(0, 6))
          }
          keyboardType="number-pad"
          maxLength={6}
          placeholder="000000"
        />
      </View>

      <Button
        tone="waste"
        loading={busy}
        disabled={busy || code.length === 0}
        onClick={() => void verify()}
      >
        {t('auth.verify')}
      </Button>

      <View className="mt-4">
        <Button
          variant="ghost"
          loading={resending}
          disabled={resending}
          onClick={() => void resend()}
        >
          {t('auth.resendCode')}
        </Button>
      </View>
    </ScrollView>
  );
}