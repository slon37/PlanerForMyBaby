import { GraduationCap, Plus } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { uid } from '../utils/id';
import { useState } from 'react';

export function College() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const { college } = data;
  const [newTitle, setNewTitle] = useState('');
  const [subjectId, setSubjectId] = useState(college.subjects[0]?.id ?? '');

  const addAssignment = () => {
    if (!newTitle.trim() || !college.subjects.length) return;
    updateSection('college', (c) => ({
      ...c,
      assignments: [
        ...c.assignments,
        {
          id: uid(),
          subjectId: subjectId || c.subjects[0]?.id,
          title: newTitle,
          dueDate: new Date().toISOString().split('T')[0],
          done: false,
          type: 'homework',
        },
      ],
    }));
    setNewTitle('');
  };

  const pending = college.assignments.filter((a) => !a.done);

  return (
    <div>
      <PageHeader
        title={t('collegeTitle')}
        subtitle={college.semester || '—'}
        icon={<GraduationCap className="h-6 w-6" />}
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <h3 className="mb-4 font-display text-xl text-rose-primary">{t('subjects')}</h3>
          {college.subjects.length === 0 ? (
            <p className="text-sm opacity-60">—</p>
          ) : (
            <div className="form-row">
              {college.subjects.map((s) => (
                <span
                  key={s.id}
                  className="rounded-2xl px-4 py-2 text-sm font-medium text-white"
                  style={{ background: s.color }}
                >
                  {s.name}
                </span>
              ))}
            </div>
          )}
        </GlassCard>
        <GlassCard>
          <p className="text-sm opacity-60">{t('pending')}</p>
          <p className="font-display text-4xl text-rose-primary">{pending.length}</p>
        </GlassCard>
      </div>

      {college.subjects.length > 0 && (
        <GlassCard className="mt-5">
          <h3 className="mb-4 font-display text-xl text-rose-primary">{t('addAssignment')}</h3>
          <div className="form-row">
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="rounded-xl border border-rose-accent px-3 py-2"
            >
              {college.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="..."
              className="min-w-[200px] flex-1 rounded-xl border border-rose-accent px-4 py-2"
            />
            <Button onClick={addAssignment}>
              <Plus className="mr-1 inline h-4 w-4" /> {t('add')}
            </Button>
          </div>
        </GlassCard>
      )}

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('assignments')}</h3>
          <ul className="max-h-64 space-y-2 overflow-y-auto">
            {college.assignments.length === 0 ? (
              <p className="text-sm opacity-60">{t('noAssignments')}</p>
            ) : (
              college.assignments.map((a) => (
                <li key={a.id}>
                  <label className="flex items-center gap-2 rounded-xl bg-rose-accent/20 px-3 py-2">
                    <input
                      type="checkbox"
                      checked={a.done}
                      onChange={() =>
                        updateSection('college', (c) => ({
                          ...c,
                          assignments: c.assignments.map((x) =>
                            x.id === a.id ? { ...x, done: !x.done } : x
                          ),
                        }))
                      }
                      className="accent-rose-primary"
                    />
                    <span className={a.done ? 'line-through opacity-50' : ''}>{a.title}</span>
                  </label>
                </li>
              ))
            )}
          </ul>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('timetable')}</h3>
          {college.timetable.length === 0 ? (
            <p className="text-sm opacity-60">—</p>
          ) : (
            <ul className="space-y-2">
              {college.timetable.map((item, i) => (
                <li key={i} className="rounded-xl bg-rose-accent/20 px-3 py-2 text-sm">
                  <span className="font-medium">{item.day}</span> {item.time} — {item.subject}
                </li>
              ))}
            </ul>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
