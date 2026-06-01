import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flower2, Lock, Globe } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { useAuth } from '../auth/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import type { Lang } from '../i18n/translations';

export function Login() {
  const { login } = useAuth();
  const { t, lang, setLang } = useI18n();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = login(password, lang);
    if (!result.ok) {
      setError(t('wrongPassword'));
    }
  };

  return (
    <div className="flex min-h-[100dvh] items-center justify-center overflow-x-hidden bg-rose-blush px-3 py-6 sm:p-4">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-rose-accent/40 blur-3xl sm:-right-32 sm:-top-32 sm:h-96 sm:w-96" />
        <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-rose-secondary/30 blur-3xl sm:-bottom-32 sm:-left-32 sm:h-96 sm:w-96" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md min-w-0"
      >
        <div className="mb-6 flex flex-col items-center text-center sm:mb-8">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-3xl gradient-primary shadow-xl sm:mb-4 sm:h-16 sm:w-16">
            <Flower2 className="h-8 w-8 text-white sm:h-9 sm:w-9" />
          </div>
          <h1 className="font-display text-3xl font-bold text-rose-primary sm:text-4xl">{t('appName')}</h1>
          <p className="text-sm opacity-60">{t('appTagline')}</p>
        </div>

        <GlassCard strong>
          <h2 className="font-display text-xl text-rose-primary sm:text-2xl">{t('loginTitle')}</h2>
          <p className="mt-1 text-xs opacity-70 sm:text-sm">{t('loginSubtitle')}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Globe className="h-4 w-4 shrink-0 text-rose-primary" />
            <span className="text-sm">{t('language')}:</span>
            {(['uz', 'en'] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`min-h-[40px] rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                  lang === l
                    ? 'gradient-primary text-white'
                    : 'bg-rose-accent/30 text-rose-primary active:bg-rose-accent/50'
                }`}
              >
                {l === 'uz' ? t('uzbek') : t('english')}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 flex items-center gap-2 text-sm font-medium text-rose-primary">
                <Lock className="h-4 w-4" />
                {t('password')}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder={t('passwordPlaceholder')}
                className="w-full min-h-[48px] rounded-2xl border border-rose-accent/60 bg-white/70 px-4 py-3 backdrop-blur-sm focus:border-rose-primary focus:outline-none"
                autoComplete="current-password"
              />
            </div>

            {error && (
              <p className="break-anywhere rounded-xl bg-rose-primary/10 px-3 py-2 text-sm text-rose-primary">
                {error}
              </p>
            )}

            <p className="text-xs leading-relaxed opacity-50">{t('firstTimeHint')}</p>

            <Button type="submit" className="w-full" size="lg">
              {t('unlock')}
            </Button>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  );
}
