import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { Settings } from '../types';
import { DEFAULT_SETTINGS } from '../types';

type SettingsAction = { type: 'LOAD'; settings: Settings } | { type: 'UPDATE'; key: keyof Settings; value: number | boolean };

function reducer(state: Settings, action: SettingsAction): Settings {
  switch (action.type) {
    case 'LOAD':
      return action.settings;
    case 'UPDATE':
      return { ...state, [action.key]: action.value };
    default:
      return state;
  }
}

const SettingsContext = createContext<{
  settings: Settings;
  dispatch: React.Dispatch<SettingsAction>;
} | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, dispatch] = useReducer(reducer, DEFAULT_SETTINGS);

  useEffect(() => {
    import('@tauri-apps/plugin-store').then(({ load }) => {
      load('.settings.dat', { autoSave: false, defaults: {} }).then((store) => {
        store.get<Settings>('settings').then((saved) => {
          if (saved) {
            dispatch({ type: 'LOAD', settings: saved });
          }
        });
      });
    });
  }, []);

  // Persist on every settings change
  useEffect(() => {
    import('@tauri-apps/plugin-store').then(({ load }) => {
      load('.settings.dat', { autoSave: false, defaults: {} }).then((store) => {
        store.set('settings', settings);
        store.save();
      });
    });
  }, [settings]);

  return (
    <SettingsContext.Provider value={{ settings, dispatch }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettingsContext() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettingsContext must be inside SettingsProvider');
  return ctx;
}
