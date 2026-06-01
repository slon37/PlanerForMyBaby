import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Flower2, X } from 'lucide-react';
import { navItems } from '../../config/navigation';
import { useI18n } from '../../i18n/I18nContext';
import { useMobileNav } from './MobileNavContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

export function Sidebar() {
  const { t } = useI18n();
  const { menuOpen, closeMenu } = useMobileNav();
  useBodyScrollLock(menuOpen);

  const NavContent = () => (
    <>
      <div className="mb-6 flex items-center gap-3 px-1 sm:mb-8 sm:px-2">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl gradient-primary shadow-lg sm:h-11 sm:w-11">
          <Flower2 className="h-5 w-5 text-white sm:h-6 sm:w-6" />
        </div>
        <div className="min-w-0">
          <h2 className="truncate font-display text-xl font-bold text-rose-primary sm:text-2xl">
            {t('appName')}
          </h2>
          <p className="truncate text-xs opacity-60">{t('appTagline')}</p>
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto overscroll-contain pr-1 sm:gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={closeMenu}
            className={({ isActive }) =>
              `flex min-h-[44px] items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all sm:px-4 ${
                isActive
                  ? 'gradient-primary text-white shadow-md'
                  : 'text-rose-primary/80 hover:bg-rose-accent/30 active:bg-rose-accent/40'
              }`
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            <span className="truncate">{t(item.labelKey)}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 flex-col p-4 lg:flex lg:w-72">
        <div className="glass-strong flex h-[calc(100dvh-2rem)] flex-col rounded-[28px] p-5">
          <NavContent />
        </div>
      </aside>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-rose-primary/25 backdrop-blur-sm lg:hidden"
              onClick={closeMenu}
              aria-hidden
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed left-0 top-0 z-[70] flex h-[100dvh] w-[min(100vw-2rem,20rem)] max-w-full flex-col glass-strong p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[env(safe-area-inset-bottom)] sm:w-80 lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <button
                type="button"
                className="mb-3 flex min-h-[44px] min-w-[44px] items-center justify-center self-end rounded-xl hover:bg-rose-accent/30 active:bg-rose-accent/50"
                onClick={closeMenu}
                aria-label="Close menu"
              >
                <X className="h-5 w-5 text-rose-primary" />
              </button>
              <NavContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
