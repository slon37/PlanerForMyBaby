import { Smile, Plus } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { uid } from '../utils/id';
import { todayKey, getMonthDays } from '../utils/date';
import { useState } from 'react';

const MOODS = ['😢', '😐', '🙂', '😊', '🥰'];

export function Mood() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const [mood, setMood] = useState(4);
  const [reflection, setReflection] = useState('');
  const [gratitude, setGratitude] = useState('');
  const now = new Date();
  const days = getMonthDays(now.getFullYear(), now.getMonth());

  const saveEntry = () => {
    const key = todayKey();
    updateSection('moodJournal', (entries) => {
      const filtered = entries.filter((e) => e.date !== key);
      return [
        ...filtered,
        {
          id: uid(),
          date: key,
          mood,
          emotions: [],
          gratitude: gratitude ? [gratitude] : [],
          reflection,
        },
      ];
    });
    updateSection('health', (h) => ({
      ...h,
      moodLog: { ...h.moodLog, [key]: mood },
    }));
    setReflection('');
    setGratitude('');
  };

  const moodByDate = Object.fromEntries(data.moodJournal.map((e) => [e.date, e.mood]));

  return (
    <div>
      <PageHeader
        title={t('moodTitle')}
        subtitle={t('moodSubtitle')}
        icon={<Smile className="h-6 w-6" />}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('logToday')}</h3>
          <div className="mb-4 flex justify-center gap-3">
            {MOODS.map((emoji, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setMood(i + 1)}
                className={`text-3xl transition-transform ${
                  mood === i + 1 ? 'scale-125' : 'opacity-50 hover:opacity-80'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
          <input
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
            placeholder={t('gratitude')}
            className="mb-2 w-full rounded-xl border border-rose-accent px-4 py-2"
          />
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder={t('reflection')}
            rows={3}
            className="mb-3 w-full rounded-xl border border-rose-accent px-4 py-2"
          />
          <Button onClick={saveEntry}>
            <Plus className="mr-1 inline h-4 w-4" /> {t('saveEntry')}
          </Button>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('moodCalendar')}</h3>
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={`${d}-${i}`} className="font-medium opacity-50">
                {d}
              </span>
            ))}
            {days.map((d, i) => {
              if (!d) return <span key={`e-${i}`} />;
              const dateKey = d.toISOString().split('T')[0];
              const m = moodByDate[dateKey];
              return (
                <span
                  key={dateKey}
                  className="flex h-8 items-center justify-center rounded-lg bg-rose-accent/20 text-lg"
                >
                  {m ? MOODS[m - 1] : d.getDate()}
                </span>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {data.moodJournal.length > 0 && (
        <GlassCard className="mt-5">
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('recentEntries')}</h3>
          <ul className="space-y-2">
            {data.moodJournal.slice(-5).reverse().map((e) => (
              <li key={e.id} className="rounded-xl bg-rose-accent/20 px-4 py-3">
                <span className="text-2xl">{MOODS[e.mood - 1]}</span>
                <span className="ml-2 text-sm opacity-60">{e.date}</span>
                {e.reflection && <p className="mt-1 text-sm">{e.reflection}</p>}
              </li>
            ))}
          </ul>
        </GlassCard>
      )}
    </div>
  );
}
