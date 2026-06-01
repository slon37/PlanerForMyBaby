import {
  LayoutDashboard,
  Moon,
  GraduationCap,
  BookOpen,
  CalendarDays,
  Heart,
  Sparkles,
  Activity,
  Smile,
  StickyNote,
  Target,
  Calendar,
  ShoppingBag,
  Wallet,
  Star,
  Settings,
  BarChart3,
  FileText,
} from 'lucide-react';
import type { TranslationKey } from '../i18n/translations';

export const navItems: {
  path: string;
  labelKey: TranslationKey;
  icon: typeof LayoutDashboard;
}[] = [
  { path: '/', labelKey: 'navDashboard', icon: LayoutDashboard },
  { path: '/islamic', labelKey: 'navIslamic', icon: Moon },
  { path: '/college', labelKey: 'navCollege', icon: GraduationCap },
  { path: '/ielts', labelKey: 'navIelts', icon: BookOpen },
  { path: '/daily', labelKey: 'navDaily', icon: CalendarDays },
  { path: '/habits', labelKey: 'navHabits', icon: Heart },
  { path: '/self-care', labelKey: 'navSelfCare', icon: Sparkles },
  { path: '/health', labelKey: 'navHealth', icon: Activity },
  { path: '/mood', labelKey: 'navMood', icon: Smile },
  { path: '/notes', labelKey: 'navNotes', icon: StickyNote },
  { path: '/goals', labelKey: 'navGoals', icon: Target },
  { path: '/calendar', labelKey: 'navCalendar', icon: Calendar },
  { path: '/organizer', labelKey: 'navOrganizer', icon: ShoppingBag },
  { path: '/finance', labelKey: 'navFinance', icon: Wallet },
  { path: '/motivation', labelKey: 'navMotivation', icon: Star },
  { path: '/weekly-review', labelKey: 'navWeeklyReview', icon: BarChart3 },
  { path: '/monthly-review', labelKey: 'navMonthlyReview', icon: FileText },
  { path: '/settings', labelKey: 'navSettings', icon: Settings },
];
