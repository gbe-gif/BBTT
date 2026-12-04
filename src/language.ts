import { createContext, useContext } from 'react';

export type Language = 'ko' | 'en' | 'ja';
export const LanguageContext = createContext<Language>('ko');

export function useTranslation() {
  const language = useContext(LanguageContext);
  return (korean: string, english: string, japanese: string) =>
    ({ ko: korean, en: english, ja: japanese })[language];
}
