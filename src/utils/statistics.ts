import type { PlannerData, StatisticsSnapshot } from '../types';
import { todayKey } from './date';

/** Recompute cumulative statistics from current data — persisted separately so history never resets */
export function computeStatistics(data: PlannerData): StatisticsSnapshot {
  const prayers = data.islamic.prayerHistory.reduce((sum, day) => {
    return sum + Object.values(day.prayers).filter(Boolean).length;
  }, 0);

  const habitsDone = data.habits.reduce((sum, h) => {
    return sum + Object.values(h.history).filter(Boolean).length;
  }, 0);

  const todosDone = data.daily.todos.filter((t) => t.done).length;
  const goalsDone = data.goals.filter((g) => g.completed).length;

  const ieltsMinutes = Object.values(data.ielts.studyMinutes).reduce((a, b) => a + b, 0);
  const studyHours =
    data.college.studySessions.reduce((s, x) => s + x.duration, 0) / 60 + ieltsMinutes / 60;

  const waterTotal = Object.values(data.health.waterGlasses).reduce((a, b) => a + b, 0);
  const exerciseTotal = Object.values(data.health.exerciseMinutes).reduce((a, b) => a + b, 0);

  const moodValues = Object.values(data.health.moodLog);
  const moodAverage =
    moodValues.length > 0
      ? moodValues.reduce((a, b) => a + b, 0) / moodValues.length
      : data.statistics.moodAverage;

  const prev = data.statistics;

  return {
    totalPrayersCompleted: Math.max(prev.totalPrayersCompleted, prayers),
    totalQuranPages: Math.max(prev.totalQuranPages, data.islamic.quranTotalPages),
    totalStudyHours: Math.max(prev.totalStudyHours, Math.round(studyHours * 10) / 10),
    totalHabitsCompleted: Math.max(prev.totalHabitsCompleted, habitsDone),
    totalGoalsAchieved: Math.max(prev.totalGoalsAchieved, goalsDone),
    totalTodosCompleted: Math.max(prev.totalTodosCompleted, todosDone),
    ieltsStudyHours: Math.max(prev.ieltsStudyHours, Math.round((ieltsMinutes / 60) * 10) / 10),
    waterTotal: Math.max(prev.waterTotal, waterTotal),
    exerciseTotal: Math.max(prev.exerciseTotal, exerciseTotal),
    moodAverage: Math.round(moodAverage * 10) / 10,
    lastUpdated: new Date().toISOString(),
  };
}

export function mergeStatistics(
  prev: StatisticsSnapshot,
  next: StatisticsSnapshot
): StatisticsSnapshot {
  return {
    totalPrayersCompleted: Math.max(prev.totalPrayersCompleted, next.totalPrayersCompleted),
    totalQuranPages: Math.max(prev.totalQuranPages, next.totalQuranPages),
    totalStudyHours: Math.max(prev.totalStudyHours, next.totalStudyHours),
    totalHabitsCompleted: Math.max(prev.totalHabitsCompleted, next.totalHabitsCompleted),
    totalGoalsAchieved: Math.max(prev.totalGoalsAchieved, next.totalGoalsAchieved),
    totalTodosCompleted: Math.max(prev.totalTodosCompleted, next.totalTodosCompleted),
    ieltsStudyHours: Math.max(prev.ieltsStudyHours, next.ieltsStudyHours),
    waterTotal: Math.max(prev.waterTotal, next.waterTotal),
    exerciseTotal: Math.max(prev.exerciseTotal, next.exerciseTotal),
    moodAverage: next.moodAverage || prev.moodAverage,
    lastUpdated: next.lastUpdated,
  };
}

export function getTodayPrayers(data: PlannerData) {
  const key = todayKey();
  return data.islamic.prayerHistory.find((d) => d.date === key)?.prayers ?? {
    fajr: false,
    dhuhr: false,
    asr: false,
    maghrib: false,
    isha: false,
  };
}
