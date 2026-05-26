import { useTimerContext } from '../context/TimerContext';
import { secondsToMMSS } from '../utils/format';

export default function TimerDisplay() {
  const { state } = useTimerContext();
  const progress = state.totalSeconds > 0
    ? ((state.totalSeconds - state.remainingSeconds) / state.totalSeconds) * 100
    : 0;
  const circumference = 2 * Math.PI * 120;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="timer-display">
      <svg className="timer-ring" viewBox="0 0 280 280">
        <circle
          className="ring-bg"
          cx="140"
          cy="140"
          r="120"
          fill="none"
          strokeWidth="8"
        />
        <circle
          className={`ring-progress ${state.mode === 'focus' ? 'ring-focus' : 'ring-break'}`}
          cx="140"
          cy="140"
          r="120"
          fill="none"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 140 140)"
        />
      </svg>
      <span className="timer-time">{secondsToMMSS(state.remainingSeconds)}</span>
    </div>
  );
}
