import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function PageHeader({ title, subtitle, icon, action }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4"
    >
      <div className="flex min-w-0 items-start gap-2.5 sm:gap-3">
        {icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-soft text-white shadow-lg sm:h-12 sm:w-12 sm:rounded-2xl">
            {icon}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h1 className="break-anywhere font-display text-2xl font-semibold leading-tight text-rose-primary sm:text-3xl md:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 break-anywhere text-xs opacity-70 sm:text-sm">{subtitle}</p>
          )}
        </div>
      </div>
      {action && <div className="w-full shrink-0 sm:w-auto">{action}</div>}
    </motion.div>
  );
}
