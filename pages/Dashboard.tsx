
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar, MoreVertical, ExternalLink, Lock, ShieldCheck, Loader2, Cloud } from 'lucide-react';
import { Project } from '../types';
import { api } from '../services/api';

const Dashboard: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await api.getProjects();
        setProjects(data);
      } catch (err) {
        console.error("Fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleCreateNew = () => {
    console.log("Navigating to AI App Builder");
    navigate('/builder');
  };

  const handleOpenProject = (id: string) => {
    console.log(`Opening project: ${id}`);
    navigate('/editor');
  };

  const handleProjectMenu = (e: React.MouseEvent, name: string) => {
    e.stopPropagation();
    console.log(`Context menu for project: ${name}`);
    alert(`Project Management: Settings, Delete, and Clone options for "${name}" coming soon in v2.0.`);
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Project Hub</h1>
          <p className="text-slate-500 text-sm mt-1">Manage and monitor your active AI deployments.</p>
        </div>
        <button 
          onClick={handleCreateNew}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Create Project
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500">
          <Loader2 className="w-10 h-10 animate-spin mb-4" />
          <p className="text-sm font-medium">Synchronizing with Cloud Workspace...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project) => (
            <div 
              key={project.id} 
              onClick={() => handleOpenProject(project.id)}
              className="group relative bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/[0.07] hover:border-indigo-500/30 transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {project.isSecure && (
                <div className="absolute -top-1 -right-1 w-12 h-12 bg-emerald-500/10 rotate-45 flex items-end justify-center pb-1">
                  <Lock className="w-3 h-3 text-emerald-500 -rotate-45" />
                </div>
              )}
              
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-2">
                  <div className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${
                    project.status === 'Deployed' ? 'bg-emerald-500/10 text-emerald-400' :
                    project.status === 'Building' ? 'bg-amber-500/10 text-amber-400' :
                    'bg-slate-500/10 text-slate-400'
                  }`}>
                    {project.status}
                  </div>
                  {project.isSecure && (
                    <div className="px-2 py-1 rounded-md bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                      <ShieldCheck className="w-2.5 h-2.5" />
                      Secure
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <Cloud className="w-3 h-3 text-slate-700" />
                  <button 
                    onClick={(e) => handleProjectMenu(e, project.name)}
                    className="p-1 text-slate-500 hover:text-white transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors truncate">{project.name}</h3>
              <p className="text-slate-500 text-xs mt-2 line-clamp-2 leading-relaxed">
                {project.description}
              </p>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{new Date(project.lastModified).toLocaleDateString()}</span>
                </div>
                <div className="flex -space-x-2">
                  {project.techStack.slice(0, 3).map((stack, idx) => (
                    <div key={idx} className="w-6 h-6 rounded-full bg-[#1a1a1e] border border-white/10 flex items-center justify-center text-[8px] font-bold text-slate-400">
                      {stack[0]}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-indigo-600 rounded-lg text-white shadow-lg active:scale-95">
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>
          ))}

          {/* Empty Placeholder Card */}
          <div 
            onClick={handleCreateNew}
            className="border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center p-8 hover:border-indigo-500/20 hover:bg-indigo-500/5 transition-all cursor-pointer group min-h-[220px]"
          >
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:bg-indigo-500/20 transition-colors">
              <Plus className="w-6 h-6 text-slate-500 group-hover:text-indigo-400" />
            </div>
            <span className="text-sm font-medium text-slate-500 group-hover:text-slate-300">New Workspace</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
