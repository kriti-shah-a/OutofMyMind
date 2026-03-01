import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider, useToast } from './context/ToastContext';
import { AppShell } from './components/AppShell';
import { Confetti } from './components/Confetti';
import { OpeningJournal } from './pages/OpeningJournal';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { JournalList } from './pages/JournalList';
import { JournalNew } from './pages/JournalNew';
import { JournalDetail } from './pages/JournalDetail';
import { Chapters } from './pages/Chapters';
import { ChapterDetail } from './pages/ChapterDetail';
import { ChapterNew } from './pages/ChapterNew';
import { Activities } from './pages/Activities';
import { FutureMe } from './pages/FutureMe';
import { Settings } from './pages/Settings';
import { load, save } from './utils/storage';
import { STREAK_MILESTONES } from './constants';
import { ErrorBoundary } from './components/ErrorBoundary';

function AppWithToast() {
  const toast = useToast();
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    function checkMilestone() {
      const streak = load('streak', { current: 0, best: 0, lastEntryISO: '' });
      const lastCelebrated = load('lastCelebratedStreak', 0);
      const current = streak?.current ?? 0;
      const nextMilestone = STREAK_MILESTONES.find((m) => m > lastCelebrated && current >= m);
      if (nextMilestone != null) {
        save('lastCelebratedStreak', nextMilestone);
        setConfetti(true);
      }
    }
    checkMilestone();
    window.addEventListener('oom-check-streak', checkMilestone);
    return () => window.removeEventListener('oom-check-streak', checkMilestone);
  }, []);

  return (
    <>
      <AppShell toastContext={toast} />
      <Confetti show={confetti} onDone={() => setConfetti(false)} />
    </>
  );
}

function Protected({ children }) {
  const user = load('user', null);
  if (!user?.displayName) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ToastProvider>
          <Routes>
            <Route path="/" element={<OpeningJournal />} />
            <Route path="/welcome" element={<OpeningJournal />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/app"
            element={
              <Protected>
                <AppWithToast />
              </Protected>
            }
          >
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="journal" element={<JournalList />} />
            <Route path="journal/new" element={<JournalNew />} />
            <Route path="journal/:id" element={<JournalDetail />} />
            <Route path="chapters" element={<Chapters />} />
            <Route path="chapters/new" element={<ChapterNew />} />
            <Route path="chapters/:id" element={<ChapterDetail />} />
            <Route path="ground-me" element={<Navigate to="/app/activities" replace />} />
            <Route path="activities" element={<Activities />} />
            <Route path="future-me" element={<FutureMe />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<Navigate to="/welcome" replace />} />
          </Routes>
        </ToastProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
