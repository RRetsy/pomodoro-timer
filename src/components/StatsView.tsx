import { useState, useEffect } from 'react';
import type { DailyStats } from '../types';
import { useStats } from '../hooks/useStats';
import { dayLabel } from '../utils/format';

export default function StatsView() {
  const { todayStats, getWeeklyStats, reload } = useStats();
  const [weekly, setWeekly] = useState<DailyStats[]>([]);

  useEffect(() => {
    setWeekly(getWeeklyStats());
  }, [getWeeklyStats]);

  useEffect(() => {
    reload();
  }, [reload]);

  const maxPomos = weekly.reduce((max, d) => Math.max(max, d.completedPomodoros), 1);

  return (
    <div className="stats-view">
      <h2 className="view-title">STATISTICS</h2>

      <div className="stats-card">
        <h3>Today</h3>
        <div className="stats-row">
          <span className="stats-label">Pomodoros</span>
          <span className="stats-value">{todayStats.completedPomodoros}</span>
        </div>
        <div className="stats-row">
          <span className="stats-label">Focus Time</span>
          <span className="stats-value">{todayStats.totalFocusMinutes} min</span>
        </div>
      </div>

      <div className="stats-card">
        <h3>This Week</h3>
        <div className="chart">
          {weekly.map((d) => (
            <div key={d.date} className="chart-bar-group">
              <span className="chart-value">{d.completedPomodoros}</span>
              <div
                className="chart-bar"
                style={{ height: `${(d.completedPomodoros / maxPomos) * 120}px` }}
              />
              <span className="chart-label">{dayLabel(d.date)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
