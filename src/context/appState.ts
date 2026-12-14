import tokens from '../design/tokens.json';
import {createContext,useContext} from 'react';
export type ThemeMode = 'light' | 'dark';
export type UserRole = 'manager' | 'employee';
export type EdgeState = 'default' | 'loading' | 'empty' | 'error';

export type AccentPresetKey = 'indigo' | 'emerald' | 'blue' | 'rose';
export type RadiusPresetKey = 'sharp' | 'balanced' | 'pill';
export type DensityPresetKey = 'compact' | 'default' | 'comfortable';

export interface AccentPreset {
  key: AccentPresetKey;
  label: string;
  hex: string;
  hoverHex: string;
  softLight: string;
  softDark: string;
}

export const ACCENT_PRESETS: Record<AccentPresetKey, AccentPreset> = Object.fromEntries(
  Object.entries(tokens.accent).map(([key, preset]) => {
    const palette: Record<string,string> = tokens.primitive;
    return [key, {...preset, hex: palette[preset.hex], hoverHex: palette[preset.hoverHex],
      softLight: palette[preset.softLight], softDark: palette[preset.softDark]}];
  })
) as Record<AccentPresetKey, AccentPreset>;

export const RADIUS_PRESETS: Record<RadiusPresetKey, { label: string; px: number }> = tokens.radius;

export const DENSITY_PRESETS: Record<DensityPresetKey, { label: string; scale: number }> = tokens.density;

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}

interface AppStateContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  edgeState: EdgeState;
  setEdgeState: (state: EdgeState) => void;
  accent: AccentPresetKey;
  setAccent: (accent: AccentPresetKey) => void;
  radiusPreset: RadiusPresetKey;
  setRadiusPreset: (radius: RadiusPresetKey) => void;
  densityPreset: DensityPresetKey;
  setDensityPreset: (density: DensityPresetKey) => void;
  resetTokens: () => void;
  toast: ToastMessage | null;
  showToast: (title: string, description?: string) => void;
  dismissToast: () => void;
}

export const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
