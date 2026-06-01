import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { PlannerData } from '../types';
import { defaultData, STORAGE_KEY } from './defaultData';
import { computeStatistics, mergeStatistics } from '../utils/statistics';

type Updater<T> = T | ((prev: T) => T);

function deepMerge<T extends object>(base: T, patch: Partial<T>): T {
  const result = { ...base };
  for (const key of Object.keys(patch) as (keyof T)[]) {
    const val = patch[key];
    if (val !== undefined && val !== null && typeof val === 'object' && !Array.isArray(val)) {
      result[key] = deepMerge(
        (base[key] as object) ?? {},
        val as object
      ) as T[keyof T];
    } else if (val !== undefined) {
      result[key] = val as T[keyof T];
    }
  }
  return result;
}

function loadData(): PlannerData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData;
    const parsed = JSON.parse(raw) as PlannerData;
    const merged = deepMerge(defaultData, parsed);
    if (!merged.settings.language) {
      merged.settings.language = 'uz';
    }
    if (merged.statistics) {
      merged.statistics = mergeStatistics(
        defaultData.statistics,
        merged.statistics
      );
    }
    return merged;
  } catch {
    return defaultData;
  }
}

function saveData(data: PlannerData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save planner data', e);
  }
}

interface PlannerContextValue {
  data: PlannerData;
  setData: (updater: Updater<PlannerData>) => void;
  updateSection: <K extends keyof PlannerData>(
    key: K,
    updater: Updater<PlannerData[K]>
  ) => void;
  exportData: () => string;
  importData: (json: string) => boolean;
  resetData: () => void;
}

const PlannerContext = createContext<PlannerContextValue | null>(null);

export function PlannerProvider({ children }: { children: ReactNode }) {
  const [data, setDataState] = useState<PlannerData>(loadData);

  const persist = useCallback((next: PlannerData) => {
    const withStats = {
      ...next,
      statistics: mergeStatistics(
        next.statistics,
        computeStatistics(next)
      ),
    };
    saveData(withStats);
    return withStats;
  }, []);

  const setData = useCallback(
    (updater: Updater<PlannerData>) => {
      setDataState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        return persist(next);
      });
    },
    [persist]
  );

  const updateSection = useCallback(
    <K extends keyof PlannerData>(key: K, updater: Updater<PlannerData[K]>) => {
      setData((prev) => {
        const section =
          typeof updater === 'function'
            ? (updater as (p: PlannerData[K]) => PlannerData[K])(prev[key])
            : updater;
        return { ...prev, [key]: section };
      });
    },
    [setData]
  );

  useEffect(() => {
    document.body.classList.toggle('dark', data.settings.theme === 'dark');
  }, [data.settings.theme]);

  const exportData = useCallback(() => JSON.stringify(data, null, 2), [data]);

  const importData = useCallback(
    (json: string) => {
      try {
        const parsed = JSON.parse(json) as PlannerData;
        const merged = deepMerge(defaultData, parsed);
        merged.statistics = mergeStatistics(
          data.statistics,
          merged.statistics ?? computeStatistics(merged)
        );
        setDataState(persist(merged));
        return true;
      } catch {
        return false;
      }
    },
    [data.statistics, persist]
  );

  const resetData = useCallback(() => {
    setDataState(persist(defaultData));
  }, [persist]);

  const value = useMemo(
    () => ({ data, setData, updateSection, exportData, importData, resetData }),
    [data, setData, updateSection, exportData, importData, resetData]
  );

  return (
    <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>
  );
}

export function usePlanner() {
  const ctx = useContext(PlannerContext);
  if (!ctx) throw new Error('usePlanner must be used within PlannerProvider');
  return ctx;
}
