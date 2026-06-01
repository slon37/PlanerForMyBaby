import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, Moon, Heart, Menu } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { useMobileNav } from './MobileNavContext';
import type { TranslationKey } from '../../i18n/translations';

const tabs: { path: string; labelKey: TranslationKey; icon: typeof LayoutDashboard }[] = [
  { path: '/', labelKey: 'navDashboard', icon: LayoutDashboard },
  { path: '/daily', labelKey: 'navDaily', icon: CalendarDays },
  { path: '/islamic', labelKey: 'navIslamic', icon: Moon },
  { path: '/habits', labelKey: 'navHabits', icon: Heart },
];

export function MobileBottomNav() {
  const { t } = useI18n();
  const { openMenu } = useMobileNav();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-rose-accent/40 glass-strong pb-[env(safe-area-inset-bottom)] lg:hidden"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1 pt-1">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            end={tab.path === '/'}
            className={({ isActive }) =>
              `flex min-h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[10px] font-medium transition-colors sm:text-xs ${
                isActive ? 'text-rose-primary' : 'text-rose-primary/55'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <tab.icon
                  className={`h-5 w-5 shrink-0 sm:h-[22px] sm:w-[22px] ${isActive ? 'text-rose-secondary' : ''}`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className="max-w-full truncate leading-tight">{t(tab.labelKey)}</span>
              </>
            )}
          </NavLink>
        ))}
        <button
          type="button"
          onClick={openMenu}
          className="flex min-h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[10px] font-medium text-rose-primary/55 sm:text-xs"
        >
          <Menu className="h-5 w-5 shrink-0 sm:h-[22px] sm:w-[22px]" />
          <span className="truncate">{t('navMenu')}</span>
        </button>
      </div>
    </nav>
  );
}
