
import React, { useState, useEffect, useRef } from 'react';
import { 
  Cloud, 
  Activity, 
  Globe, 
  Database, 
  Cpu, 
  Clock, 
  AlertCircle,
  CheckCircle2,
  Rocket,
  Github,
  ChevronRight,
  Terminal as TerminalIcon,
  ShieldCheck,
  Server,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

type DeploymentStatus = 'Idle' | 'Deploying' | 'Success' | 'Failed';
type Environment = 'Development' | 'Production';

interface DeploymentLog {
  id: string;
  timestamp: string;
  level: 'info' | 'success' | 'warn' | 'error';
  message: string;
}

const Deployment: React.FC = () => {
  const [env, setEnv] = useState<Environment>('Development');
  const [status, setStatus] = useState<DeploymentStatus>('Idle');
  const [logs, setLogs] = useState<DeploymentLog[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (message: string, level: DeploymentLog['level'] = 'info') => {
    setLogs(prev => [...prev, {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      level,
      message
    }]);
  };

  const handleDeploy = () => {
    setStatus('Deploying');
    setLogs([]);
    addLog(`Initiating deployment to ${env.toLowerCase()} environment...`);
    
    const steps = [
      { msg: 'Resolving project dependencies...', time: 800 },
      { msg: 'Building application bundle (Vite + ForgeX Engine)...', time: 1500 },
      { msg: 'Running pre-deployment security scan...', time: 1000 },
      { msg: 'Provisioning serverless edge nodes in US-East-1...', time: 2000 },
      { msg: 'Uploading assets to ForgeX Global CDN...', time: 1200 },
      { msg: `Routing traffic to new ${env} instance...`, time: 800 },
    ];

    let totalTime = 0;
    steps.forEach((step, index) => {
      totalTime += step.time;
      setTimeout(() => {
        addLog(step.msg, index === steps.length - 1 ? 'success' : 'info');
        if (index === steps.length - 1) {
          setStatus('Success');
          addLog(`${env} deployment completed successfully.`, 'success');
        }
      }, totalTime);
    });
  };

  const handleExport = () => {
    console.log("Exporting deployment artifacts");
    alert("Exporting source code and environment config to local zip archive. Standby.");
  };

  const handleOpenUrl = () => {
    console.log("Opening deployed application URL");
    alert("The application is now live at: https://forgex-studio-v2.edge.app");
  };

  const handleHistoryItem = (v: string) => {
    console.log(`Reviewing history version: ${v}`);
    alert(`Rollback and detailed logs for version ${v} are available in the Infrastructure panel.`);
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Deployment Center</h1>
          <p className="text-slate-500 text-sm mt-1">Manage global infrastructure and CI/CD pipelines.</p>
        </div>

        <div className="flex items-center gap-3 bg-white/5 p-1 rounded-xl border border-white/10">
          {(['Development', 'Production'] as Environment[]).map((e) => (
            <button
              key={e}
              onClick={() => setEnv(e)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                env === e 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Control Panel */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Rocket className="w-32 h-32 text-indigo-500" />
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${
                  status === 'Deploying' ? 'bg-amber-500/20 text-amber-500 animate-pulse' :
                  status === 'Success' ? 'bg-emerald-500/20 text-emerald-500' :
                  'bg-indigo-500/20 text-indigo-500'
                }`}>
                  {status === 'Deploying' ? <RefreshCw className="w-6 h-6 animate-spin" /> : 
                   status === 'Success' ? <CheckCircle2 className="w-6 h-6" /> : 
                   <Rocket className="w-6 h-6" />}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Current Status: {status}</h2>
                  <p className="text-slate-500 text-xs">Targeting {env} Environment</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={handleDeploy}
                  disabled={status === 'Deploying'}
                  className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
                >
                  <Rocket className="w-4 h-4" />
                  Deploy App
                </button>
                <button 
                  onClick={handleExport}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 transition-all"
                >
                  <Github className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>

            {/* Deployment Logs Panel */}
            <div className="bg-[#0a0a0c] border border-white/5 rounded-xl flex flex-col h-64 overflow-hidden">
              <div className="bg-white/5 px-4 py-2 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TerminalIcon className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Live Deployment Logs</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500/20" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
                  <div className="w-2 h-2 rounded-full bg-green-500/20" />
                </div>
              </div>
              <div className="flex-1 p-4 overflow-y-auto font-mono text-[11px] space-y-1 scroll-smooth">
                {logs.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-slate-700 italic">
                    Waiting for deployment signal...
                  </div>
                ) : (
                  logs.map(log => (
                    <div key={log.id} className="flex gap-4 group">
                      <span className="text-slate-600 shrink-0">[{log.timestamp}]</span>
                      <span className={
                        log.level === 'success' ? 'text-emerald-400' :
                        log.level === 'error' ? 'text-red-400' :
                        log.level === 'warn' ? 'text-amber-400' :
                        'text-slate-400'
                      }>
                        {log.message}
                      </span>
                    </div>
                  ))
                )}
                <div ref={logEndRef} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div 
              onClick={handleOpenUrl}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center justify-between group cursor-pointer hover:bg-indigo-600/5 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Public URL</h3>
                  <p className="text-xs text-slate-500">forgex-studio-v2.edge.app</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center justify-between group cursor-pointer hover:bg-indigo-600/5 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">SSL Status</h3>
                  <p className="text-xs text-slate-500">Protected by CloudArmor</p>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-400" />
              History
            </h3>
            <div className="space-y-6">
              {[
                { version: 'v1.4.2', time: '2h ago', status: 'Success', hash: '8f2d9a' },
                { version: 'v1.4.1', time: '1d ago', status: 'Success', hash: '4e1c2b' },
                { version: 'v1.4.0', time: '3d ago', status: 'Failed', hash: 'a2b3c4' },
                { version: 'v1.3.9', time: '1w ago', status: 'Success', hash: 'f9e8d7' },
              ].map((h, i) => (
                <div key={i} className="flex items-start justify-between relative">
                  {i !== 3 && <div className="absolute left-[7px] top-5 w-0.5 h-10 bg-white/5" />}
                  <div className="flex items-start gap-4">
                    <div className={`w-4 h-4 rounded-full mt-1 shrink-0 border-2 border-[#050505] ${
                      h.status === 'Success' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-red-500'
                    }`} />
                    <div>
                      <h4 className="text-sm font-bold text-white">{h.version}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-slate-500 font-mono">#{h.hash}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-700" />
                        <span className="text-[10px] text-slate-500">{h.time}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight 
                    onClick={() => handleHistoryItem(h.version)}
                    className="w-4 h-4 text-slate-700 hover:text-white cursor-pointer" 
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#11111a] to-[#0a0a0c] border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Server className="w-5 h-5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Infrastructure</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Region</span>
                <span className="text-white font-medium">AWS US-East-1</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Engine</span>
                <span className="text-white font-medium">ForgeX-Turbo-01</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Cold Start</span>
                <span className="text-white font-medium">~240ms</span>
              </div>
              <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Health</span>
                <div className="flex gap-0.5">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-3 h-4 rounded-sm bg-emerald-500/40 hover:bg-emerald-500 transition-colors" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deployment;
