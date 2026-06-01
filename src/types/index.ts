export type ThemeMode = 'light' | 'dark';
export type AppLanguage = 'en' | 'uz';

export type PrayerName = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface PrayerDay {
  date: string;
  prayers: Record<PrayerName, boolean>;
}

export interface IslamicState {
  prayerHistory: PrayerDay[];
  quranPagesToday: number;
  quranTotalPages: number;
  memorization: { surah: string; verses: number; target: number }[];
  islamicGoals: { id: string; title: string; done: boolean }[];
  dhikr: { id: string; label: string; done: boolean }[];
  ramadanMode: boolean;
  fridayReminder: boolean;
  streaks: Record<string, number>;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
}

export interface Assignment {
  id: string;
  subjectId: string;
  title: string;
  dueDate: string;
  done: boolean;
  type: 'homework' | 'assignment' | 'exam';
}

export interface CollegeState {
  subjects: Subject[];
  assignments: Assignment[];
  timetable: { day: string; time: string; subject: string; room: string }[];
  attendance: Record<string, number>;
  studySessions: { id: string; date: string; subject: string; duration: number }[];
  semester: string;
}

export interface IELTSState {
  targetBand: number;
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  vocabularyCount: number;
  dailyGoals: { id: string; text: string; done: boolean }[];
  mockExams: { id: string; date: string; overall: number; notes: string }[];
  studyMinutes: Record<string, number>;
}

export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  dueDate?: string;
  reminder?: string;
}

export interface ScheduleBlock {
  id: string;
  hour: number;
  title: string;
  category: string;
}

export interface DailyState {
  todos: TodoItem[];
  schedule: ScheduleBlock[];
  deadlines: { id: string; title: string; date: string }[];
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  streak: number;
  history: Record<string, boolean>;
  custom?: boolean;
}

export interface SelfCareState {
  morningRoutine: { id: string; label: string; done: boolean }[];
  eveningRoutine: { id: string; label: string; done: boolean }[];
  skincare: { id: string; label: string; done: boolean }[];
  hairCare: { id: string; label: string; done: boolean }[];
  checklist: { id: string; label: string; done: boolean }[];
  wellnessGoals: { id: string; title: string; progress: number }[];
  relaxation: { id: string; activity: string; date: string }[];
}

export interface HealthState {
  waterGlasses: Record<string, number>;
  sleepHours: Record<string, number>;
  exerciseMinutes: Record<string, number>;
  weightLog: { date: string; weight: number }[];
  moodLog: Record<string, number>;
  energyLog: Record<string, number>;
}

export interface MoodEntry {
  id: string;
  date: string;
  mood: number;
  emotions: string[];
  gratitude: string[];
  reflection: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: 'personal' | 'study' | 'quick' | 'favorite';
  createdAt: string;
  updatedAt: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  type: 'short' | 'long' | 'dream';
  progress: number;
  target: number;
  completed: boolean;
  badge?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'event' | 'birthday' | 'important';
  notes?: string;
}

export interface ShoppingItem {
  id: string;
  text: string;
  done: boolean;
  list: 'shopping' | 'wish';
}

export interface Contact {
  id: string;
  name: string;
  phone?: string;
  notes?: string;
}

export interface FinanceState {
  balance: number;
  expenses: { id: string; amount: number; category: string; date: string; note: string }[];
  savingsGoals: { id: string; title: string; target: number; current: number }[];
  budget: Record<string, number>;
}

export interface Notification {
  id: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlockedAt?: string;
}

export interface StatisticsSnapshot {
  totalPrayersCompleted: number;
  totalQuranPages: number;
  totalStudyHours: number;
  totalHabitsCompleted: number;
  totalGoalsAchieved: number;
  totalTodosCompleted: number;
  ieltsStudyHours: number;
  waterTotal: number;
  exerciseTotal: number;
  moodAverage: number;
  lastUpdated: string;
}

export interface PlannerSettings {
  userName: string;
  theme: ThemeMode;
  language: AppLanguage;
  ramadanMode: boolean;
  notificationsEnabled: boolean;
}

export interface PlannerData {
  version: number;
  settings: PlannerSettings;
  islamic: IslamicState;
  college: CollegeState;
  ielts: IELTSState;
  daily: DailyState;
  habits: Habit[];
  selfCare: SelfCareState;
  health: HealthState;
  moodJournal: MoodEntry[];
  notes: Note[];
  goals: Goal[];
  calendar: CalendarEvent[];
  shopping: ShoppingItem[];
  contacts: Contact[];
  finance: FinanceState;
  notifications: Notification[];
  achievements: Achievement[];
  statistics: StatisticsSnapshot;
  motivationBoard: string[];
  favoriteQuotes: string[];
}
