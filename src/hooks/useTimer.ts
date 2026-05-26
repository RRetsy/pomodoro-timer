import { useEffect, useRef } from 'react';
import { useTimerContext } from '../context/TimerContext';

export function useTimer() {
  const { state, dispatch, transitionToNext, resetTimer } = useTimerContext();
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = window.setInterval(() => {
        dispatch({ type: 'TICK' });
      }, 1000);
    }
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [state.isRunning, dispatch]);

  useEffect(() => {
    if (state.remainingSeconds === 0 && !state.isRunning && state.totalSeconds > 0) {
      transitionToNext();
    }
  }, [state.remainingSeconds, state.isRunning, state.totalSeconds, transitionToNext]);

  return {
    state,
    start: () => dispatch({ type: 'START' }),
    pause: () => dispatch({ type: 'PAUSE' }),
    reset: resetTimer,
  };
}
