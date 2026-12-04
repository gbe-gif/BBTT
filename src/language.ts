import { createContext, useContext } from 'react';

export type Language = 'ko' | 'en';
export const LanguageContext = createContext<Language>('ko');

export function useTranslation() {
  const language = useContext(LanguageContext);
  return (korean: string, english: string) => language === 'en' ? english : korean;
}
