export function todayKey(): string {
  return new Date().toISOString().split('T')[0];
}

export function formatDate(date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatTime(date: Date = new Date()): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  if (hour < 21) return 'Good Evening';
  return 'Good Night';
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getMonthDays(year: number, month: number): (Date | null)[] {
  const first = new Date(year, month, 1).getDay();
  const days = getDaysInMonth(year, month);
  const cells: (Date | null)[] = Array(first).fill(null);
  for (let d = 1; d <= days; d++) {
    cells.push(new Date(year, month, d));
  }
  return cells;
}

export function isSameDay(a: string, b: string): boolean {
  return a === b;
}

export function weekKey(date = new Date()): string {
  const start = new Date(date);
  start.setDate(date.getDate() - date.getDay());
  return start.toISOString().split('T')[0];
}
