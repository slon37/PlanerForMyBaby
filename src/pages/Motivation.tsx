import { Star, Plus } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { randomQuote } from '../utils/quotes';
import { useState } from 'react';

export function Motivation() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const [quote, setQuote] = useState(randomQuote());
  const [boardText, setBoardText] = useState('');

  const addToBoard = () => {
    if (!boardText.trim()) return;
    updateSection('motivationBoard', (b) => [...b, boardText]);
    setBoardText('');
  };

  return (
    <div>
      <PageHeader
        title={t('motivationTitle')}
        subtitle={t('motivationSubtitle')}
        icon={<Star className="h-6 w-6" />}
      />

      <GlassCard className="mb-5 text-center">
        <p className="font-display text-2xl italic text-rose-primary md:text-3xl">
          &ldquo;{quote}&rdquo;
        </p>
        <Button className="mt-4" variant="soft" onClick={() => setQuote(randomQuote())}>
          {t('newQuote')}
        </Button>
      </GlassCard>

      <div className="grid gap-5 md:grid-cols-2">
        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('motivationBoard')}</h3>
          <div className="mb-3 flex gap-2">
            <input
              value={boardText}
              onChange={(e) => setBoardText(e.target.value)}
              placeholder={t('addAffirmation')}
              className="flex-1 rounded-xl border border-rose-accent px-4 py-2"
            />
            <Button onClick={addToBoard}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="form-row sm:flex-nowrap">
            {data.motivationBoard.map((text, i) => (
              <span
                key={i}
                className="rounded-2xl gradient-blush px-4 py-2 text-sm font-medium text-rose-primary"
              >
                {text}
              </span>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('achievementGallery')}</h3>
          {data.achievements.length === 0 ? (
            <p className="text-sm opacity-60">—</p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {data.achievements.map((a) => (
                <div key={a.id} className="rounded-2xl bg-rose-accent/30 p-4 text-center">
                  <span className="text-2xl">🏆</span>
                  <p className="mt-2 text-sm font-medium text-rose-primary">{a.title}</p>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      <GlassCard className="mt-5">
        <h3 className="mb-3 font-display text-lg text-rose-primary">{t('successStats')}</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: t('navGoals'), value: data.statistics.totalGoalsAchieved },
            { label: t('habits'), value: data.statistics.totalHabitsCompleted },
            { label: t('prayers'), value: data.statistics.totalPrayersCompleted },
            { label: t('studyHours'), value: data.statistics.totalStudyHours },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-rose-accent/20 p-4 text-center">
              <p className="font-display text-2xl text-rose-primary">{s.value}</p>
              <p className="text-xs opacity-60">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs opacity-50">{t('statsPersist')}</p>
      </GlassCard>
    </div>
  );
}
