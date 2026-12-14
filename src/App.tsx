import {lazy, Suspense} from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import { EcosystemHeader } from './components/EcosystemHeader';
import { DevPanel } from './components/DevPanel';
import { ToastContainer } from './components/Toast';
const AppModulePage = lazy(() => import('./pages/AppModulePage').then(module => ({ default: module.AppModulePage })));
const LandingPage = lazy(() => import('./pages/LandingPage').then(module => ({ default: module.LandingPage })));
const SystemPage = lazy(() => import('./pages/SystemPage').then(module => ({ default: module.SystemPage })));
const PitchPage = lazy(() => import('./pages/PitchPage').then(module => ({ default: module.PitchPage })));

export function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}>
          <EcosystemHeader />
          <Suspense fallback={<p role="status">Загрузка раздела…</p>}><Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/app" element={<>{import.meta.env.DEV && <DevPanel />}<AppModulePage /></>} />
            <Route path="/system" element={<SystemPage />} />
            <Route path="/pitch" element={<PitchPage />} />
            <Route path="*" element={<Navigate to="/app" replace />} />
          </Routes></Suspense>
          <ToastContainer />
        </div>
      </BrowserRouter>
    </AppStateProvider>
  );
}

export default App;
