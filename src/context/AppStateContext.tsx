import React, { createContext, useContext, useEffect, useState } from 'react';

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

export const ACCENT_PRESETS: Record<AccentPresetKey, AccentPreset> = {
  indigo: {
    key: 'indigo',
    label: 'Indigo',
    hex: '#4F46E5',
    hoverHex: '#4338CA',
    softLight: '#EEF2FF',
    softDark: 'rgba(79, 70, 229, 0.2)',
  },
  emerald: {
    key: 'emerald',
    label: 'Emerald',
    hex: '#059669',
    hoverHex: '#047857',
    softLight: '#ECFDF5',
    softDark: 'rgba(5, 150, 105, 0.2)',
  },
  blue: {
    key: 'blue',
    label: 'Blue',
    hex: '#2563EB',
    hoverHex: '#1D4ED8',
    softLight: '#EFF6FF',
    softDark: 'rgba(37, 99, 235, 0.2)',
  },
  rose: {
    key: 'rose',
    label: 'Rose',
    hex: '#E11D48',
    hoverHex: '#BE123C',
    softLight: '#FFF1F2',
    softDark: 'rgba(225, 29, 72, 0.2)',
  },
};

export const RADIUS_PRESETS: Record<RadiusPresetKey, { label: string; px: number }> = {
  sharp: { label: 'Sharp (4px)', px: 4 },
  balanced: { label: 'Balanced (10px)', px: 10 },
  pill: { label: 'Pill (16px)', px: 16 },
};

export const DENSITY_PRESETS: Record<DensityPresetKey, { label: string; scale: number }> = {
  compact: { label: 'Compact (0.85)', scale: 0.85 },
  default: { label: 'Default (1)', scale: 1 },
  comfortable: { label: 'Comfortable (1.15)', scale: 1.15 },
};

interface ToastMessage {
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

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [role, setRole] = useState<UserRole>('manager');
  const [edgeState, setEdgeState] = useState<EdgeState>('default');
  const [accent, setAccent] = useState<AccentPresetKey>('indigo');
  const [radiusPreset, setRadiusPreset] = useState<RadiusPresetKey>('balanced');
  const [densityPreset, setDensityPreset] = useState<DensityPresetKey>('default');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    const accentConfig = ACCENT_PRESETS[accent];
    const radiusConfig = RADIUS_PRESETS[radiusPreset];
    const densityConfig = DENSITY_PRESETS[densityPreset];

    root.style.setProperty('--accent-primary', accentConfig.hex);
    root.style.setProperty('--accent-hover', accentConfig.hoverHex);
    root.style.setProperty(
      '--accent-soft',
      theme === 'dark' ? accentConfig.softDark : accentConfig.softLight
    );
    root.style.setProperty('--radius-md', `${radiusConfig.px}px`);
    root.style.setProperty('--density-scale', String(densityConfig.scale));
  }, [accent, radiusPreset, densityPreset, theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const resetTokens = () => {
    setAccent('indigo');
    setRadiusPreset('balanced');
    setDensityPreset('default');
  };

  const showToast = (title: string, description?: string) => {
    const id = String(Date.now());
    setToast({ id, title, description });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 4000);
  };

  const dismissToast = () => setToast(null);

  return (
    <AppStateContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        role,
        setRole,
        edgeState,
        setEdgeState,
        accent,
        setAccent,
        radiusPreset,
        setRadiusPreset,
        densityPreset,
        setDensityPreset,
        resetTokens,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
