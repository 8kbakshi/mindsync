import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import api from './api/axios';
import AppShell from './components/AppShell';
import LandingPage from './pages/LandingPage';
import TodayPage from './pages/TodayPage';
import HabitsPage from './pages/HabitsPage';
import NotesPage from './pages/NotesPage';
import ProgressPage from './pages/ProgressPage';
import './App.css';
import './kawaii.css';

const App = () => {
  const [habits, setHabits] = useState([]);
  const [notes, setNotes] = useState([]);
  const [stats, setStats] = useState({
    totalHabits: 0,
    completedToday: 0,
    activeStreaks: 0,
    longestStreak: 0,
    weeklyRate: 0,
  });
  const [syncStatus, setSyncStatus] = useState('checking');
  const [errorMsg, setErrorMsg] = useState('');
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = (message, tone = 'sage') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = setTimeout(() => setToast(null), 2400);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadWorkspace = async () => {
      try {
        const healthRes = await api.get('/health');
        if (!cancelled) {
          setSyncStatus(healthRes.data?.database === 'connected' ? 'online' : 'offline');
        }
      } catch {
        if (!cancelled) {
          setSyncStatus('offline');
        }
        return;
      }

      try {
        const [habitsRes, statsRes, notesRes] = await Promise.all([
          api.get('/habits'),
          api.get('/habits/stats'),
          api.get('/notes'),
        ]);
        if (cancelled) return;
        setHabits(habitsRes.data);
        setStats(statsRes.data);
        setNotes(notesRes.data);
        setErrorMsg('');
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err.response?.data?.message || 'Could not load workspace data.');
        }
      }
    };

    loadWorkspace();
    return () => {
      cancelled = true;
    };
  }, []);

  const refreshStats = async () => {
    const res = await api.get('/habits/stats');
    setStats(res.data);
  };

  const handleCreateHabit = async (payload) => {
    setErrorMsg('');
    try {
      const res = await api.post('/habits', payload);
      setHabits((prev) => [res.data, ...prev]);
      await refreshStats();
      showToast('Habit added');
      return true;
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Could not add habit.');
      return false;
    }
  };

  const handleUpdateHabit = async (id, payload) => {
    setErrorMsg('');
    try {
      const res = await api.put(`/habits/${id}`, payload);
      setHabits((prev) => prev.map((item) => (item.id === id ? res.data : item)));
      showToast('Habit updated');
      return true;
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Could not update habit.');
      return false;
    }
  };

  const handleToggleHabit = async (id) => {
    setErrorMsg('');
    try {
      const res = await api.put(`/habits/${id}/toggle`, {});
      setHabits((prev) => prev.map((item) => (item.id === id ? res.data : item)));
      await refreshStats();
      showToast(res.data.completedToday ? 'Checked off' : 'Unchecked');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Could not update habit status.');
    }
  };

  const handleDeleteHabit = async (id) => {
    setErrorMsg('');
    try {
      await api.delete(`/habits/${id}`);
      setHabits((prev) => prev.filter((item) => item.id !== id));
      await refreshStats();
      showToast('Habit removed');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Could not delete habit.');
    }
  };

  const handleCreateNote = async (payload) => {
    setErrorMsg('');
    try {
      const res = await api.post('/notes', payload);
      setNotes((prev) => [res.data, ...prev]);
      showToast('Note saved', 'lavender');
      return true;
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Could not save note.');
      return false;
    }
  };

  const handleUpdateNote = async (id, payload) => {
    setErrorMsg('');
    try {
      const res = await api.put(`/notes/${id}`, payload);
      setNotes((prev) => prev.map((item) => (item.id === id ? res.data : item)));
      showToast('Note updated', 'lavender');
      return true;
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Could not update note.');
      return false;
    }
  };

  const handleDeleteNote = async (id) => {
    setErrorMsg('');
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((item) => item.id !== id));
      showToast('Note removed', 'lavender');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Could not delete note.');
    }
  };

  return (
    <BrowserRouter>
      <AppShell syncStatus={syncStatus} toast={toast}>
        {syncStatus === 'offline' && (
          <div className="ms-alert ms-alert-warn">
            Workspace is currently offline. Check your database credentials and server
            configuration to enable saving.
          </div>
        )}

        {errorMsg && <div className="ms-alert ms-alert-error">{errorMsg}</div>}

        <Routes>
          <Route
            path="/"
            element={
              <LandingPage stats={stats} habits={habits} notes={notes} />
            }
          />
          <Route
            path="/today"
            element={
              <TodayPage
                habits={habits}
                notes={notes}
                stats={stats}
                onToggleHabit={handleToggleHabit}
              />
            }
          />
          <Route
            path="/habits"
            element={
              <HabitsPage
                habits={habits}
                onCreateHabit={handleCreateHabit}
                onUpdateHabit={handleUpdateHabit}
                onToggleHabit={handleToggleHabit}
                onDeleteHabit={handleDeleteHabit}
              />
            }
          />
          <Route
            path="/notes"
            element={
              <NotesPage
                notes={notes}
                onCreateNote={handleCreateNote}
                onUpdateNote={handleUpdateNote}
                onDeleteNote={handleDeleteNote}
              />
            }
          />
          <Route
            path="/progress"
            element={
              <ProgressPage habits={habits} notes={notes} stats={stats} />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
};

export default App;
