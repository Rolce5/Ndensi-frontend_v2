import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { PhoneField } from '@/components/ui/PhoneField';
import { AuthHeader } from '../components/AuthHeader';
import { useRegister } from '../hooks/useRegister';
import { authApi } from '../api/auth.api';

export default function RegisterScreen() {
  const { t } = useTranslation();
  const registerMutation = useRegister();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');

  const submit = async () => {
    setError('');

    if (!firstName.trim() || !lastName.trim()) {
      setError(t('auth.nameRequired'));
      return;
    }

    if (phone.replace(/\D/g, '').length < 8) {
      setError(t('auth.invalidPhone'));
      return;
    }

    if (password.length < 8) {
      setError(t('auth.passwordTooShort'));
      return;
    }

    try {
      const result = await registerMutation.mutateAsync({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone,
        ...(email.trim() ? { email: email.trim() } : {}),
        password,
      });

      if (result.phoneVerificationRequired) {
        await authApi.sendVerification({
          type: 'PHONE',
          identifier: phone,
        });

        router.replace({
          pathname: '/(auth)/verify',
          params: {
            type: 'PHONE',
            identifier: phone,
            userId: result.userId ?? '',
            emailRequired: result.emailVerificationRequired ? 'true' : 'false',
            email,
          },
        });

        return;
      }

      if (result.emailVerificationRequired && email.trim()) {
        await authApi.sendVerification({
          type: 'EMAIL',
          identifier: email.trim(),
        });

        router.replace({
          pathname: '/(auth)/verify',
          params: {
            type: 'EMAIL',
            identifier: email.trim(),
            userId: result.userId ?? '',
          },
        });

        return;
      }

      // Registration does not establish an authenticated session.
      router.replace('/(auth)/login');
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t('auth.registrationFailed'),
      );
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-paper"
      contentContainerClassName="px-5 pb-10 pt-6"
      keyboardShouldPersistTaps="handled"
    >
      <AuthHeader
        title={t('auth.createAccount')}
        subtitle={t('auth.registrationDescription')}
        onBackPress={() => router.back()}
      />

      {error ? (
        <Text className="mb-4 text-sm text-bad">
          {error}
        </Text>
      ) : null}

      <View className="gap-3">
        <Field
          label={t('auth.firstName')}
          value={firstName}
          onChange={setFirstName}
          required
        />

        <Field
          label={t('auth.lastName')}
          value={lastName}
          onChange={setLastName}
          required
        />

        <PhoneField
          label={t('auth.phoneNumber')}
          value={phone}
          onChange={setPhone}
        />

        <Field
          label={t('auth.emailOptional')}
          value={email}
          onChange={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Field
          label={t('auth.password')}
          value={password}
          onChange={setPassword}
          secureTextEntry
          required
        />
      </View>

      <View className="mt-6">
        <Button
          tone="waste"
          loading={registerMutation.isPending}
          disabled={registerMutation.isPending}
          onClick={() => void submit()}
        >
          {t('auth.createAccount')}
        </Button>
      </View>
    </ScrollView>
  );
}