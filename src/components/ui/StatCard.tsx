import { GlassCard } from './GlassCard';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  delay?: number;
}

export function StatCard({ label, value, icon: Icon, delay = 0 }: StatCardProps) {
  return (
    <GlassCard delay={delay} className="flex items-center gap-3 sm:gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-accent/40 sm:h-11 sm:w-11">
        <Icon className="h-4 w-4 text-rose-primary sm:h-5 sm:w-5" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-[10px] uppercase tracking-wide opacity-60 sm:text-xs">{label}</p>
        <p className="font-display text-xl font-semibold text-rose-primary sm:text-2xl">{value}</p>
      </div>
    </GlassCard>
  );
}
