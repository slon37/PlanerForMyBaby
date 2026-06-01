import { StickyNote, Plus } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { uid } from '../utils/id';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export function Notes() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'personal' | 'study' | 'quick' | 'favorite'>('personal');
  const [filter, setFilter] = useState('');

  const searchTerm = (q || filter).toLowerCase();
  const notes = data.notes.filter(
    (n) =>
      !searchTerm ||
      n.title.toLowerCase().includes(searchTerm) ||
      n.content.toLowerCase().includes(searchTerm)
  );

  const addNote = () => {
    if (!title.trim()) return;
    const now = new Date().toISOString();
    updateSection('notes', (list) => [
      ...list,
      { id: uid(), title, content, category, createdAt: now, updatedAt: now },
    ]);
    setTitle('');
    setContent('');
  };

  const catLabel = {
    personal: t('personal'),
    study: t('study'),
    quick: t('quick'),
    favorite: t('favorite'),
  };

  return (
    <div>
      <PageHeader
        title={t('notesTitle')}
        subtitle={t('notesSubtitle')}
        icon={<StickyNote className="h-6 w-6" />}
      />

      <GlassCard className="mb-5">
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder={t('searchNotes')}
          className="mb-3 w-full rounded-xl border border-rose-accent px-4 py-2"
        />
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t('noteTitle')}
          className="mb-2 w-full rounded-xl border border-rose-accent px-4 py-2"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={t('noteContent')}
          rows={3}
          className="mb-2 w-full rounded-xl border border-rose-accent px-4 py-2"
        />
        <div className="form-row">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as typeof category)}
            className="rounded-xl border border-rose-accent px-3 py-2"
          >
            <option value="personal">{t('personal')}</option>
            <option value="study">{t('study')}</option>
            <option value="quick">{t('quick')}</option>
            <option value="favorite">{t('favorite')}</option>
          </select>
          <Button onClick={addNote}>
            <Plus className="mr-1 inline h-4 w-4" /> {t('saveNote')}
          </Button>
        </div>
      </GlassCard>

      {notes.length === 0 ? (
        <EmptyState title={t('noNotes')} description={t('noNotesDesc')} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((n) => (
            <GlassCard key={n.id}>
              <span className="rounded-full bg-rose-accent/40 px-2 py-0.5 text-[10px] uppercase">
                {catLabel[n.category]}
              </span>
              <h3 className="mt-2 font-display text-lg text-rose-primary">{n.title}</h3>
              <p className="mt-1 line-clamp-4 text-sm opacity-80">{n.content}</p>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
