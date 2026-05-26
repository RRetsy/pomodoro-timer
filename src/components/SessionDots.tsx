import { useTimerContext } from '../context/TimerContext';
import { useSettingsContext } from '../context/SettingsContext';

export default function SessionDots() {
  const { state } = useTimerContext();
  const { settings } = useSettingsContext();

  return (
    <div className="session-dots">
      {Array.from({ length: settings.longBreakInterval }, (_, i) => (
        <span
          key={i}
          className={`dot ${i < state.completedPomodoros ? 'dot-filled' : 'dot-empty'}`}
        />
      ))}
    </div>
  );
}
