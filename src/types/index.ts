export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';
export type AppView = 'timer' | 'stats' | 'settings';

export interface TimerState {
  mode: TimerMode;
  remainingSeconds: number;
  totalSeconds: number;
  isRunning: boolean;
  completedPomodoros: number;
}

export type TimerAction =
  | { type: 'TICK' }
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'RESET'; totalSeconds: number }
  | { type: 'TRANSITION'; nextMode: TimerMode; nextCompleted: number; nextTotalSeconds: number };

export interface Settings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
}

export interface PomodoroRecord {
  date: string;
  timestamp: number;
  mode: TimerMode;
  durationMinutes: number;
}

export interface DailyStats {
  date: string;
  completedPomodoros: number;
  totalFocusMinutes: number;
}

export const DEFAULT_SETTINGS: Settings = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  soundEnabled: true,
  notificationsEnabled: true,
};
