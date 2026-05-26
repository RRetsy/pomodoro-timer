import { useTimer } from '../hooks/useTimer';

export default function TimerControls() {
  const { state, start, pause, reset } = useTimer();

  return (
    <div className="timer-controls">
      {!state.isRunning ? (
        <button className="btn btn-start" onClick={start}>
          START
        </button>
      ) : (
        <button className="btn btn-pause" onClick={pause}>
          PAUSE
        </button>
      )}
      <button className="btn btn-reset" onClick={reset}>
        RESET
      </button>
    </div>
  );
}
