import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Search, Sun, Moon, LogOut, Menu } from 'lucide-react';
import { usePlanner } from '../../store/PlannerContext';
import { useAuth } from '../../auth/AuthContext';
import { useI18n } from '../../i18n/I18nContext';
import { useMobileNav } from './MobileNavContext';
import { formatDate, formatTime } from '../../utils/date';
import { useNavigate } from 'react-router-dom';

export function Header() {
  const { data, updateSection } = usePlanner();
  const { logout } = useAuth();
  const { t } = useI18n();
  const { openMenu } = useMobileNav();
  const [time, setTime] = useState(new Date());
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const unread = data.notifications.filter((n) => !n.read).length;

  const toggleTheme = () => {
    updateSection('settings', (s) => ({
      ...s,
      theme: s.theme === 'light' ? 'dark' : 'light',
    }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/notes?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="mb-4 flex flex-col gap-3 sm:mb-6 sm:gap-4">
      <div className="flex items-center justify-between gap-2 lg:hidden">
        <button
          type="button"
          onClick={openMenu}
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-2xl glass active:scale-95"
          aria-label={t('navMenu')}
        >
          <Menu className="h-5 w-5 text-rose-primary" />
        </button>
        <motion.div
          key={time.getMinutes()}
          className="min-w-0 flex-1 truncate rounded-2xl bg-rose-accent/30 px-3 py-2 text-center text-xs font-medium text-rose-primary sm:text-sm"
        >
          {formatTime(time)}
          <span className="mx-1.5 opacity-40">·</span>
          <span className="opacity-80">{formatDate(time).split(',')[0]}</span>
        </motion.div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-2xl bg-rose-accent/30 text-rose-primary active:bg-rose-accent/50"
            aria-label="Toggle theme"
          >
            {data.settings.theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={logout}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-2xl bg-rose-accent/30 text-rose-primary active:bg-rose-accent/50"
            aria-label={t('logout')}
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <form onSubmit={handleSearch} className="relative min-w-0 w-full sm:max-w-md sm:flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-primary/50 sm:left-4" />
          <input
            type="search"
            placeholder={t('searchPlaceholder')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full min-h-[44px] rounded-2xl border border-rose-accent/50 bg-white/60 py-2.5 pl-10 pr-4 text-base backdrop-blur-sm focus:border-rose-primary dark:bg-white/10 sm:pl-11 sm:text-sm"
          />
        </form>

        <div className="hidden items-center gap-2 lg:flex">
          <motion.div
            key={time.getSeconds()}
            className="rounded-2xl bg-rose-accent/30 px-4 py-2 text-sm"
          >
            <span className="font-medium text-rose-primary">{formatTime(time)}</span>
            <span className="mx-2 opacity-40">|</span>
            <span className="opacity-70">{formatDate(time).split(',')[0]}</span>
          </motion.div>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-2xl bg-rose-accent/30 text-rose-primary hover:bg-rose-accent/50"
            aria-label="Toggle theme"
          >
            {data.settings.theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            className="relative flex min-h-[44px] min-w-[44px] items-center justify-center rounded-2xl bg-rose-accent/30 text-rose-primary"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unread > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full gradient-primary text-[10px] text-white">
                {unread}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={logout}
            className="flex min-h-[44px] items-center gap-1 rounded-2xl bg-rose-accent/30 px-3 text-sm text-rose-primary hover:bg-rose-accent/50"
          >
            <LogOut className="h-4 w-4" />
            <span>{t('logout')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
