import { useState, useEffect, useCallback } from 'react';
import type { PomodoroRecord, DailyStats } from '../types';
import { dateKey, last7Days } from '../utils/format';

export function useStats() {
  const [records, setRecords] = useState<PomodoroRecord[]>([]);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = useCallback(() => {
    import('@tauri-apps/plugin-store').then(({ load }) => {
      load('.pomodoro-stats.dat', { autoSave: false, defaults: {} }).then((store) => {
        store.get<PomodoroRecord[]>('records').then((saved) => {
          setRecords(saved ?? []);
        });
      });
    });
  }, []);

  const getDailyStats = useCallback((date: string): DailyStats => {
    const today = records.filter((r) => r.date === date && r.mode === 'focus');
    return {
      date,
      completedPomodoros: today.length,
      totalFocusMinutes: today.reduce((sum, r) => sum + r.durationMinutes, 0),
    };
  }, [records]);

  const getWeeklyStats = useCallback((): DailyStats[] => {
    const days = last7Days();
    return days.map(getDailyStats);
  }, [getDailyStats]);

  const todayStats = getDailyStats(dateKey());

  return { records, todayStats, getWeeklyStats, reload: loadRecords };
}
