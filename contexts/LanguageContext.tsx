import * as React from 'react';
// FIX: Import 'initialTranslations' as 'translations' to resolve the module export error.
import { initialTranslations as translations } from '../i18n/translations';

type Language = 'en' | 'ar';
type Direction = 'ltr' | 'rtl';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  dir: Direction;
}

const LanguageContext = React.createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = React.useState<Language>('en');

  // FIX: Explicitly type `dir` with `Direction` to resolve the type mismatch error.
  const dir = React.useMemo<Direction>(() => (language === 'ar' ? 'rtl' : 'ltr'), [language]);

  React.useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  const t = React.useCallback(
    (key: string): string => {
      return (translations[language] as any)[key] || key;
    },
    [language]
  );

  const value = { language, setLanguage, t, dir };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </Language-Context.Provider>
  );
};

export const useLanguage = () => {
  const context = React.useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};