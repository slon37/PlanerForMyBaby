import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  delay?: number;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = '',
  strong = false,
  delay = 0,
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className={`min-w-0 rounded-2xl p-4 sm:rounded-[24px] sm:p-5 ${strong ? 'glass-strong' : 'glass'} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
    >
      {children}
    </motion.div>
  );
}
