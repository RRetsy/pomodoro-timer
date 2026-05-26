import { useSettingsContext } from '../context/SettingsContext';
import type { Settings } from '../types';
import { DEFAULT_SETTINGS } from '../types';

interface NumberSettingProps {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
}

function NumberSetting({ label, value, min, max, unit, onChange }: NumberSettingProps) {
  return (
    <div className="setting-row">
      <span className="setting-label">{label}</span>
      <div className="setting-input-group">
        <button className="setting-btn" onClick={() => onChange(Math.max(min, value - 1))}>-</button>
        <span className="setting-value">{value}</span>
        <button className="setting-btn" onClick={() => onChange(Math.min(max, value + 1))}>+</button>
        <span className="setting-unit">{unit}</span>
      </div>
    </div>
  );
}

export default function SettingsView() {
  const { settings, dispatch } = useSettingsContext();

  const update = (key: keyof Settings, value: number | boolean) => {
    dispatch({ type: 'UPDATE', key, value });
  };

  const resetDefaults = () => {
    Object.entries(DEFAULT_SETTINGS).forEach(([key, value]) => {
      dispatch({ type: 'UPDATE', key: key as keyof Settings, value });
    });
  };

  return (
    <div className="settings-view">
      <h2 className="view-title">SETTINGS</h2>

      <div className="settings-card">
        <NumberSetting
          label="Focus Duration"
          value={settings.focusDuration}
          min={1}
          max={60}
          unit="min"
          onChange={(v) => update('focusDuration', v)}
        />
        <NumberSetting
          label="Short Break"
          value={settings.shortBreakDuration}
          min={1}
          max={30}
          unit="min"
          onChange={(v) => update('shortBreakDuration', v)}
        />
        <NumberSetting
          label="Long Break"
          value={settings.longBreakDuration}
          min={1}
          max={60}
          unit="min"
          onChange={(v) => update('longBreakDuration', v)}
        />
        <NumberSetting
          label="Long Break Interval"
          value={settings.longBreakInterval}
          min={1}
          max={8}
          unit="pomo"
          onChange={(v) => update('longBreakInterval', v)}
        />
      </div>

      <div className="settings-card">
        <div className="setting-row">
          <span className="setting-label">Sound</span>
          <button
            className={`toggle ${settings.soundEnabled ? 'toggle-on' : 'toggle-off'}`}
            onClick={() => update('soundEnabled', !settings.soundEnabled)}
          >
            {settings.soundEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
        <div className="setting-row">
          <span className="setting-label">Notifications</span>
          <button
            className={`toggle ${settings.notificationsEnabled ? 'toggle-on' : 'toggle-off'}`}
            onClick={() => update('notificationsEnabled', !settings.notificationsEnabled)}
          >
            {settings.notificationsEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <button className="btn btn-reset-defaults" onClick={resetDefaults}>
        Reset to Defaults
      </button>
    </div>
  );
}
