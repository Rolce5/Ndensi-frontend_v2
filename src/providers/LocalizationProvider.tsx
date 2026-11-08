import React, {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import i18n from '@/localization/config';
import type { AppLanguage } from '@/localization/resources';

const LANGUAGE_KEY = 'ndensi_language';

type LocalizationContextValue = {
  language: AppLanguage;
  changeLanguage: (language: AppLanguage) => Promise<void>;
};

const LocalizationContext =
  createContext<LocalizationContextValue | undefined>(undefined);

export function LocalizationProvider({
  children,
}: PropsWithChildren) {
  const [language, setLanguage] = useState<AppLanguage>(
    (i18n.language === 'fr' ? 'fr' : 'en'),
  );

  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    async function initializeLanguage() {
      try {
        const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);

        if (savedLanguage === 'en' || savedLanguage === 'fr') {
          await i18n.changeLanguage(savedLanguage);
          setLanguage(savedLanguage);
        }
      } catch (error) {
        console.error('Failed to restore the saved app language:', error);
      } finally {
        setInitialized(true);
      }
    }

    initializeLanguage();
  }, []);

  const changeLanguage = useCallback(
    async (nextLanguage: AppLanguage) => {
      await i18n.changeLanguage(nextLanguage);
      setLanguage(nextLanguage);
      await AsyncStorage.setItem(LANGUAGE_KEY, nextLanguage);
    },
    [],
  );

  if (!initialized) {
    return null;
  }

  return (
    <LocalizationContext.Provider
      value={{ language, changeLanguage }}
    >
      {children}
    </LocalizationContext.Provider>
  );
}

export function useLocalization() {
  const context = useContext(LocalizationContext);

  if (!context) {
    throw new Error(
      'useLocalization must be used within LocalizationProvider.',
    );
  }

  return context;
}