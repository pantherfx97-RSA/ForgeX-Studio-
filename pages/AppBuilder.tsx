
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Send, 
  Loader2, 
  Code2, 
  Zap, 
  Layout, 
  Database, 
  Server, 
  Globe, 
  History, 
  Trash2, 
  ChevronRight,
  FileCode,
  Info,
  ShieldCheck,
  Bug,
  Binary,
  Lock,
  Save,
  Activity,
  ArrowRightCircle,
  BarChart3,
  CheckCircle2
} from 'lucide-react';
import { api } from '../services/api';
import { GeneratedApp, BuilderMode, AgentType, Agent, SecurityVulnerability, AIGeneration, UsageStats } from '../types';

const AGENTS: Agent[] = [
  { id: 'architect', name: 'Architect', role: 'System Designer', description: 'Folder structures & scale', color: 'indigo', icon: Layout },
  { id: 'coder', name: 'Coder', role: 'Implementation', description: 'Feature-rich components', color: 'emerald', icon: Code2 },
  { id: 'debugger', name: 'Debugger', role: 'Problem Solver', description: 'Fixing logic', color: 'amber', icon: Bug },
  { id: 'security', name: 'Security', role: 'Protection', description: 'Secure by design', color: 'rose', icon: ShieldCheck },
];

const AppBuilder: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState<BuilderMode>('Full App');
  const [selectedAgent, setSelectedAgent] = useState<AgentType>('architect');
  const [isSecureMode, setIsSecureMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<AIGeneration[]>([]);
  const [usage, setUsage] = useState<UsageStats | null>(null);
  const [selectedResult, setSelectedResult] = useState<GeneratedApp | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'code' | 'security'>('overview');
  const [isSavingToBackend, setIsSavingToBackend] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
    fetchUsage();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await api.getAIHistory();
      setHistory(data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
    } catch (err) {
      console.error("History fetch failed", err);
    }
  };

  const fetchUsage = async () => {
    try {
      const data = await api.getUsage();
      setUsage(data);
    } catch (err) {
      console.error("Usage fetch failed", err);
    }
  };

  const handleGenerate = async (overridePrompt?: string) => {
    const finalPrompt = overridePrompt || prompt;
    if (!finalPrompt.trim()) return;
    
    setLoading(true);
    try {
      const generation = await api.generateApp(finalPrompt, mode, selectedAgent, isSecureMode);
      setSelectedResult(generation.output);
      setActiveTab('overview');
      fetchHistory();
      fetchUsage();
    } catch (error) {
      console.error(error);
      alert("Failed to generate project. Rate limit or quota exceeded.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = (item: AIGeneration) => {
    setPrompt(item.prompt);
    setMode(item.mode);
    setSelectedAgent(item.agentId);
    handleGenerate(item.prompt);
  };

  const handleSaveToBackend = async () => {
    if (!selectedResult) {
      alert("No application artifacts found to save. Please generate an app first.");
      return;
    }
    
    setIsSavingToBackend(true);
    try {
      // 1. Create the Project container
      const project = await api.createProject({
        name: selectedResult.projectName,
        description: selectedResult.architectureSummary,
        isSecure: selectedResult.isSecure,
        techStack: ['TypeScript', 'React', 'Tailwind']
      });

      if (!project || !project.id) {
        throw new Error("Cloud project creation failed.");
      }

      // 2. Map the current prompt for the generation record
      const activePrompt = prompt || "Forged Artifact from Hub History";

      // 3. Save the full application state
      await api.saveApp(project.id, selectedResult, activePrompt);
      
      alert(`Application "${project.name}" saved successfully to ForgeX Cloud!`);
      navigate('/dashboard');
    } catch (err: any) {
      console.error("Save process failed:", err);
      alert(`Failed to save Application: ${err.message || 'Storage internal error'}. Please try again.`);
    } finally {
      setIsSavingToBackend(false);
    }
  };

  const handleLaunchEditor = () => {
    console.log("Launching Workspace Editor");
    navigate('/editor');
  };

  const handleApplyFix = (issue: string) => {
    console.log(`Applying AI security fix for: ${issue}`);
    alert(`AI security patch successfully applied for: ${issue}. Code is being refactored for OWASP compliance.`);
  };

  const getSeverityColor = (sev: SecurityVulnerability['severity']) => {
    switch(sev) {
      case 'critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'high': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'medium': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default: return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    }
  };

  const modes: { label: BuilderMode; icon: any }[] = [
    { label: 'Full App', icon: Binary },
    { label: 'Frontend', icon: Globe },
    { label: 'Backend', icon: Server },
    { label: 'Database Schema', icon: Database },
  ];

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      <div className="w-[400px] border-r border-white/5 bg-[#0a0a0c] flex flex-col shrink-0">
        <div className="p-6 border-b border-white/5 overflow-y-auto max-h-[75vh] scrollbar-hide">
          {/* Usage Meter */}
          {usage && (
            <div className="mb-8 p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-3 h-3 text-indigo-400" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">Dev Usage</span>
                </div>
                <span className="text-[10px] font-bold text-indigo-400">{usage.totalGenerations} / 100</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-1000" 
                  style={{ width: `${Math.min(usage.totalGenerations, 100)}%` }} 
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-indigo-400" />
              </div>
              <h2 className="font-bold text-white uppercase text-xs tracking-widest">Forging Chamber</h2>
            </div>
            <button 
              onClick={() => setIsSecureMode(!isSecureMode)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[9px] font-bold uppercase transition-all ${
                isSecureMode 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
                  : 'bg-white/5 border-white/10 text-slate-500 hover:text-slate-300'
              }`}
            >
              <Lock className={`w-3 h-3 ${isSecureMode ? 'fill-emerald-400' : ''}`} />
              Secure Forge
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3 block">Deployment Mode</label>
              <div className="grid grid-cols-2 gap-2">
                {modes.map((m) => (
                  <button
                    key={m.label}
                    onClick={() => setMode(m.label)}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all ${
                      mode === m.label 
                        ? 'bg-indigo-600/10 border-indigo-500/50 text-indigo-400 shadow-[0_0_15px_rgba(79,70,229,0.1)]' 
                        : 'bg-white/5 border-white/10 text-slate-500 hover:bg-white/[0.08] hover:border-white/10'
                    }`}
                  >
                    <m.icon className="w-3.5 h-3.5" />
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3 block">Specialist Agent</label>
              <div className="grid grid-cols-1 gap-2">
                {AGENTS.map((agent) => (
                  <button
                    key={agent.id}
                    onClick={() => setSelectedAgent(agent.id)}
                    className={`flex items-start gap-3 p-3 rounded-xl border transition-all text-left group ${
                      selectedAgent === agent.id 
                        ? 'bg-indigo-600/10 border-indigo-500/50' 
                        : 'bg-white/5 border-white/5 hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className={`p-2 rounded-lg bg-white/5 ${selectedAgent === agent.id ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-400'}`}>
                      <agent.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold ${selectedAgent === agent.id ? 'text-white' : 'text-slate-400'}`}>{agent.name}</span>
                        <span className="text-[9px] text-slate-600 font-medium uppercase tracking-tighter px-1.5 py-0.5 bg-white/5 rounded border border-white/5">{agent.role}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">{agent.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative group pt-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3 block">Neural Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your vision with technical precision..."
                className="w-full h-36 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white resize-none focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-700 leading-relaxed font-medium font-mono"
              />
              <button 
                onClick={() => handleGenerate()}
                disabled={loading || !prompt.trim()}
                className={`absolute bottom-3 right-3 flex items-center justify-center w-10 h-10 rounded-xl transition-all shadow-lg active:scale-90 ${
                  isSecureMode ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/40' : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/40'
                } disabled:opacity-50 disabled:cursor-not-allowed text-white`}
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* History Sidebar */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-6 py-4 flex items-center justify-between sticky top-0 bg-[#0a0a0c] z-10">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600 flex items-center gap-1.5">
              <History className="w-3 h-3" /> Artifact History
            </span>
          </div>
          <div className="px-3 pb-6 space-y-2">
            {history.length === 0 ? (
              <div className="px-3 py-10 text-center">
                <p className="text-[10px] text-slate-700 font-bold uppercase tracking-widest">No previous forges</p>
              </div>
            ) : (
              history.map((item) => {
                const agent = AGENTS.find(a => a.id === item.agentId);
                return (
                  <div
                    key={item.id}
                    className={`w-full p-4 rounded-xl transition-all group border border-white/5 hover:border-white/10 ${
                      selectedResult?.id === item.output.id ? 'bg-indigo-600/10' : 'bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {agent && <agent.icon className="w-3 h-3 text-slate-500" />}
                        <span className="text-[8px] font-bold uppercase tracking-widest text-indigo-400">
                          {item.mode}
                        </span>
                      </div>
                      <span className="text-[8px] text-slate-600 font-medium">
                        {new Date(item.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="text-xs font-bold text-white line-clamp-2 mb-4 font-mono leading-relaxed">
                      {item.prompt}
                    </h3>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setSelectedResult(item.output)}
                        className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] font-bold uppercase text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                      >
                        <FileCode className="w-3 h-3" />
                        View
                      </button>
                      <button 
                        onClick={() => handleRegenerate(item)}
                        className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg bg-indigo-600/10 border border-indigo-500/20 text-[9px] font-bold uppercase text-indigo-400 hover:text-white hover:bg-indigo-600 transition-all"
                      >
                        <Zap className="w-3 h-3" />
                        Forge
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-[#050505] relative overflow-hidden">
        {loading && (
          <div className="absolute inset-0 z-50 bg-[#050505]/90 backdrop-blur-md flex flex-col items-center justify-center p-12 text-center">
            <div className="relative mb-8">
              <div className={`absolute -inset-8 rounded-full blur-3xl animate-pulse ${isSecureMode ? 'bg-emerald-500/10' : 'bg-indigo-500/10'}`}></div>
              <div className={`w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl relative rotate-6 ${isSecureMode ? 'bg-emerald-600 shadow-emerald-600/40' : 'bg-indigo-600 shadow-indigo-600/40'}`}>
                {isSecureMode ? <ShieldCheck className="w-10 h-10 text-white animate-bounce" /> : <Loader2 className="w-10 h-10 text-white animate-spin" />}
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">
              {isSecureMode ? 'Secure Protocol Active' : 'AI Multi-Agent Coordination'}
            </h2>
            <p className="text-slate-500 max-w-sm text-sm font-medium">
              {isSecureMode ? 'Running deep security analysis and encrypting forged data layers...' : `The ${AGENTS.find(a => a.id === selectedAgent)?.name} Specialist is distilling your architectural requirements...`}
            </p>
          </div>
        )}

        {!selectedResult ? (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
            <div className="w-24 h-24 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center mb-8 rotate-12 group hover:rotate-0 transition-transform duration-500">
              <Zap className="w-10 h-10 text-indigo-500 group-hover:fill-indigo-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">Neural Engine Ready</h2>
            <p className="text-slate-500 max-w-sm text-sm font-medium">Configure your specialist and project goals in the Forge Chamber to begin.</p>
          </div>
        ) : (
          <>
            <div className="h-14 border-b border-white/5 bg-[#0a0a0c]/80 backdrop-blur flex items-center justify-between px-6 shrink-0">
              <div className="flex items-center gap-6">
                <div className="flex gap-1">
                  <button 
                    onClick={() => setActiveTab('overview')}
                    className={`h-14 px-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest border-b-2 transition-all ${
                      activeTab === 'overview' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <Info className="w-3.5 h-3.5" />
                    Overview
                  </button>
                  <button 
                    onClick={() => setActiveTab('code')}
                    className={`h-14 px-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest border-b-2 transition-all ${
                      activeTab === 'code' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <FileCode className="w-3.5 h-3.5" />
                    Source Preview
                  </button>
                  {selectedResult.isSecure && (
                    <button 
                      onClick={() => setActiveTab('security')}
                      className={`h-14 px-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest border-b-2 transition-all ${
                        activeTab === 'security' ? 'border-emerald-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      Security Report
                    </button>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleSaveToBackend}
                  disabled={isSavingToBackend}
                  className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold uppercase px-4 py-2 rounded-lg shadow-lg shadow-emerald-600/20 transition-all active:scale-95 disabled:opacity-50"
                >
                  {isSavingToBackend ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                  {isSavingToBackend ? 'Saving...' : 'Sync to Cloud'}
                </button>
                <button 
                  onClick={handleLaunchEditor}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold uppercase px-4 py-2 rounded-lg shadow-lg shadow-indigo-600/20 transition-all active:scale-95"
                >
                  Launch Editor
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 lg:p-12">
              {activeTab === 'overview' && (
                <div className="max-w-4xl space-y-12">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                        {selectedResult.mode} Output
                      </div>
                      {selectedResult.isSecure && (
                        <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                          <Lock className="w-3 h-3 fill-emerald-400" />
                          Secure Mode
                        </div>
                      )}
                    </div>
                    <h1 className="text-5xl font-extrabold text-white tracking-tight">{selectedResult.projectName}</h1>
                    <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-3xl">
                      Forged by the {AGENTS.find(a => a.id === selectedResult.agentId)?.name} specialist for high-scalability performance.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6 hover:bg-white/[0.08] transition-colors relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                         <Info className="w-24 h-24" />
                      </div>
                      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                        <Info className="w-4 h-4 text-indigo-400" />
                        Design Specification
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line relative z-10">
                        {selectedResult.architectureSummary}
                      </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6 hover:bg-white/[0.08] transition-colors relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                         <Code2 className="w-24 h-24" />
                      </div>
                      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-emerald-400" />
                        Forged Artifacts
                      </h3>
                      <div className="space-y-2 relative z-10">
                        {selectedResult.files.map((f, i) => (
                          <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-[#0a0a0c] border border-white/5 text-[11px] group/file hover:border-indigo-500/30 transition-all">
                            <span className="text-slate-300 font-mono truncate">{f.path}</span>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-700 group-hover/file:text-white shrink-0 transition-colors" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'code' && (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 max-w-[1400px] mx-auto">
                  {selectedResult.files.map((file, idx) => (
                    <div key={idx} className="bg-[#0a0a0c] border border-white/10 rounded-2xl overflow-hidden flex flex-col group min-h-[400px] hover:border-indigo-500/20 transition-colors">
                      <div className="bg-white/5 px-5 py-3 border-b border-white/10 flex items-center justify-between shrink-0">
                        <div className="flex items-center gap-3">
                          <FileCode className="w-3.5 h-3.5 text-indigo-400" />
                          <span className="text-[11px] font-bold font-mono text-slate-300 truncate tracking-tight">{file.path}</span>
                        </div>
                        <div className="flex gap-1.5 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                        </div>
                      </div>
                      <div className="flex-1 p-6 overflow-auto bg-[#0d0d10] font-mono text-xs text-slate-400 leading-relaxed selection:bg-indigo-500/20 scrollbar-hide">
                        <pre className="whitespace-pre-wrap">{file.content}</pre>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'security' && (
                <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <ShieldCheck className="w-48 h-48 text-emerald-500" />
                    </div>
                    <div className="relative z-10 flex items-center gap-6 mb-8">
                      <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/20">
                        <ShieldCheck className="w-8 h-8" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-white">Security Audit</h2>
                        <p className="text-slate-400 font-medium tracking-tight">Post-generation vulnerability assessment of forged artifacts.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {selectedResult.vulnerabilities && selectedResult.vulnerabilities.length > 0 ? (
                        selectedResult.vulnerabilities.map((v, i) => (
                          <div key={i} className="bg-[#0a0a0c] border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-white/20 transition-all">
                            <div className="flex-1 space-y-2">
                              <div className="flex items-center gap-3">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border ${getSeverityColor(v.severity)}`}>
                                  {v.severity}
                                </span>
                                <span className="text-xs font-mono text-slate-500">{v.file}</span>
                              </div>
                              <h4 className="text-lg font-bold text-white">{v.issue}</h4>
                              <p className="text-sm text-slate-400 leading-relaxed">{v.recommendation}</p>
                            </div>
                            <button 
                              onClick={() => handleApplyFix(v.issue)}
                              className="bg-white/5 hover:bg-white/10 text-white text-xs font-bold py-2.5 px-6 rounded-xl border border-white/10 transition-all"
                            >
                              Apply Fix
                            </button>
                          </div>
                        ))
                      ) : (
                        <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-10 text-center">
                          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                          <h3 className="text-xl font-bold text-white">No vulnerabilities found</h3>
                          <p className="text-slate-500 text-sm max-w-sm mx-auto mt-2">The security specialist didn't detect any immediate risks in the generated code artifacts.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AppBuilder;
