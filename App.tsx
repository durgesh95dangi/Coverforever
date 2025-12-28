import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { auth, logout, isFirebaseConfigured } from './services/firebase';
import { Header } from './components/Header/Header';
import { FileText, User as UserIcon, Briefcase, History, LogOut, Sparkles, Menu, X, PlusCircle } from 'lucide-react';

// Pages
import Landing from './components/views/Landing';
import Dashboard from './components/views/Dashboard';
import Profile from './components/views/Profile';
import Portfolio from './components/views/Portfolio';
import LetterHistory from './components/views/LetterHistory';
import Auth from './components/views/Auth';
import FirebaseSetup from './components/views/FirebaseSetup';
import DebugPanel from './components/DebugPanel';

const App: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    const unsubscribe = auth.onAuthStateChanged((u: any) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-indigo-600 border-opacity-20"></div>
          <div className="absolute inset-0 animate-spin rounded-full h-16 w-16 border-t-4 border-indigo-600 border-opacity-100" style={{ animationDuration: '1s' }}></div>
        </div>
      </div>
    );
  }

  if (!isFirebaseConfigured) {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="*" element={<FirebaseSetup />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
        <DebugPanel />

        {user && <Header user={user} onSignOut={logout} />}

        <main className="flex-1 w-full max-w-7xl mx-auto py-8">
          <Routes>
            <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing />} />
            <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <Auth />} />
            <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/" />} />
            <Route path="/profile" element={user ? <Profile /> : <Navigate to="/" />} />
            <Route path="/history" element={user ? <LetterHistory /> : <Navigate to="/" />} />
            <Route path="/generate" element={user ? <Navigate to="/dashboard" /> : <Navigate to="/" />} />
            <Route path="/portfolio" element={user ? <Navigate to="/profile" /> : <Navigate to="/" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
