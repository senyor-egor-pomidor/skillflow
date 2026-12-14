import {track} from '../data/analytics';
import tokens from '../design/tokens.json';
import {readPreferences, storePreferences} from './preferences';
import React, { useEffect, useState } from 'react';
import { AppStateContext, ACCENT_PRESETS, RADIUS_PRESETS, DENSITY_PRESETS, type ThemeMode, type UserRole, type EdgeState, type AccentPresetKey, type RadiusPresetKey, type DensityPresetKey, type ToastMessage } from './appState';
export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [saved] = useState(readPreferences);
  const [theme, setTheme] = useState<ThemeMode>(saved.theme);
  const [role, setRole] = useState<UserRole>(saved.role);
  const [edgeState, setEdgeState] = useState<EdgeState>('default');
  const [accent, setAccent] = useState<AccentPresetKey>(saved.accent);
  const [radiusPreset, setRadiusPreset] = useState<RadiusPresetKey>(saved.radiusPreset);
  const [densityPreset, setDensityPreset] = useState<DensityPresetKey>(saved.densityPreset);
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

    const palette: Record<string,string> = tokens.primitive;
    root.style.setProperty('--accent-ink', theme === 'dark' ? palette[tokens.darkInk[accent]] : accentConfig.hex);
    root.style.setProperty('--accent-primary', accentConfig.hex);
    root.style.setProperty('--accent-hover', accentConfig.hoverHex);
    root.style.setProperty(
      '--accent-soft',
      theme === 'dark' ? accentConfig.softDark : accentConfig.softLight
    );
    root.style.setProperty('--radius-md', `${radiusConfig.px}px`);
    root.style.setProperty('--density-scale', String(densityConfig.scale));
  }, [accent, radiusPreset, densityPreset, theme]);

  useEffect(() => {
    storePreferences({theme, role, accent, radiusPreset, densityPreset});
  }, [theme, role, accent, radiusPreset, densityPreset]);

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
        setRole: next => { if (next !== role) { setRole(next); track('role_switched', {role:next}); } },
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
