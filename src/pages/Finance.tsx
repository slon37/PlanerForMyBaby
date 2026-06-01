import { Wallet, Plus } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { GlassCard } from '../components/ui/GlassCard';
import { ChartBox } from '../components/ui/ChartBox';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { uid } from '../utils/id';
import { useState } from 'react';

export function Finance() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const { finance } = data;
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');

  const budgetKeys = Object.keys(finance.budget);
  const activeCategory = category || budgetKeys[0] || 'other';

  const addExpense = () => {
    const val = parseFloat(amount);
    if (!val || val <= 0) return;
    const date = new Date().toISOString().split('T')[0];
    updateSection('finance', (f) => ({
      ...f,
      balance: f.balance - val,
      expenses: [
        ...f.expenses,
        { id: uid(), amount: val, category: activeCategory, date, note },
      ],
    }));
    setAmount('');
    setNote('');
  };

  const budgetData = Object.entries(finance.budget).map(([name, value]) => ({
    name,
    value,
  }));
  const COLORS = ['#D6336C', '#FF4081', '#FFB6C1', '#E8D5F2'];
  const totalExpenses = finance.expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div>
      <PageHeader
        title={t('financeTitle')}
        subtitle={t('financeSubtitle')}
        icon={<Wallet className="h-6 w-6" />}
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard>
          <p className="text-sm opacity-60">{t('balance')}</p>
          <p className="font-display text-4xl text-rose-primary">${finance.balance.toFixed(2)}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-sm opacity-60">{t('totalExpenses')}</p>
          <p className="font-display text-4xl text-rose-secondary">${totalExpenses.toFixed(2)}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-sm opacity-60">{t('savingsGoals')}</p>
          <p className="font-display text-4xl text-rose-primary">{finance.savingsGoals.length}</p>
        </GlassCard>
      </div>

      <GlassCard className="mt-5">
        <h3 className="mb-3 font-display text-lg text-rose-primary">{t('addExpense')}</h3>
        <div className="form-row">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder={t('amount')}
            className="w-28 rounded-xl border border-rose-accent px-3 py-2"
          />
          {budgetKeys.length > 0 && (
            <select
              value={activeCategory}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-rose-accent px-3 py-2"
            >
              {budgetKeys.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          )}
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t('note')}
            className="min-w-[120px] flex-1 rounded-xl border border-rose-accent px-3 py-2"
          />
          <Button onClick={addExpense}>
            <Plus className="mr-1 inline h-4 w-4" /> {t('add')}
          </Button>
        </div>
      </GlassCard>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {budgetData.length > 0 && (
          <GlassCard>
            <h3 className="mb-3 font-display text-lg text-rose-primary">{t('budget')}</h3>
            <ChartBox minHeight={180}>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={budgetData} dataKey="value" innerRadius={40} outerRadius={70}>
                    {budgetData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </ChartBox>
          </GlassCard>
        )}

        <GlassCard>
          <h3 className="mb-3 font-display text-lg text-rose-primary">{t('savingsGoals')}</h3>
          {finance.savingsGoals.length === 0 ? (
            <p className="text-sm opacity-60">—</p>
          ) : (
            <div className="space-y-4">
              {finance.savingsGoals.map((g) => (
                <div key={g.id}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{g.title}</span>
                    <span>
                      ${g.current} / ${g.target}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-rose-accent/40">
                    <div
                      className="h-full gradient-primary"
                      style={{ width: `${(g.current / Math.max(g.target, 1)) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
