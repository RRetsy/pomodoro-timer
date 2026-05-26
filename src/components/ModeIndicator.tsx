import { useTimerContext } from '../context/TimerContext';

const labels: Record<string, { text: string; className: string }> = {
  focus: { text: 'FOCUS', className: 'mode-focus' },
  shortBreak: { text: 'SHORT BREAK', className: 'mode-short-break' },
  longBreak: { text: 'LONG BREAK', className: 'mode-long-break' },
};

export default function ModeIndicator() {
  const { state } = useTimerContext();
  const info = labels[state.mode];

  return (
    <div className={`mode-indicator ${info.className}`}>
      <span className="mode-text">{info.text}</span>
    </div>
  );
}
