import { createContext, useContext, useReducer, useCallback, useRef, type ReactNode } from 'react';
import type { TimerState, TimerAction, TimerMode, PomodoroRecord } from '../types';
import { useSettingsContext } from './SettingsContext';
import { playBeep } from '../utils/sound';
import { dateKey } from '../utils/format';

function getSeconds(mode: TimerMode, focus: number, short: number, long: number): number {
  switch (mode) {
    case 'focus': return focus * 60;
    case 'shortBreak': return short * 60;
    case 'longBreak': return long * 60;
  }
}

function createInitialState(focus: number): TimerState {
  return {
    mode: 'focus',
    remainingSeconds: focus * 60,
    totalSeconds: focus * 60,
    isRunning: false,
    completedPomodoros: 0,
  };
}

function timerReducer(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case 'TICK':
      if (state.remainingSeconds <= 0) {
        return { ...state, isRunning: false };
      }
      return { ...state, remainingSeconds: state.remainingSeconds - 1 };
    case 'START':
      return { ...state, isRunning: true };
    case 'PAUSE':
      return { ...state, isRunning: false };
    case 'RESET':
      return { ...state, remainingSeconds: action.totalSeconds, totalSeconds: action.totalSeconds, isRunning: false };
    case 'TRANSITION':
      return {
        mode: action.nextMode,
        remainingSeconds: action.nextTotalSeconds,
        totalSeconds: action.nextTotalSeconds,
        isRunning: false,
        completedPomodoros: action.nextCompleted,
      };
    default:
      return state;
  }
}

interface TimerContextValue {
  state: TimerState;
  dispatch: React.Dispatch<TimerAction>;
  transitionToNext: () => void;
  resetTimer: () => void;
}

const TimerContext = createContext<TimerContextValue | null>(null);

export function TimerProvider({ children }: { children: ReactNode }) {
  const { settings } = useSettingsContext();
  const [state, dispatch] = useReducer(
    timerReducer,
    settings.focusDuration,
    createInitialState,
  );
  const stateRef = useRef(state);
  stateRef.current = state;

  const transitionToNext = useCallback(() => {
    const current = stateRef.current;

    // Determine next mode
    let nextMode: TimerMode;
    let nextCompleted: number;
    if (current.mode === 'focus') {
      nextCompleted = current.completedPomodoros + 1;
      nextMode = nextCompleted >= settings.longBreakInterval ? 'longBreak' : 'shortBreak';
    } else if (current.mode === 'longBreak') {
      nextCompleted = 0;
      nextMode = 'focus';
    } else {
      nextCompleted = current.completedPomodoros;
      nextMode = 'focus';
    }

    const nextTotalSeconds = getSeconds(nextMode, settings.focusDuration, settings.shortBreakDuration, settings.longBreakDuration);

    // Side effects: sound, notification, stats
    if (settings.soundEnabled) {
      if (current.mode === 'focus') {
        playBeep(880, 200, 4);
      } else {
        playBeep(660, 150, 2);
      }
    }

    if (settings.notificationsEnabled) {
      const title = current.mode === 'focus' ? 'Focus Complete!' : 'Break Over!';
      const body = current.mode === 'focus'
        ? `Time for a ${nextMode === 'longBreak' ? 'long' : 'short'} break.`
        : 'Time to focus!';
      import('@tauri-apps/plugin-notification').then(({ sendNotification }) => {
        sendNotification({ title, body });
      });
    }

    if (current.mode === 'focus') {
      import('@tauri-apps/plugin-store').then(({ load }) => {
        load('.pomodoro-stats.dat', { autoSave: false, defaults: {} }).then((store) => {
          store.get<PomodoroRecord[]>('records').then((records) => {
            const arr = records ?? [];
            arr.push({
              date: dateKey(),
              timestamp: Date.now(),
              mode: 'focus',
              durationMinutes: Math.round(current.totalSeconds / 60),
            });
            store.set('records', arr);
            store.save();
          });
        });
      });
    }

    dispatch({ type: 'TRANSITION', nextMode, nextCompleted, nextTotalSeconds });
  }, [settings]);

  const resetTimer = useCallback(() => {
    const totalSeconds = getSeconds(
      stateRef.current.mode,
      settings.focusDuration,
      settings.shortBreakDuration,
      settings.longBreakDuration,
    );
    dispatch({ type: 'RESET', totalSeconds });
  }, [settings]);

  return (
    <TimerContext.Provider value={{ state, dispatch, transitionToNext, resetTimer }}>
      {children}
    </TimerContext.Provider>
  );
}

export function useTimerContext() {
  const ctx = useContext(TimerContext);
  if (!ctx) throw new Error('useTimerContext must be inside TimerProvider');
  return ctx;
}
