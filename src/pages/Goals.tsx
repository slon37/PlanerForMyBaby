import { Target, Plus } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Confetti } from '../components/ui/Confetti';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { uid } from '../utils/id';
import { useState } from 'react';

export function Goals() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'short' | 'long' | 'dream'>('short');
  const [confetti, setConfetti] = useState(false);

  const addGoal = () => {
    if (!title.trim()) return;
    updateSection('goals', (g) => [
      ...g,
      {
        id: uid(),
        title,
        description: '',
        type,
        progress: 0,
        target: 100,
        completed: false,
      },
    ]);
    setTitle('');
  };

  const updateProgress = (id: string, progress: number) => {
    updateSection('goals', (goals) =>
      goals.map((g) => {
        if (g.id !== id) return g;
        const completed = progress >= 100;
        if (completed && !g.completed) setConfetti(true);
        return { ...g, progress, completed };
      })
    );
  };

  const sections = [
    { key: 'short' as const, labelKey: 'shortTerm' as const },
    { key: 'long' as const, labelKey: 'longTerm' as const },
    { key: 'dream' as const, labelKey: 'dreamBoard' as const },
  ];

  return (
    <div>
      <Confetti show={confetti} onDone={() => setConfetti(false)} />
      <PageHeader
        title={t('goalsTitle')}
        subtitle={t('goalsSubtitle')}
        icon={<Target className="h-6 w-6" />}
      />

      <GlassCard className="mb-5">
        <div className="form-row">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t('newGoal')}
            className="min-w-[200px] flex-1 rounded-xl border border-rose-accent px-4 py-2"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as typeof type)}
            className="rounded-xl border border-rose-accent px-3 py-2"
          >
            <option value="short">{t('shortTerm')}</option>
            <option value="long">{t('longTerm')}</option>
            <option value="dream">{t('dreamBoard')}</option>
          </select>
          <Button onClick={addGoal}>
            <Plus className="mr-1 inline h-4 w-4" /> {t('add')}
          </Button>
        </div>
      </GlassCard>

      {sections.map(({ key, labelKey }) => (
        <div key={key} className="mb-6">
          <h2 className="mb-3 font-display text-2xl text-rose-primary">{t(labelKey)}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {data.goals
              .filter((g) => g.type === key)
              .map((g) => (
                <GlassCard key={g.id}>
                  <h3 className="font-display text-lg text-rose-primary">{g.title}</h3>
                  {g.completed && (
                    <span className="mt-1 inline-block rounded-full gradient-primary px-2 py-0.5 text-xs text-white">
                      {t('achieved')}
                    </span>
                  )}
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={g.progress}
                    onChange={(e) => updateProgress(g.id, +e.target.value)}
                    className="mt-3 w-full accent-rose-primary"
                  />
                  <p className="text-right text-sm">{g.progress}%</p>
                </GlassCard>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
