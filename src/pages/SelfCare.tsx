import { Sparkles } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import type { TranslationKey } from '../i18n/translations';

function RoutineList({
  titleKey,
  items,
  onToggle,
  t,
}: {
  titleKey: TranslationKey;
  items: { id: string; label: string; done: boolean }[];
  onToggle: (id: string) => void;
  t: (key: TranslationKey) => string;
}) {
  if (items.length === 0) return null;
  return (
    <GlassCard>
      <h3 className="mb-3 font-display text-lg text-rose-primary">{t(titleKey)}</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <label className="flex items-center gap-2 rounded-xl bg-rose-accent/20 px-3 py-2">
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => onToggle(item.id)}
                className="accent-rose-primary"
              />
              <span className={item.done ? 'line-through opacity-50' : ''}>{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}

export function SelfCare() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const sc = data.selfCare;

  const toggle = (
    section: 'morningRoutine' | 'eveningRoutine' | 'skincare' | 'hairCare' | 'checklist',
    id: string
  ) => {
    updateSection('selfCare', (p) => ({
      ...p,
      [section]: p[section].map((x) => (x.id === id ? { ...x, done: !x.done } : x)),
    }));
  };

  return (
    <div>
      <PageHeader
        title={t('selfCareTitle')}
        subtitle={t('selfCareSubtitle')}
        icon={<Sparkles className="h-6 w-6" />}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <RoutineList
          titleKey="morningRoutine"
          items={sc.morningRoutine}
          onToggle={(id) => toggle('morningRoutine', id)}
          t={t}
        />
        <RoutineList
          titleKey="eveningRoutine"
          items={sc.eveningRoutine}
          onToggle={(id) => toggle('eveningRoutine', id)}
          t={t}
        />
        <RoutineList
          titleKey="skincare"
          items={sc.skincare}
          onToggle={(id) => toggle('skincare', id)}
          t={t}
        />
        <RoutineList
          titleKey="hairCare"
          items={sc.hairCare}
          onToggle={(id) => toggle('hairCare', id)}
          t={t}
        />
      </div>

      {sc.wellnessGoals.length > 0 && (
        <GlassCard className="mt-5">
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('wellnessGoals')}</h3>
          <div className="space-y-4">
            {sc.wellnessGoals.map((g) => (
              <div key={g.id}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{g.title}</span>
                  <span>{g.progress}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={g.progress}
                  onChange={(e) =>
                    updateSection('selfCare', (p) => ({
                      ...p,
                      wellnessGoals: p.wellnessGoals.map((x) =>
                        x.id === g.id ? { ...x, progress: +e.target.value } : x
                      ),
                    }))
                  }
                  className="w-full accent-rose-primary"
                />
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
