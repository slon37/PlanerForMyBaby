import { CalendarDays, Plus } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { uid } from '../utils/id';
import { useState } from 'react';

export function Daily() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const { daily } = data;
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const addTodo = () => {
    if (!text.trim()) return;
    updateSection('daily', (d) => ({
      ...d,
      todos: [
        ...d.todos,
        { id: uid(), text, done: false, priority, category: 'general' },
      ],
    }));
    setText('');
  };

  const done = daily.todos.filter((item) => item.done).length;
  const pct = daily.todos.length ? Math.round((done / daily.todos.length) * 100) : 0;

  return (
    <div>
      <PageHeader
        title={t('dailyTitle')}
        subtitle={`${done}/${daily.todos.length} · ${pct}%`}
        icon={<CalendarDays className="h-6 w-6" />}
      />

      <GlassCard className="mb-5">
        <div className="form-row">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            placeholder={t('addTask')}
            className="min-w-[200px] flex-1 rounded-xl border border-rose-accent px-4 py-2"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as typeof priority)}
            className="rounded-xl border border-rose-accent px-3 py-2"
          >
            <option value="low">{t('priorityLow')}</option>
            <option value="medium">{t('priorityMedium')}</option>
            <option value="high">{t('priorityHigh')}</option>
          </select>
          <Button onClick={addTodo}>
            <Plus className="mr-1 inline h-4 w-4" /> {t('add')}
          </Button>
        </div>
      </GlassCard>

      <div className="grid gap-5 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('todoList')}</h3>
          <ul className="space-y-2">
            {daily.todos.map((item) => (
              <li key={item.id}>
                <label className="flex items-center gap-2 rounded-xl bg-rose-accent/20 px-3 py-2">
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() =>
                      updateSection('daily', (d) => ({
                        ...d,
                        todos: d.todos.map((x) =>
                          x.id === item.id ? { ...x, done: !x.done } : x
                        ),
                      }))
                    }
                    className="accent-rose-primary"
                  />
                  <span className={item.done ? 'line-through opacity-50' : ''}>{item.text}</span>
                </label>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('hourlySchedule')}</h3>
          <div className="max-h-80 space-y-1 overflow-y-auto">
            {daily.schedule.map((block) => (
              <div key={block.id} className="flex items-center gap-2 text-sm">
                <span className="w-14 shrink-0 font-medium text-rose-primary">
                  {block.hour}:00
                </span>
                <input
                  value={block.title}
                  onChange={(e) =>
                    updateSection('daily', (d) => ({
                      ...d,
                      schedule: d.schedule.map((s) =>
                        s.id === block.id ? { ...s, title: e.target.value } : s
                      ),
                    }))
                  }
                  placeholder={t('planHour')}
                  className="flex-1 rounded-lg border border-rose-accent/50 bg-white/50 px-2 py-1 dark:bg-white/5"
                />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
