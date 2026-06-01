import { useI18n } from '../i18n/I18nContext';

export function useGreeting(): string {
  const { t } = useI18n();
  const hour = new Date().getHours();
  if (hour < 12) return t('goodMorning');
  if (hour < 17) return t('goodAfternoon');
  if (hour < 21) return t('goodEvening');
  return t('goodNight');
}
