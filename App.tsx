
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import AIAssistant from './components/AIAssistant';
import Dashboard from './pages/Dashboard';
import AppBuilder from './pages/AppBuilder';
import CodeEditor from './pages/CodeEditor';
import DatabaseSchema from './pages/DatabaseSchema';
import Deployment from './pages/Deployment';
import Settings from './pages/Settings';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ForgotPassword from './pages/Auth/ForgotPassword';
import Landing from './pages/Landing';
import Resources from './pages/Resources';
import { Key, AlertCircle, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAIHelperOpen, setIsAIHelperOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem('forgex_token'));
  const [hasApiKey, setHasApiKey] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const checkKey = async () => {
      if ((window as any).aistudio) {
        const hasKey = await (window as any).aistudio.hasSelectedApiKey();
        setHasApiKey(hasKey);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if ((window as any).aistudio) {
      await (window as any).aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

  // Pages that are accessible without authentication
  const isPublicPage = ['/', '/login', '/register', '/forgot-password', '/resources'].includes(location.pathname);
  const isAuthPage = ['/login', '/register', '/forgot-password'].includes(location.pathname);
  const isLandingPage = location.pathname === '/';

  if (!isAuthenticated && !isPublicPage) {
    return <Navigate to="/login" replace />;
  }

  if (isAuthPage && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  if (isAuthPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login onLogin={() => setIsAuthenticated(true)} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    );
  }

  if (isLandingPage) {
    return <Landing />;
  }

  return (
    <div className="flex h-screen bg-[#050505] overflow-hidden text-slate-200">
      {/* API Key Selection Overlay */}
      {!hasApiKey && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#0a0a0c] border border-white/10 rounded-3xl p-8 shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 flex items-center justify-center mx-auto text-indigo-400">
              <Key className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white">API Key Required</h2>
              <p className="text-slate-400 text-sm">ForgeX Studio requires a Gemini API key to power its multi-agent system.</p>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3 text-left">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-200/80 leading-relaxed">
                Please select a paid API key from a valid GCP project to enable high-performance building.
              </p>
            </div>
            <div className="space-y-3 pt-2">
              <button 
                onClick={handleSelectKey}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20"
              >
                Select API Key
              </button>
              <a 
                href="https://ai.google.dev/gemini-api/docs/billing" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-indigo-400 transition-colors"
              >
                Billing Documentation <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar Navigation */}
      <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <TopNav onToggleAI={() => setIsAIHelperOpen(!isAIHelperOpen)} isAIOpen={isAIHelperOpen} />
        
        <div className="flex-1 flex overflow-hidden">
          <main className="flex-1 overflow-y-auto relative scroll-smooth bg-gradient-to-br from-[#050505] to-[#0a0a0f]">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/builder" element={<AppBuilder />} />
              <Route path="/editor" element={<CodeEditor />} />
              <Route path="/database" element={<DatabaseSchema />} />
              <Route path="/deploy" element={<Deployment />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>

          <AIAssistant isOpen={isAIHelperOpen} onClose={() => setIsAIHelperOpen(false)} />
        </div>
      </div>
    </div>
  );
};

export default App;
