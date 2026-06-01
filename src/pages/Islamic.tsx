import { Moon, BookOpen, Target, Flame } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { ChartBox } from '../components/ui/ChartBox';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { todayKey } from '../utils/date';
import type { PrayerName } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const PRAYERS: { key: PrayerName; label: string }[] = [
  { key: 'fajr', label: 'Fajr' },
  { key: 'dhuhr', label: 'Dhuhr' },
  { key: 'asr', label: 'Asr' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isha', label: 'Isha' },
];

export function Islamic() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const islamic = data.islamic;
  const key = todayKey();

  const todayEntry = islamic.prayerHistory.find((d) => d.date === key);
  const prayers = todayEntry?.prayers ?? {
    fajr: false,
    dhuhr: false,
    asr: false,
    maghrib: false,
    isha: false,
  };

  const togglePrayer = (name: PrayerName) => {
    updateSection('islamic', (prev) => {
      const history = [...prev.prayerHistory];
      const idx = history.findIndex((d) => d.date === key);
      const base = idx >= 0 ? { ...history[idx] } : { date: key, prayers: { ...prayers } };
      base.prayers[name] = !base.prayers[name];
      if (idx >= 0) history[idx] = base;
      else history.push(base);
      return { ...prev, prayerHistory: history };
    });
  };

  const completed = Object.values(prayers).filter(Boolean).length;
  const pieData = [
    { name: t('done'), value: completed },
    { name: '—', value: 5 - completed },
  ];
  const isFriday = new Date().getDay() === 5;

  return (
    <div>
      <PageHeader
        title={t('islamicTitle')}
        subtitle={t('islamicSubtitle')}
        icon={<Moon className="h-6 w-6" />}
        action={
          <Button
            size="sm"
            variant={islamic.ramadanMode ? 'primary' : 'soft'}
            onClick={() =>
              updateSection('islamic', (p) => ({ ...p, ramadanMode: !p.ramadanMode }))
            }
          >
            {islamic.ramadanMode ? t('ramadanOn') : t('ramadanMode')}
          </Button>
        }
      />

      {isFriday && islamic.fridayReminder && (
        <GlassCard className="mb-5 border-rose-secondary/50 bg-rose-accent/20">
          <p className="text-center font-display text-lg text-rose-primary">{t('jummah')}</p>
        </GlassCard>
      )}

      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <h3 className="mb-4 font-display text-xl text-rose-primary">{t('dailyPrayers')}</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:grid-cols-5">
            {PRAYERS.map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => togglePrayer(p.key)}
                className={`rounded-2xl p-4 text-center transition-all ${
                  prayers[p.key]
                    ? 'gradient-primary text-white shadow-lg'
                    : 'bg-rose-accent/30 hover:bg-rose-accent/50'
                }`}
              >
                <span className="block text-sm font-medium">{p.label}</span>
                {prayers[p.key] && <span className="mt-1 text-xs">{t('done')}</span>}
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-2 text-center font-display text-lg text-rose-primary">{t('today')}</h3>
          <ChartBox minHeight={160}>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={pieData} innerRadius={45} outerRadius={65} dataKey="value">
                  <Cell fill="#D6336C" />
                  <Cell fill="#FFB6C1" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartBox>
          <p className="text-center text-sm">
            {completed}/5 {t('completed')}
          </p>
        </GlassCard>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <GlassCard>
          <h3 className="mb-3 flex items-center gap-2 font-display text-lg text-rose-primary">
            <BookOpen className="h-5 w-5" /> {t('quranReading')}
          </h3>
          <div className="flex items-center gap-4">
            <input
              type="number"
              min={0}
              value={islamic.quranPagesToday}
              onChange={(e) =>
                updateSection('islamic', (p) => ({
                  ...p,
                  quranPagesToday: +e.target.value,
                  quranTotalPages: p.quranTotalPages + (+e.target.value - p.quranPagesToday),
                }))
              }
              className="w-20 rounded-xl border border-rose-accent px-3 py-2 text-center"
            />
            <span className="text-sm">{t('pagesToday')}</span>
            <span className="ml-auto text-sm opacity-60">
              {t('total')}: {islamic.quranTotalPages}
            </span>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-3 flex items-center gap-2 font-display text-lg text-rose-primary">
            <Flame className="h-5 w-5" /> {t('streaks')}
          </h3>
          <div className="flex flex-wrap gap-3">
            {Object.entries(islamic.streaks).map(([k, v]) => (
              <div key={k} className="rounded-xl bg-rose-accent/30 px-4 py-2 capitalize">
                {k}: <strong>{v}</strong> {t('days')}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {islamic.dhikr.length > 0 && (
        <GlassCard className="mt-5">
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('dhikrChecklist')}</h3>
          <ul className="space-y-2">
            {islamic.dhikr.map((d) => (
              <li key={d.id}>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-rose-accent/20 px-4 py-2">
                  <input
                    type="checkbox"
                    checked={d.done}
                    onChange={() =>
                      updateSection('islamic', (p) => ({
                        ...p,
                        dhikr: p.dhikr.map((x) =>
                          x.id === d.id ? { ...x, done: !x.done } : x
                        ),
                      }))
                    }
                    className="h-4 w-4 accent-rose-primary"
                  />
                  <span className={d.done ? 'line-through opacity-60' : ''}>{d.label}</span>
                </label>
              </li>
            ))}
          </ul>
        </GlassCard>
      )}

      {islamic.memorization.length > 0 && (
        <GlassCard className="mt-5">
          <h3 className="mb-3 flex items-center gap-2 font-display text-lg text-rose-primary">
            <Target className="h-5 w-5" /> {t('memorization')}
          </h3>
          <div className="space-y-3">
            {islamic.memorization.map((m) => (
              <div key={m.surah}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{m.surah}</span>
                  <span>
                    {m.verses}/{m.target}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-rose-accent/40">
                  <div
                    className="h-full gradient-primary transition-all"
                    style={{ width: `${(m.verses / Math.max(m.target, 1)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
