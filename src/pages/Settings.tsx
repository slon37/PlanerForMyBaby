import { Settings as SettingsIcon, Download, Upload, Trash2 } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import type { Lang } from '../i18n/translations';
import { useRef } from 'react';
import { INIT_FLAG_KEY } from '../auth/constants';
import { STORAGE_KEY } from '../store/defaultData';

export function Settings() {
  const { data, updateSection, exportData, importData, resetData } = usePlanner();
  const { t, lang, setLang } = useI18n();
  const fileRef = useRef<HTMLInputElement>(null);

  const changeLanguage = (l: Lang) => {
    setLang(l);
    updateSection('settings', (s) => ({ ...s, language: l }));
  };

  const handleExport = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bloom-planner-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const ok = importData(reader.result);
        alert(ok ? t('importSuccess') : t('importFail'));
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm(t('resetConfirm'))) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(INIT_FLAG_KEY);
      resetData();
      window.location.reload();
    }
  };

  return (
    <div>
      <PageHeader
        title={t('settingsTitle')}
        subtitle={t('settingsSubtitle')}
        icon={<SettingsIcon className="h-6 w-6" />}
      />

      <GlassCard className="mb-5">
        <h3 className="mb-4 font-display text-lg text-rose-primary">{t('profile')}</h3>
        <label className="block text-sm opacity-70">{t('yourName')}</label>
        <input
          value={data.settings.userName}
          onChange={(e) =>
            updateSection('settings', (s) => ({ ...s, userName: e.target.value }))
          }
          className="mt-1 w-full max-w-md rounded-xl border border-rose-accent px-4 py-2"
        />
      </GlassCard>

      <GlassCard className="mb-5">
        <h3 className="mb-4 font-display text-lg text-rose-primary">{t('language')}</h3>
        <div className="flex gap-2">
          {(['uz', 'en'] as Lang[]).map((l) => (
            <Button
              key={l}
              variant={lang === l ? 'primary' : 'soft'}
              onClick={() => changeLanguage(l)}
            >
              {l === 'uz' ? t('uzbek') : t('english')}
            </Button>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mb-5">
        <h3 className="mb-4 font-display text-lg text-rose-primary">{t('appearance')}</h3>
        <div className="flex gap-2">
          <Button
            variant={data.settings.theme === 'light' ? 'primary' : 'soft'}
            onClick={() => updateSection('settings', (s) => ({ ...s, theme: 'light' }))}
          >
            {t('lightMode')}
          </Button>
          <Button
            variant={data.settings.theme === 'dark' ? 'primary' : 'soft'}
            onClick={() => updateSection('settings', (s) => ({ ...s, theme: 'dark' }))}
          >
            {t('darkMode')}
          </Button>
        </div>
      </GlassCard>

      <GlassCard className="mb-5">
        <h3 className="mb-4 font-display text-lg text-rose-primary">{t('dataStats')}</h3>
        <p className="mb-4 text-sm opacity-70">{t('dataPersistDesc')}</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button onClick={handleExport}>
            <Download className="mr-1 inline h-4 w-4" /> {t('exportData')}
          </Button>
          <Button variant="soft" onClick={() => fileRef.current?.click()}>
            <Upload className="mr-1 inline h-4 w-4" /> {t('importData')}
          </Button>
          <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
          <Button variant="ghost" onClick={handleReset}>
            <Trash2 className="mr-1 inline h-4 w-4" /> {t('reset')}
          </Button>
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="mb-2 font-display text-lg text-rose-primary">{t('storedStatistics')}</h3>
        <pre className="overflow-auto rounded-xl bg-rose-accent/20 p-4 text-xs">
          {JSON.stringify(data.statistics, null, 2)}
        </pre>
      </GlassCard>
    </div>
  );
}
