
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Cpu, 
  Code2, 
  Rocket, 
  Settings as SettingsIcon,
  ChevronLeft,
  ChevronRight,
  Terminal,
  Database,
  Home,
  BookOpen
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  toggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggle }) => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Builder', path: '/builder', icon: Cpu },
    { name: 'Workspace', path: '/editor', icon: Code2 },
    { name: 'Database', path: '/database', icon: Database },
    { name: 'Deployment', path: '/deploy', icon: Rocket },
    { name: 'Resources', path: '/resources', icon: BookOpen },
    { name: 'Settings', path: '/settings', icon: SettingsIcon },
  ];

  return (
    <aside 
      className={`relative h-full border-r border-white/5 bg-[#0a0a0c] transition-all duration-300 ease-in-out flex flex-col z-30 ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-600/20">
          <Terminal className="text-white w-5 h-5" />
        </div>
        {isOpen && (
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            ForgeX
          </span>
        )}
      </div>

      <nav className="flex-1 mt-4 px-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group
              ${isActive 
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }
            `}
          >
            <item.icon className={`w-5 h-5 shrink-0 ${isOpen ? '' : 'mx-auto'}`} />
            {isOpen && <span className="font-medium text-sm">{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pb-4">
        <NavLink
          to="/"
          className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group text-slate-500 hover:text-white hover:bg-white/5"
        >
          <Home className={`w-5 h-5 shrink-0 ${isOpen ? '' : 'mx-auto'}`} />
          {isOpen && <span className="font-medium text-sm">Landing Page</span>}
        </NavLink>
      </div>

      <div className="p-4 border-t border-white/5">
        <button
          onClick={toggle}
          className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-white/5 text-slate-500 transition-colors"
        >
          {isOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
