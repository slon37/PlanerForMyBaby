import type { ReactNode } from 'react';

interface ChartBoxProps {
  children: ReactNode;
  className?: string;
  minHeight?: number;
}

/** Scroll-safe chart container for small phones */
export function ChartBox({ children, className = '', minHeight = 220 }: ChartBoxProps) {
  return (
    <div
      className={`chart-box w-full min-w-0 overflow-x-auto ${className}`}
      style={{ minHeight }}
    >
      <div className="h-full w-full min-w-[260px]">{children}</div>
    </div>
  );
}
