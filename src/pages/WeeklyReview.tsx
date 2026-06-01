import { BarChart3 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { GlassCard } from '../components/ui/GlassCard';
import { ChartBox } from '../components/ui/ChartBox';
import { PageHeader } from '../components/ui/PageHeader';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';

export function WeeklyReview() {
  const { data } = usePlanner();
  const { t } = useI18n();
  const stats = data.statistics;

  const weekData = [
    { name: t('navDaily'), value: stats.totalTodosCompleted },
    { name: t('habits'), value: stats.totalHabitsCompleted },
    { name: t('prayers'), value: stats.totalPrayersCompleted },
    { name: t('studyHours'), value: stats.totalStudyHours },
    { name: t('water'), value: stats.waterTotal },
    { name: t('exercise'), value: stats.exerciseTotal },
  ];
  const COLORS = ['#D6336C', '#FF4081', '#FFB6C1', '#E8D5F2', '#D6336C', '#FF4081'];

  const habitsThisWeek = data.habits.filter((h) => h.streak > 0).length;
  const goalsProgress =
    data.goals.reduce((s, g) => s + g.progress, 0) / Math.max(data.goals.length, 1);

  return (
    <div>
      <PageHeader
        title={t('weeklyTitle')}
        subtitle={t('weeklySubtitle')}
        icon={<BarChart3 className="h-6 w-6" />}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <GlassCard>
          <p className="text-sm opacity-60">{t('activeHabits')}</p>
          <p className="font-display text-3xl text-rose-primary">{habitsThisWeek}</p>
        </GlassCard>
        <GlassCard delay={0.05}>
          <p className="text-sm opacity-60">{t('avgGoalProgress')}</p>
          <p className="font-display text-3xl text-rose-primary">{Math.round(goalsProgress)}%</p>
        </GlassCard>
        <GlassCard delay={0.1}>
          <p className="text-sm opacity-60">{t('avgMood')}</p>
          <p className="font-display text-3xl text-rose-primary">{stats.moodAverage}</p>
        </GlassCard>
      </div>

      <GlassCard className="mt-5">
        <h3 className="mb-4 font-display text-xl text-rose-primary">{t('cumulativeAnalytics')}</h3>
        <p className="mb-4 text-sm opacity-70">{t('analyticsPersist')}</p>
        <ChartBox minHeight={280}>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weekData} layout="vertical" margin={{ left: 4, right: 8 }}>
              <XAxis type="number" tick={{ fill: '#D6336C', fontSize: 10 }} />
              <YAxis
                dataKey="name"
                type="category"
                width={72}
                tick={{ fill: '#D6336C', fontSize: 9 }}
              />
              <Tooltip />
              <Bar dataKey="value" radius={[0, 12, 12, 0]}>
                {weekData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>
        <p className="mt-2 text-xs opacity-50">
          {t('lastUpdated')}: {new Date(stats.lastUpdated).toLocaleString()}
        </p>
      </GlassCard>
    </div>
  );
}
