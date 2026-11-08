import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';

import { resources, type AppLanguage } from './resources';

const deviceLanguage = getLocales()[0]?.languageCode;

const initialLanguage: AppLanguage =
  deviceLanguage === 'fr' ? 'fr' : 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: initialLanguage,
    fallbackLng: 'en',

    interpolation: {
      escapeValue: false,
    },

    defaultNS: 'translation',
    ns: ['translation'],

    returnNull: false,
  });

export default i18n;