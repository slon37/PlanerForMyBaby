import { ShoppingBag, Plus } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { usePlanner } from '../store/PlannerContext';
import { useI18n } from '../i18n/I18nContext';
import { uid } from '../utils/id';
import { useState } from 'react';

export function Organizer() {
  const { data, updateSection } = usePlanner();
  const { t } = useI18n();
  const [text, setText] = useState('');
  const [list, setList] = useState<'shopping' | 'wish'>('shopping');
  const [contactName, setContactName] = useState('');

  const shopping = data.shopping.filter((s) => s.list === 'shopping');
  const wish = data.shopping.filter((s) => s.list === 'wish');

  const addItem = () => {
    if (!text.trim()) return;
    updateSection('shopping', (s) => [...s, { id: uid(), text, done: false, list }]);
    setText('');
  };

  const addContact = () => {
    if (!contactName.trim()) return;
    updateSection('contacts', (c) => [...c, { id: uid(), name: contactName }]);
    setContactName('');
  };

  const ListSection = ({ title, items }: { title: string; items: typeof shopping }) => (
    <GlassCard>
      <h3 className="mb-3 font-display text-lg text-rose-primary">{title}</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <label className="flex items-center gap-2 rounded-xl bg-rose-accent/20 px-3 py-2">
              <input
                type="checkbox"
                checked={item.done}
                onChange={() =>
                  updateSection('shopping', (s) =>
                    s.map((x) => (x.id === item.id ? { ...x, done: !x.done } : x))
                  )
                }
                className="accent-rose-primary"
              />
              <span className={item.done ? 'line-through opacity-50' : ''}>{item.text}</span>
            </label>
          </li>
        ))}
      </ul>
    </GlassCard>
  );

  return (
    <div>
      <PageHeader
        title={t('organizerTitle')}
        subtitle={t('organizerSubtitle')}
        icon={<ShoppingBag className="h-6 w-6" />}
      />

      <GlassCard className="mb-5">
        <div className="form-row">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t('addItem')}
            className="min-w-[160px] flex-1 rounded-xl border border-rose-accent px-4 py-2"
          />
          <select
            value={list}
            onChange={(e) => setList(e.target.value as typeof list)}
            className="rounded-xl border border-rose-accent px-3 py-2"
          >
            <option value="shopping">{t('shoppingList')}</option>
            <option value="wish">{t('wishList')}</option>
          </select>
          <Button onClick={addItem}>
            <Plus className="mr-1 inline h-4 w-4" /> {t('add')}
          </Button>
        </div>
      </GlassCard>

      <div className="grid gap-5 md:grid-cols-2">
        <ListSection title={t('shoppingList')} items={shopping} />
        <ListSection title={t('wishList')} items={wish} />
      </div>

      <GlassCard className="mt-5">
        <h3 className="mb-3 font-display text-lg text-rose-primary">{t('contacts')}</h3>
        <div className="mb-3 flex gap-2">
          <input
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder={t('contactName')}
            className="flex-1 rounded-xl border border-rose-accent px-4 py-2"
          />
          <Button onClick={addContact}>{t('add')}</Button>
        </div>
        <ul className="space-y-2">
          {data.contacts.map((c) => (
            <li key={c.id} className="rounded-xl bg-rose-accent/20 px-4 py-2">
              {c.name}
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}
