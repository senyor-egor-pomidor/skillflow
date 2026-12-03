import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import { EcosystemHeader } from './components/EcosystemHeader';
import { DevPanel } from './components/DevPanel';
import { ToastContainer } from './components/Toast';
import { AppModulePage } from './pages/AppModulePage';
import { LandingPage } from './pages/LandingPage';
import { SystemPage } from './pages/SystemPage';
import { PitchPage } from './pages/PitchPage';

export function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}>
          <EcosystemHeader />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/app" element={<AppModulePage />} />
            <Route path="/system" element={<SystemPage />} />
            <Route path="/pitch" element={<PitchPage />} />
            <Route path="*" element={<Navigate to="/app" replace />} />
          </Routes>
          <ToastContainer />
          <DevPanel />
        </div>
      </BrowserRouter>
    </AppStateProvider>
  );
}

export default App;
