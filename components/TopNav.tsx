
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Bell, Search, ChevronDown, User, Sparkles, BookOpen } from 'lucide-react';

interface TopNavProps {
  onToggleAI: () => void;
  isAIOpen: boolean;
}

const TopNav: React.FC<TopNavProps> = ({ onToggleAI, isAIOpen }) => {
  const navigate = useNavigate();

  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const val = (e.target as HTMLInputElement).value;
      console.log(`Searching for: ${val}`);
      alert(`Search feature triggered for: "${val}". Global index scanning...`);
    }
  };

  const handleNotifications = () => {
    console.log("Viewing notifications");
    alert("ForgeX Alerts: System maintenance scheduled for Sunday, 02:00 UTC. No downtime expected.");
  };

  const handleEnterpriseMenu = () => {
    console.log("Enterprise menu toggled");
    alert("Switching workspaces: Currently viewing Personal Forge. Upgrade to Business tier to create shared teams.");
  };

  return (
    <header className="h-16 border-b border-white/5 bg-[#050505]/50 backdrop-blur-md flex items-center justify-between px-8 z-10 sticky top-0">
      <div className="flex items-center gap-6">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
          <input 
            type="text" 
            onKeyDown={handleSearch}
            placeholder="Search projects..." 
            className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
          />
        </div>
        
        <div className="h-4 w-[1px] bg-white/10" />
        
        <button 
          onClick={handleEnterpriseMenu}
          className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
        >
          <span className="bg-white/5 px-2 py-1 rounded text-xs uppercase tracking-wider text-slate-500 font-bold border border-white/10">Default</span>
          ForgeX Enterprise
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </button>
      </div>

      <div className="flex items-center gap-4">
        <Link 
          to="/resources"
          className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all text-xs font-bold uppercase tracking-widest"
        >
          <BookOpen className="w-3.5 h-3.5" />
          Docs
        </Link>

        <button 
          onClick={onToggleAI}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${
            isAIOpen 
            ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30' 
            : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${isAIOpen ? 'animate-pulse' : ''}`} />
          AI Assistant
        </button>

        <button 
          onClick={handleNotifications}
          className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all relative"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-[#050505]" />
        </button>
        
        <div 
          onClick={() => navigate('/settings')}
          className="flex items-center gap-3 pl-4 border-l border-white/10 cursor-pointer group"
        >
          <div className="text-right hidden sm:block">
            <p className="text-xs font-semibold text-white">Alex Dev</p>
            <p className="text-[10px] text-indigo-400 font-medium">Pro Plan</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center border-2 border-white/10 group-hover:scale-105 transition-transform shadow-lg shadow-indigo-500/20">
            <User className="text-white w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
