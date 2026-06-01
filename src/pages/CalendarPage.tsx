import { Calendar, Plus } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { getMonthDays } from '../utils/date';
import { uid } from '../utils/id';
import { useState } from 'react';

export function CalendarPage() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const [view, setView] = useState(new Date());
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<'event' | 'birthday' | 'important'>('event');

  const days = getMonthDays(view.getFullYear(), view.getMonth());
  const monthLabel = view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const eventsByDate = data.calendar.reduce<Record<string, typeof data.calendar>>(
    (acc, e) => {
      (acc[e.date] ??= []).push(e);
      return acc;
    },
    {}
  );

  const addEvent = () => {
    if (!title.trim()) return;
    updateSection('calendar', (c) => [...c, { id: uid(), title, date, type }]);
    setTitle('');
  };

  return (
    <div>
      <PageHeader
        title={t('calendarTitle')}
        subtitle={t('calendarSubtitle')}
        icon={<Calendar className="h-6 w-6" />}
      />

      <GlassCard className="mb-5">
        <div className="form-row">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t('eventTitle')}
            className="min-w-[160px] flex-1 rounded-xl border border-rose-accent px-4 py-2"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-rose-accent px-3 py-2"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as typeof type)}
            className="rounded-xl border border-rose-accent px-3 py-2"
          >
            <option value="event">{t('event')}</option>
            <option value="birthday">{t('birthday')}</option>
            <option value="important">{t('important')}</option>
          </select>
          <Button onClick={addEvent}>
            <Plus className="mr-1 inline h-4 w-4" /> {t('add')}
          </Button>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="mb-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1))}
            className="min-h-[44px] shrink-0 rounded-xl px-2 py-2 text-sm hover:bg-rose-accent/30 active:bg-rose-accent/40 sm:px-3"
          >
            {t('prev')}
          </button>
          <h3 className="min-w-0 flex-1 truncate text-center font-display text-base text-rose-primary sm:text-xl">
            {monthLabel}
          </h3>
          <button
            type="button"
            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1))}
            className="min-h-[44px] shrink-0 rounded-xl px-2 py-2 text-sm hover:bg-rose-accent/30 active:bg-rose-accent/40 sm:px-3"
          >
            {t('next')}
          </button>
        </div>
        <div className="grid grid-cols-7 gap-0.5 text-center text-[10px] sm:gap-1 sm:text-xs">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <span key={`${d}-${i}`} className="py-1 font-medium opacity-50 sm:py-2">
              <span className="hidden sm:inline">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i]}</span>
              <span className="sm:hidden">{d}</span>
            </span>
          ))}
          {days.map((d, i) => {
            if (!d) return <span key={`e-${i}`} />;
            const dateKey = d.toISOString().split('T')[0];
            const evts = eventsByDate[dateKey] ?? [];
            const isToday = dateKey === new Date().toISOString().split('T')[0];
            return (
              <div
                key={dateKey}
                className={`min-h-[3.25rem] rounded-lg p-0.5 text-left sm:min-h-16 sm:rounded-xl sm:p-1 ${
                  isToday ? 'ring-1 ring-rose-primary bg-rose-accent/30 sm:ring-2' : 'bg-rose-accent/10'
                }`}
              >
                <span className="text-[11px] font-medium sm:text-sm">{d.getDate()}</span>
                {evts.slice(0, 1).map((e) => (
                  <p key={e.id} className="hidden truncate text-[9px] text-rose-primary sm:block sm:text-[10px]">
                    {e.title}
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}
