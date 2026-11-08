import { useState } from 'react';
import { Alert, Pressable, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Icon } from '@/components/ui/Icon';
import type { AppLanguage } from '@/localization/resources';
import { useLocalization } from '@/providers/LocalizationProvider';

export function LangToggle() {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLocalization();
  const [isChanging, setIsChanging] = useState(false);

  const nextLanguage: AppLanguage = language === 'en' ? 'fr' : 'en';

  async function toggleLanguage() {
    if (isChanging) return;

    setIsChanging(true);

    try {
      await changeLanguage(nextLanguage);
    } catch (error) {
      Alert.alert(
        t('language.changeFailedTitle'),
        error instanceof Error
          ? error.message
          : t('language.changeFailedMessage'),
      );
    } finally {
      setIsChanging(false);
    }
  }

  return (
    <Pressable
      onPress={() => void toggleLanguage()}
      disabled={isChanging}
      accessibilityRole="button"
      accessibilityLabel={t('language.switchTo', {
        language: t(`language.names.${nextLanguage}`),
      })}
      accessibilityState={{ disabled: isChanging, busy: isChanging }}
      className="h-9 flex-row items-center gap-1.5 rounded-full border border-line bg-white px-3"
    >
      <Icon
        name="Languages"
        size={15}
        color="#12261c"
      />

      <Text className="text-xs font-bold text-ink">
        {language.toUpperCase()}
      </Text>
    </Pressable>
  );
}