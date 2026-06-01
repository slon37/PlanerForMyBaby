import { FileText, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { GlassCard } from '../components/ui/GlassCard';
import { ChartBox } from '../components/ui/ChartBox';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';

export function MonthlyReview() {
  const { data } = usePlanner();
  const { t } = useI18n();
  const stats = data.statistics;

  const trendData = Object.entries(data.health.moodLog)
    .slice(-14)
    .map(([date, mood]) => ({ date: date.slice(5), mood }));

  return (
    <div>
      <PageHeader
        title={t('monthlyTitle')}
        subtitle={t('monthlySubtitle')}
        icon={<FileText className="h-6 w-6" />}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="IELTS" value={stats.ieltsStudyHours} icon={TrendingUp} />
        <StatCard label={t('quranPages')} value={stats.totalQuranPages} icon={FileText} delay={0.05} />
        <StatCard label={t('goalsDone')} value={stats.totalGoalsAchieved} icon={TrendingUp} delay={0.1} />
        <StatCard label={t('studyHours')} value={stats.totalStudyHours} icon={FileText} delay={0.15} />
      </div>

      <GlassCard className="mt-5">
        <h3 className="mb-4 font-display text-xl text-rose-primary">{t('moodTrend14')}</h3>
        <ChartBox minHeight={220}>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF4081" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#FFB6C1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#D6336C' }} />
              <YAxis domain={[1, 5]} tick={{ fontSize: 10, fill: '#D6336C' }} />
              <Tooltip />
              <Area type="monotone" dataKey="mood" stroke="#D6336C" fill="url(#moodGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartBox>
      </GlassCard>

      <GlassCard className="mt-5">
        <h3 className="mb-3 font-display text-xl text-rose-primary">{t('monthlySummary')}</h3>
        <ul className="space-y-2 text-sm">
          <li className="rounded-xl bg-rose-accent/20 px-4 py-2">
            {t('habitsCompletedLifetime')}: <strong>{stats.totalHabitsCompleted}</strong>
          </li>
          <li className="rounded-xl bg-rose-accent/20 px-4 py-2">
            {t('waterTracked')}: <strong>{stats.waterTotal}</strong>
          </li>
          <li className="rounded-xl bg-rose-accent/20 px-4 py-2">
            {t('exerciseTracked')}: <strong>{stats.exerciseTotal}</strong>
          </li>
          <li className="rounded-xl bg-rose-accent/20 px-4 py-2">
            {t('financeBalance')}: <strong>${data.finance.balance.toFixed(2)}</strong>
          </li>
        </ul>
      </GlassCard>
    </div>
  );
}
