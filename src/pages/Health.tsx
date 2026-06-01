import { Activity, Droplets, Moon, Dumbbell } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { GlassCard } from '../components/ui/GlassCard';
import { ChartBox } from '../components/ui/ChartBox';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { todayKey } from '../utils/date';

export function Health() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const key = todayKey();
  const { health } = data;
  const stats = data.statistics;

  const water = health.waterGlasses[key] ?? 0;
  const sleep = health.sleepHours[key] ?? 0;
  const exercise = health.exerciseMinutes[key] ?? 0;
  const mood = health.moodLog[key] ?? 3;
  const energy = health.energyLog[key] ?? 3;

  const chartData = Object.entries(health.moodLog)
    .slice(-7)
    .map(([date, value]) => ({ date: date.slice(5), mood: value }));

  const setToday = (field: 'waterGlasses' | 'sleepHours' | 'exerciseMinutes', val: number) => {
    updateSection('health', (h) => ({
      ...h,
      [field]: { ...h[field], [key]: val },
    }));
  };

  return (
    <div>
      <PageHeader
        title={t('healthTitle')}
        subtitle={t('healthSubtitle')}
        icon={<Activity className="h-6 w-6" />}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={t('totalWater')} value={`${stats.waterTotal} ${t('glasses')}`} icon={Droplets} />
        <StatCard label={t('exerciseTotal')} value={`${stats.exerciseTotal} ${t('min')}`} icon={Dumbbell} />
        <StatCard label={t('avgMood')} value={stats.moodAverage} icon={Moon} delay={0.05} />
        <StatCard label={t('savedForever')} value="✓" icon={Activity} delay={0.1} />
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('today')}</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm">{t('water')} ({water}/8)</label>
              <input
                type="range"
                min={0}
                max={12}
                value={water}
                onChange={(e) => setToday('waterGlasses', +e.target.value)}
                className="mt-1 w-full accent-rose-primary"
              />
            </div>
            <div>
              <label className="text-sm">{t('sleep')} ({sleep}h)</label>
              <input
                type="range"
                min={0}
                max={12}
                step={0.5}
                value={sleep}
                onChange={(e) => setToday('sleepHours', +e.target.value)}
                className="mt-1 w-full accent-rose-primary"
              />
            </div>
            <div>
              <label className="text-sm">{t('exercise')} ({exercise} {t('min')})</label>
              <input
                type="range"
                min={0}
                max={120}
                step={5}
                value={exercise}
                onChange={(e) => setToday('exerciseMinutes', +e.target.value)}
                className="mt-1 w-full accent-rose-primary"
              />
            </div>
            <div>
              <label className="text-sm">{t('moodLabel')}</label>
              <input
                type="range"
                min={1}
                max={5}
                value={mood}
                onChange={(e) =>
                  updateSection('health', (h) => ({
                    ...h,
                    moodLog: { ...h.moodLog, [key]: +e.target.value },
                  }))
                }
                className="mt-1 w-full accent-rose-primary"
              />
            </div>
            <div>
              <label className="text-sm">{t('energy')}</label>
              <input
                type="range"
                min={1}
                max={5}
                value={energy}
                onChange={(e) =>
                  updateSection('health', (h) => ({
                    ...h,
                    energyLog: { ...h.energyLog, [key]: +e.target.value },
                  }))
                }
                className="mt-1 w-full accent-rose-primary"
              />
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('moodTrend')}</h3>
          <ChartBox minHeight={180}>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={chartData}>
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#D6336C' }} />
                <YAxis domain={[1, 5]} tick={{ fontSize: 10, fill: '#D6336C' }} />
                <Tooltip />
                <Line type="monotone" dataKey="mood" stroke="#D6336C" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          </ChartBox>
        </GlassCard>
      </div>
    </div>
  );
}
