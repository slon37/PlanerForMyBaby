import { Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-accent/50 to-rose-secondary/30">
        <Sparkles className="h-8 w-8 text-rose-primary" />
      </div>
      <h3 className="font-display text-xl text-rose-primary">{title}</h3>
      {description && (
        <p className="mt-2 max-w-sm text-sm opacity-70">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
