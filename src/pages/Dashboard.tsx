import {
  Sparkles,
  CheckCircle2,
  Calendar,
  Heart,
  TrendingUp,
  ListTodo,
} from 'lucide-react';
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
import { ProgressRing } from '../components/ui/ProgressRing';
import { PageHeader } from '../components/ui/PageHeader';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { useGreeting } from '../hooks/useGreeting';
import { dailyQuote } from '../utils/quotes';
import { getTodayPrayers } from '../utils/statistics';
import { todayKey } from '../utils/date';

export function Dashboard() {
  const { data } = usePlanner();
  const { t } = useI18n();
  const greeting = useGreeting();
  const name = data.settings.userName || (data.settings.language === 'uz' ? 'Goʻzalim' : 'Beautiful');
  const todos = data.daily.todos;
  const done = todos.filter((item) => item.done).length;
  const progress = todos.length ? Math.round((done / todos.length) * 100) : 0;
  const prayers = getTodayPrayers(data);
  const prayerCount = Object.values(prayers).filter(Boolean).length;
  const mood = data.health.moodLog[todayKey()] ?? 4;
  const stats = data.statistics;

  const chartData = [
    { name: t('prayers'), value: stats.totalPrayersCompleted },
    { name: t('habits'), value: stats.totalHabitsCompleted },
    { name: t('studyHours'), value: Math.round(stats.totalStudyHours) },
    { name: t('navGoals'), value: stats.totalGoalsAchieved },
  ];
  const COLORS = ['#D6336C', '#FF4081', '#FFB6C1', '#E8D5F2'];

  const priorities = todos.filter((item) => !item.done && item.priority === 'high').slice(0, 4);
  const events = data.calendar.filter((e) => e.date >= todayKey()).slice(0, 3);

  return (
    <div>
      <PageHeader
        title={`${greeting}, ${name}`}
        subtitle={t('dashboardSubtitle')}
        icon={<Sparkles className="h-6 w-6" />}
      />

      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2" delay={0.05}>
          <p className="font-display text-lg italic text-rose-primary/90">
            &ldquo;{dailyQuote()}&rdquo;
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            <div className="rounded-2xl bg-rose-accent/30 px-4 py-2 text-sm">
              <span className="font-medium text-rose-primary">{prayerCount}/5</span>{' '}
              {t('prayersToday')}
            </div>
            <div className="rounded-2xl bg-rose-accent/30 px-4 py-2 text-sm">
              {t('moodLabel')}: {'😊🥰😌😐😢'.charAt(Math.min(4, mood - 1))}
            </div>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col items-center" delay={0.1}>
          <p className="mb-2 text-sm font-medium text-rose-primary">{t('dailyProgress')}</p>
          <ProgressRing value={progress} label={t('today')} />
        </GlassCard>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-5 lg:grid-cols-4">
        {[
          { label: t('tasksDone'), value: stats.totalTodosCompleted, icon: CheckCircle2 },
          { label: t('prayers'), value: stats.totalPrayersCompleted, icon: Heart },
          { label: t('studyHours'), value: stats.totalStudyHours, icon: TrendingUp },
          { label: t('habits'), value: stats.totalHabitsCompleted, icon: ListTodo },
        ].map((s, i) => (
          <GlassCard key={s.label} delay={0.1 + i * 0.05} className="flex items-center gap-3">
            <s.icon className="h-8 w-8 text-rose-secondary" />
            <div>
              <p className="font-display text-2xl font-semibold text-rose-primary">{s.value}</p>
              <p className="text-xs opacity-60">{s.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <GlassCard delay={0.2}>
          <h3 className="mb-4 flex items-center gap-2 font-display text-xl text-rose-primary">
            <ListTodo className="h-5 w-5" /> {t('todayPriorities')}
          </h3>
          {priorities.length === 0 ? (
            <p className="text-sm opacity-60">{t('noPriorities')}</p>
          ) : (
            <ul className="space-y-2">
              {priorities.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-2 rounded-xl bg-rose-accent/20 px-3 py-2 text-sm"
                >
                  <span className="h-2 w-2 rounded-full bg-rose-primary" />
                  {item.text}
                </li>
              ))}
            </ul>
          )}
        </GlassCard>

        <GlassCard delay={0.25}>
          <h3 className="mb-4 flex items-center gap-2 font-display text-xl text-rose-primary">
            <Calendar className="h-5 w-5" /> {t('upcomingEvents')}
          </h3>
          {events.length === 0 ? (
            <p className="text-sm opacity-60">{t('noEvents')}</p>
          ) : (
            <ul className="space-y-2">
              {events.map((e) => (
                <li key={e.id} className="rounded-xl bg-rose-accent/20 px-3 py-2 text-sm">
                  <span className="font-medium">{e.title}</span>
                  <span className="ml-2 opacity-60">{e.date}</span>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>
      </div>

      <GlassCard className="mt-5" delay={0.3}>
        <h3 className="mb-4 font-display text-xl text-rose-primary">{t('lifetimeStats')}</h3>
        <p className="mb-4 text-xs opacity-60">{t('statsPersist')}</p>
        <ChartBox minHeight={200}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={{ fill: '#D6336C', fontSize: 12 }} />
              <YAxis tick={{ fill: '#D6336C', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: 16,
                  border: '1px solid #FFB6C1',
                  background: 'rgba(255,245,248,0.95)',
                }}
              />
              <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>
      </GlassCard>
    </div>
  );
}
