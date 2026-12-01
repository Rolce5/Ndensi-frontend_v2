import { useState } from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';


import { Field } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { authApi } from '../api/auth.api';

export default function ForgotPasswordScreen() {
  const { t } = useTranslation();

  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!identifier.trim()) {
      setError(t('auth.identifierRequired'));
      return;
    }

    setError('');
    setBusy(true);

    try {
      await authApi.forgotPassword({
        identifier: identifier.trim(),
      });

      setSent(true);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t('auth.passwordResetRequestFailed'),
      );
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <View className="flex-1 items-center justify-center bg-paper px-5">
        <Text className="font-heading text-2xl font-semibold text-ink">
          {t('auth.checkYourMessages')}
        </Text>

        <Text className="mb-8 mt-3 text-center leading-6 text-mute">
          {t('auth.resetInstructions')}
        </Text>

        <Button
          tone="water"
          onPress={() => router.replace('/(auth)/login')}
        >
          {t('auth.backToLogin')}
        </Button>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-paper px-5 pt-8">
      <Text className="font-heading text-2xl font-semibold text-ink">
        {t('auth.resetPassword')}
      </Text>

      <Text className="mb-6 mt-2 leading-6 text-mute">
        {t('auth.resetPasswordDescription')}
      </Text>

      {error ? (
        <Text className="mb-3 text-sm text-bad">{error}</Text>
      ) : null}

      <Field
        label={t('auth.phoneOrEmail')}
        value={identifier}
        onChange={(value) => {
          setIdentifier(value);
          setError('');
        }}
        autoCapitalize="none"
      />

      <Button
        tone="water"
        loading={busy}
        disabled={busy}
        onPress={() => void submit()}
      >
        {t('auth.sendResetLink')}
      </Button>
    </View>
  );
}