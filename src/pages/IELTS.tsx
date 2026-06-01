import { BookOpen } from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';
import { GlassCard } from '../components/ui/GlassCard';
import { ChartBox } from '../components/ui/ChartBox';
import { PageHeader } from '../components/ui/PageHeader';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';

export function IELTS() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const { ielts } = data;

  const radarData = [
    { skill: 'Listening', score: ielts.listening, fullMark: 9 },
    { skill: 'Reading', score: ielts.reading, fullMark: 9 },
    { skill: 'Writing', score: ielts.writing, fullMark: 9 },
    { skill: 'Speaking', score: ielts.speaking, fullMark: 9 },
  ];

  const overall =
    (ielts.listening + ielts.reading + ielts.writing + ielts.speaking) / 4;

  const skills = [
    { key: 'listening' as const, label: 'Listening' },
    { key: 'reading' as const, label: 'Reading' },
    { key: 'writing' as const, label: 'Writing' },
    { key: 'speaking' as const, label: 'Speaking' },
  ];

  return (
    <div>
      <PageHeader
        title={t('ieltsTitle')}
        subtitle={`${t('targetBand')}: ${ielts.targetBand} | ${t('current')}: ${overall.toFixed(1)}`}
        icon={<BookOpen className="h-6 w-6" />}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-4 font-display text-xl text-rose-primary">{t('skillsOverview')}</h3>
          <ChartBox minHeight={220}>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#FFB6C1" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#D6336C', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 9]} tick={{ fill: '#D6336C' }} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#D6336C"
                  fill="#FF4081"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </ChartBox>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-4 font-display text-xl text-rose-primary">{t('skillScores')}</h3>
          <div className="space-y-4">
            {skills.map((s) => (
              <div key={s.key}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{s.label}</span>
                  <span className="font-medium text-rose-primary">{ielts[s.key]}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={9}
                  step={0.5}
                  value={ielts[s.key]}
                  onChange={(e) =>
                    updateSection('ielts', (p) => ({
                      ...p,
                      [s.key]: parseFloat(e.target.value),
                    }))
                  }
                  className="w-full accent-rose-primary"
                />
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm">
            {t('vocabulary')}: <strong>{ielts.vocabularyCount}</strong> {t('words')}
          </p>
          <p className="text-sm opacity-60">
            {t('studyHoursSaved')}: {data.statistics.ieltsStudyHours}h
          </p>
        </GlassCard>
      </div>

      {ielts.dailyGoals.length > 0 && (
        <GlassCard className="mt-5">
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('dailyEnglishGoals')}</h3>
          <ul className="space-y-2">
            {ielts.dailyGoals.map((g) => (
              <li key={g.id}>
                <label className="flex items-center gap-2 rounded-xl bg-rose-accent/20 px-3 py-2">
                  <input
                    type="checkbox"
                    checked={g.done}
                    onChange={() =>
                      updateSection('ielts', (p) => ({
                        ...p,
                        dailyGoals: p.dailyGoals.map((x) =>
                          x.id === g.id ? { ...x, done: !x.done } : x
                        ),
                      }))
                    }
                    className="accent-rose-primary"
                  />
                  <span className={g.done ? 'line-through opacity-50' : ''}>{g.text}</span>
                </label>
              </li>
            ))}
          </ul>
        </GlassCard>
      )}
    </div>
  );
}
