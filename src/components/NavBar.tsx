import type { AppView } from '../types';

interface Props {
  currentView: AppView;
  onNavigate: (v: AppView) => void;
}

const tabs: { id: AppView; label: string; icon: string }[] = [
  { id: 'timer', label: 'Timer', icon: '⏱' },
  { id: 'stats', label: 'Stats', icon: '📊' },
  { id: 'settings', label: 'Settings', icon: '⚙' },
];

export default function NavBar({ currentView, onNavigate }: Props) {
  return (
    <nav className="navbar">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`nav-btn ${currentView === tab.id ? 'active' : ''}`}
          onClick={() => onNavigate(tab.id)}
        >
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
