import { useState } from 'react';
import type { AppView } from './types';
import { SettingsProvider } from './context/SettingsContext';
import { TimerProvider } from './context/TimerContext';
import NavBar from './components/NavBar';
import ModeIndicator from './components/ModeIndicator';
import TimerDisplay from './components/TimerDisplay';
import TimerControls from './components/TimerControls';
import SessionDots from './components/SessionDots';
import StatsView from './components/StatsView';
import SettingsView from './components/SettingsView';

export default function App() {
  const [view, setView] = useState<AppView>('timer');

  return (
    <SettingsProvider>
      <TimerProvider>
        <div className="app">
          <main className="main-content">
            {view === 'timer' && (
              <div className="timer-view">
                <ModeIndicator />
                <TimerDisplay />
                <TimerControls />
                <SessionDots />
              </div>
            )}
            {view === 'stats' && <StatsView />}
            {view === 'settings' && <SettingsView />}
          </main>
          <NavBar currentView={view} onNavigate={setView} />
        </div>
      </TimerProvider>
    </SettingsProvider>
  );
}
