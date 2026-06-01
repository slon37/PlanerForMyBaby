import { Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MobileBottomNav } from './MobileBottomNav';
import { MobileNavProvider } from './MobileNavContext';

export function Layout() {
  const location = useLocation();

  return (
    <MobileNavProvider>
      <div className="min-h-[100dvh] overflow-x-hidden bg-rose-blush dark:bg-transparent">
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-rose-accent/30 blur-3xl sm:h-96 sm:w-96" />
          <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-rose-secondary/20 blur-3xl sm:h-96 sm:w-96" />
        </div>
        <div className="relative flex min-w-0">
          <Sidebar />
          <main className="flex min-w-0 flex-1 flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] lg:pb-6 lg:pt-6">
            <div className="mx-auto w-full max-w-[1600px] min-w-0 px-3 sm:px-4 md:px-5 lg:px-6">
              <Header />
              <AnimatePresence mode="wait">
                <motion.div
                  key={location.pathname}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="min-w-0"
                >
                  <Outlet />
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
        <MobileBottomNav />
      </div>
    </MobileNavProvider>
  );
}
