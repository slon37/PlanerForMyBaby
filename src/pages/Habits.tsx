import {
  Heart,
  Plus,
  Sunrise,
  Droplets,
  Book,
  BookOpen,
  Moon,
  GraduationCap,
  Dumbbell,
  Sparkles,
  Salad,
  Bed,
  Star,
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { todayKey } from '../utils/date';
import { uid } from '../utils/id';
import { useState } from 'react';

export function Habits() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const key = todayKey();
  const [newHabit, setNewHabit] = useState('');

  const toggle = (habitId: string) => {
    updateSection('habits', (habits) =>
      habits.map((h) => {
        if (h.id !== habitId) return h;
        const done = !h.history[key];
        const history = { ...h.history, [key]: done };
        let streak = h.streak;
        if (done) streak += 1;
        else streak = Math.max(0, streak - 1);
        return { ...h, history, streak };
      })
    );
  };

  const addCustom = () => {
    if (!newHabit.trim()) return;
    updateSection('habits', (h) => [
      ...h,
      { id: uid(), name: newHabit, icon: 'star', streak: 0, history: {}, custom: true },
    ]);
    setNewHabit('');
  };

  const iconMap: Record<string, typeof Star> = {
    sunrise: Sunrise,
    droplets: Droplets,
    book: Book,
    'book-open': BookOpen,
    moon: Moon,
    'graduation-cap': GraduationCap,
    dumbbell: Dumbbell,
    sparkles: Sparkles,
    salad: Salad,
    bed: Bed,
    star: Star,
  };

  return (
    <div>
      <PageHeader
        title={t('habitsTitle')}
        subtitle={t('habitsSubtitle')}
        icon={<Heart className="h-6 w-6" />}
      />

      <GlassCard className="mb-5">
        <div className="form-row">
          <input
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
            placeholder={t('customHabit')}
            className="flex-1 rounded-xl border border-rose-accent px-4 py-2"
          />
          <Button onClick={addCustom}>
            <Plus className="mr-1 inline h-4 w-4" /> {t('add')}
          </Button>
        </div>
      </GlassCard>

      {data.habits.length === 0 ? (
        <p className="text-center text-sm opacity-60">{t('customHabit')}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.habits.map((h, i) => {
            const done = !!h.history[key];
            const Icon = iconMap[h.icon] ?? Star;
            return (
              <GlassCard key={h.id} delay={i * 0.03}>
                <button
                  type="button"
                  onClick={() => toggle(h.id)}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          done ? 'gradient-primary text-white' : 'bg-rose-accent/40 text-rose-primary'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{h.name}</p>
                        <p className="text-xs text-rose-secondary">
                          {h.streak} {t('days')}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
