import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

// import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { Radios } from '@/components/ui/Radios';
import { useLocalization } from '@/providers/LocalizationProvider';


export default function WelcomeScreen() {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLocalization();

  return (
    <View className="flex-1 bg-paper px-5 pb-6 pt-8">
      {/* Brand */}
      <View className="flex-row items-center gap-2">
        {/* <Logo size={32} /> */}

        <Text className="font-heading text-lg font-semibold text-ink">
          NDENSI
        </Text>
      </View>

      {/* Introduction */}
      <Text className="mt-10 font-heading text-3xl font-semibold leading-9 text-ink">
        {t('entry.headline')}
      </Text>

      <Text className="mt-3 text-base leading-6 text-mute">
        {t('entry.description')}
      </Text>

      {/* Language selection */}
      <Text className="mb-2 mt-10 text-sm font-semibold text-ink">
        {t('entry.chooseLanguage')}
      </Text>

      <Radios
        value={language}
        onChange={(value) => {
          void changeLanguage(value as 'en' | 'fr');
        }}
        tone="water"
        options={[
          {
            id: 'en',
            label: 'English',
            sub: 'Default language',
            icon: 'languages',
          },
          {
            id: 'fr',
            label: 'Français',
            sub: 'Langue française',
            icon: 'languages',
          },
        ]}
      />

      <View className="flex-1" />

      {/* Navigation */}
      <Button
        tone="waste"
        onClick={() => router.push('/onboarding')}
      >
        {t('entry.getStarted')}
      </Button>

      <View className="h-2" />

      <Button
        variant="secondary"
        onClick={() => router.replace('/(auth)/login')}
      >
        {t('entry.alreadyHaveAccount')}
      </Button>
    </View>
  );
}