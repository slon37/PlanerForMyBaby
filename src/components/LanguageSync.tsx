import { useEffect } from 'react';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';

/** Keeps UI language in sync with saved planner settings */
export function LanguageSync() {
  const { data } = usePlanner();
  const { lang, setLang } = useI18n();

  useEffect(() => {
    const saved = data.settings.language;
    if (saved && saved !== lang) {
      setLang(saved);
    }
  }, [data.settings.language, lang, setLang]);

  return null;
}
