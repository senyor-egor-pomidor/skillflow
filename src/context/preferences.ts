import {ACCENT_PRESETS, DENSITY_PRESETS, RADIUS_PRESETS, type AccentPresetKey,
  type DensityPresetKey, type RadiusPresetKey, type ThemeMode, type UserRole} from './appState';

type Preferences = {
  theme: ThemeMode;
  role: UserRole;
  accent: AccentPresetKey;
  radiusPreset: RadiusPresetKey;
  densityPreset: DensityPresetKey;
};

const key = 'skillflow.preferences.v1';
const defaults: Preferences = {theme: 'light', role: 'manager', accent: 'indigo',
  radiusPreset: 'balanced', densityPreset: 'default'};

export function readPreferences(): Preferences {
  try {
    const p = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (p?.version !== 1) return defaults;
    return {
      theme: p.theme === 'dark' ? 'dark' : 'light',
      role: p.role === 'employee' ? 'employee' : 'manager',
      accent: Object.hasOwn(ACCENT_PRESETS,p.accent) ? p.accent : defaults.accent,
      radiusPreset: Object.hasOwn(RADIUS_PRESETS,p.radiusPreset) ? p.radiusPreset : defaults.radiusPreset,
      densityPreset: Object.hasOwn(DENSITY_PRESETS,p.densityPreset) ? p.densityPreset : defaults.densityPreset,
    };
  } catch { return defaults; }
}

export function storePreferences(p: Preferences) {
  try { localStorage.setItem(key,JSON.stringify({version: 1,...p})); }
  catch { /* The React provider retains display preferences for the current session. */ }
}
