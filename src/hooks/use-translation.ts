// src/hooks/use-translation.ts
import { useState, useEffect } from 'react';
import { useSettings } from '@/contexts/settings-context';
import en from '@/locales/en.json';
import ms from '@/locales/ms.json';
import zh from '@/locales/zh.json';
import ta from '@/locales/ta.json';

const translations = { en, ms, zh, ta };

type TranslationKeys = keyof typeof en;

// Helper function to get a nested property from an object
const get = (obj: any, path: string) => {
  const keys = path.split('.');
  let result = obj;
  for (const key of keys) {
    if (result === undefined) return undefined;
    result = result[key];
  }
  return result;
}

export function useTranslation() {
  const { language } = useSettings();
  const [locale, setLocale] = useState(translations[language]);

  useEffect(() => {
    setLocale(translations[language]);
  }, [language]);

  const t = (key: string): string => {
    const value = get(locale, key);
    if (value === undefined) {
        console.warn(`Translation key not found: ${key}`);
        // Fallback to English
        const fallbackValue = get(translations.en, key);
        return fallbackValue || key;
    }
    return value;
  };

  return { t, language };
}
