
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Terminal, 
  ArrowRight, 
  Play, 
  Zap, 
  Code2, 
  Database, 
  Rocket, 
  CheckCircle2, 
  ChevronRight,
  Github,
  Twitter,
  Linkedin,
  Cpu,
  ShieldCheck,
  Layout,
  Globe,
  User,
  Users,
  Activity,
  History,
  Star,
  Loader2,
  Lock,
  Search,
  Plus,
  BarChart3,
  Layers,
  Monitor,
  Command,
  Mail
} from 'lucide-react';
import { api } from '../services/api';

const StatCounter: React.FC<{ label: string; value: number; suffix?: string; icon: any }> = ({ label, value, suffix = "", icon: Icon }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    let totalMilisecondDuraton = 2000;
    const timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="flex flex-col items-center p-8 rounded-3xl bg-white/[0.02] border border-white/5 relative group hover:bg-white/5 transition-all">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-[#0a0a0c] border border-white/10 flex items-center justify-center text-indigo-500 shadow-xl group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <div className="mt-4 text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">{label}</div>
      <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
    </div>
  );
};

const Landing: React.FC = () => {
  const [waitlistData, setWaitlistData] = useState({ name: '', email: '', role: 'Developer' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.joinWaitlist(waitlistData);
      setIsSubmitted(true);
    } catch (err) {
      console.error('Waitlist submission failed:', err);
      alert('Failed to join the waitlist. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWatchDemo = () => {
    console.log("Playing ForgeX Demo");
    alert("Demo Experience: The video walkthrough of ForgeX Studio is currently being rendered. Experience the live product now by clicking 'Get Started'!");
  };

  return (
    <div className="bg-[#050505] text-slate-200 min-h-screen font-sans selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 h-20 border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl z-50 flex items-center justify-between px-8 lg:px-16">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <Terminal className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-white">ForgeX</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          <a href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Features</a>
          <a href="#problem" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Why ForgeX?</a>
          <Link to="/resources" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Hub</Link>
          <a href="#hype" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Community</a>
          <a href="#waitlist" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Join Waitlist</a>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-bold text-slate-400 hover:text-white px-4 transition-colors">Log In</Link>
          <Link to="/register" className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold px-6 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-8 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(79,70,229,0.15),transparent_70%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="w-3.5 h-3.5" />
            The Future of App Development is Here
          </div>
          <h1 className="text-6xl md:text-8xl font-extrabold text-white tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Forge the Future of <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">App Creation</span>
          </h1>
          <p className="text-slate-400 text-xl md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed font-medium animate-in fade-in slide-in-from-bottom-12 duration-700 delay-200">
            Build production-ready applications using high-performance AI agents, visual architects, and real-time code execution.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-16 duration-700 delay-300">
            <a href="#waitlist" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-indigo-600/30 active:scale-95">
              Join Waitlist
              <ArrowRight className="w-5 h-5" />
            </a>
            <button 
              onClick={handleWatchDemo}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all backdrop-blur-sm"
            >
              <Play className="w-5 h-5 fill-white" />
              Watch Demo
            </button>
          </div>
        </div>

        {/* Dashboard Preview - Upgraded for High Fidelity */}
        <div className="mt-24 max-w-6xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-[#0a0a0c] border border-white/10 rounded-[2.5rem] p-4 shadow-2xl overflow-hidden aspect-video">
            <div className="w-full h-full bg-[#050505] rounded-[2rem] border border-white/5 flex relative overflow-hidden">
               
               {/* Sidebar Mock */}
               <div className="w-64 h-full border-r border-white/5 bg-white/[0.02] p-6 flex flex-col gap-6">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                     <Terminal className="text-white w-5 h-5" />
                   </div>
                   <div className="w-24 h-4 bg-white/20 rounded" />
                 </div>
                 <div className="space-y-3">
                   {[
                     { icon: Layout, label: "Dashboard", active: true },
                     { icon: Cpu, label: "Neural Forge", active: false },
                     { icon: Code2, label: "Editor", active: false },
                     { icon: Database, label: "Storage", active: false },
                     { icon: Rocket, label: "Deploy", active: false },
                   ].map((item, i) => (
                     <div key={i} className={`flex items-center gap-3 p-2.5 rounded-xl border ${item.active ? 'bg-indigo-600/10 border-indigo-500/20 text-indigo-400' : 'border-transparent text-slate-500'}`}>
                       <item.icon className="w-4 h-4" />
                       <div className={`h-2 rounded bg-current ${item.active ? 'w-24' : 'w-20 opacity-20'}`} />
                     </div>
                   ))}
                 </div>
               </div>

               {/* Main Workspace Mock */}
               <div className="flex-1 flex flex-col">
                 <div className="h-16 border-b border-white/5 flex items-center justify-between px-8">
                   <div className="flex items-center gap-4">
                     <div className="w-48 h-8 bg-white/5 rounded-full border border-white/10 flex items-center px-4">
                       <Search className="w-3.5 h-3.5 text-slate-600" />
                     </div>
                   </div>
                   <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border border-white/10" />
                   </div>
                 </div>

                 <div className="p-8 space-y-8 flex-1 overflow-hidden">
                   <div className="flex items-center justify-between">
                     <div className="space-y-1">
                       <div className="h-6 w-48 bg-white/10 rounded" />
                       <div className="h-3 w-32 bg-white/5 rounded" />
                     </div>
                     <div className="w-32 h-10 bg-indigo-600 rounded-xl flex items-center justify-center gap-2">
                       <Plus className="w-4 h-4 text-white" />
                       <div className="w-12 h-3 bg-white/20 rounded" />
                     </div>
                   </div>

                   <div className="grid grid-cols-3 gap-6">
                     {[
                       { title: "E-Commerce API", tag: "Deployed", color: "text-emerald-400", bg: "bg-emerald-500/10" },
                       { title: "Neural Chat UI", tag: "Building", color: "text-amber-400", bg: "bg-amber-500/10" },
                       { title: "Auth Protocol", tag: "Draft", color: "text-slate-400", bg: "bg-white/5" },
                     ].map((card, i) => (
                       <div key={i} className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 space-y-4 hover:border-indigo-500/30 transition-all">
                         <div className="flex justify-between">
                           <div className={`px-2 py-1 rounded text-[8px] font-bold uppercase tracking-widest ${card.bg} ${card.color}`}>
                             {card.tag}
                           </div>
                           <Activity className="w-3 h-3 text-slate-700" />
                         </div>
                         <div className="h-4 w-3/4 bg-white/10 rounded" />
                         <div className="flex gap-1.5">
                           <div className="w-5 h-5 rounded-full bg-white/5" />
                           <div className="w-5 h-5 rounded-full bg-white/5" />
                           <div className="w-5 h-5 rounded-full bg-white/5" />
                         </div>
                       </div>
                     ))}
                   </div>

                   {/* Activity Graph Mock */}
                   <div className="flex-1 bg-indigo-500/5 rounded-3xl border border-indigo-500/20 p-8 flex flex-col relative overflow-hidden group">
                     <div className="flex items-center justify-between mb-8 relative z-10">
                        <div className="flex items-center gap-3">
                          <BarChart3 className="w-5 h-5 text-indigo-400" />
                          <div className="h-4 w-40 bg-white/10 rounded" />
                        </div>
                        <div className="flex gap-2">
                          <div className="w-20 h-6 bg-white/5 rounded-lg" />
                        </div>
                     </div>
                     <div className="flex-1 flex items-end gap-3 px-4 relative z-10">
                       {[40, 70, 45, 90, 65, 80, 50, 85, 95, 60, 75, 55].map((h, i) => (
                         <div 
                           key={i} 
                           className="flex-1 bg-gradient-to-t from-indigo-600/40 to-indigo-400/80 rounded-t-lg transition-all duration-1000"
                           style={{ height: `${h}%` }}
                         />
                       ))}
                     </div>
                     <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-50" />
                   </div>
                 </div>
               </div>

               {/* Right Agent Panel Mock */}
               <div className="w-80 h-full border-l border-white/5 bg-white/[0.01] p-6 flex flex-col gap-8">
                 <div className="space-y-4">
                   <div className="flex items-center gap-2">
                     <Sparkles className="w-4 h-4 text-indigo-400" />
                     <div className="h-3 w-32 bg-white/10 rounded" />
                   </div>
                   <div className="bg-white/5 rounded-2xl p-4 border border-white/5 space-y-3">
                     <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                       <div className="h-2 w-24 bg-white/20 rounded" />
                     </div>
                     <div className="space-y-1.5">
                       <div className="h-2 w-full bg-white/5 rounded" />
                       <div className="h-2 w-full bg-white/5 rounded" />
                       <div className="h-2 w-2/3 bg-white/5 rounded" />
                     </div>
                   </div>
                 </div>

                 <div className="space-y-4">
                   <div className="h-3 w-24 bg-white/5 rounded" />
                   <div className="space-y-2">
                     {[1,2,3].map(i => (
                       <div key={i} className="h-10 w-full bg-white/5 rounded-xl border border-white/5 flex items-center px-4 gap-3">
                         <div className="w-4 h-4 rounded bg-white/10" />
                         <div className="h-2 w-32 bg-white/10 rounded" />
                       </div>
                     ))}
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-32 px-8 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Software Engineering is Broken</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed font-medium">
              We've over-complicated the path from idea to production. Developers are drowning in infrastructure complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "The Context Switch", desc: "Shuffling between VS Code, Docker, GitHub, and Jira kills flow state.", icon: Monitor },
              { title: "The Boilerplate Loop", desc: "Spending days setting up environments instead of building core features.", icon: Command },
              { title: "Infrastructure Hell", desc: "Provisioning databases, auth, and CI/CD shouldn't take a senior DevOps engineer.", icon: Layers },
            ].map((p, i) => (
              <div key={i} className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:border-indigo-500/30 transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-indigo-600/20 group-hover:text-indigo-400 transition-all border border-white/5">
                  <p.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{p.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-8 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">The Modern Studio Workflow</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
              ForgeX integrates every stage of the lifecycle into a single, AI-orchestrated environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 rounded-[3rem] bg-gradient-to-br from-indigo-600/10 via-transparent to-transparent border border-white/10 group hover:border-indigo-500/40 transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-all">
                <Cpu className="w-32 h-32" />
              </div>
              <div className="flex items-center gap-5 mb-10">
                <div className="w-16 h-16 rounded-[1.25rem] bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-600/50 border border-white/10">
                  <Cpu className="text-white w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-white tracking-tight">Neural Forge</h3>
              </div>
              <p className="text-slate-400 text-xl leading-relaxed mb-10 font-medium tracking-tight">
                Translate high-level concepts into deep system architectures. Our engine handles scaffolding, schemas, and logic instantly.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                {['Atomic Architecture', 'TypeScript First', 'Automated Docs', 'Scalable Patterns'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-bold text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/30">
                      <CheckCircle2 className="w-3 h-3 text-indigo-400" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-10 rounded-[3rem] bg-gradient-to-br from-purple-600/10 via-transparent to-transparent border border-white/10 group hover:border-purple-500/40 transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-all">
                <Database className="w-32 h-32" />
              </div>
              <div className="flex items-center gap-5 mb-10">
                <div className="w-16 h-16 rounded-[1.25rem] bg-purple-600 flex items-center justify-center shadow-2xl shadow-purple-600/50 border border-white/10">
                  <Database className="text-white w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-white tracking-tight">Live Workspace</h3>
              </div>
              <p className="text-slate-400 text-xl leading-relaxed mb-10 font-medium tracking-tight">
                Every project comes with managed infrastructure. SQL databases, auth layers, and edge runtimes are ready by default.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                {['Managed Postgres', 'Edge Compute', 'Instant Auth', 'Built-in CMS'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-bold text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/30">
                      <CheckCircle2 className="w-3 h-3 text-purple-400" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hype & Social Proof Section */}
      <section id="hype" className="py-32 px-8 relative bg-white/[0.01]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-6 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <Star className="w-3 h-3 fill-emerald-400" />
              The Developer Elite
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-white tracking-tight mb-8">
              Forge the Impossible
            </h2>
            <p className="text-slate-400 text-xl font-medium tracking-tight max-w-2xl leading-relaxed">
              Don't just write code. Architect entire worlds with AI precision and production-grade reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
            <StatCounter label="Projects Forged" value={14208} suffix="+" icon={Cpu} />
            <StatCounter label="Global Developers" value={2850} suffix="+" icon={Users} />
            <StatCounter label="Production Deployments" value={89340} suffix="+" icon={Activity} />
          </div>

          <div className="bg-gradient-to-r from-indigo-600/20 via-white/5 to-emerald-600/20 border border-white/5 rounded-[4rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
            
            <div className="space-y-6 text-center md:text-left relative z-10 max-w-lg">
              <div className="text-indigo-400 font-bold text-sm tracking-[0.2em] uppercase">Private Beta Access</div>
              <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">Ready to build the future?</h3>
              <p className="text-slate-400 text-lg leading-relaxed">Early adopters get lifetime access to ForgeX Studio's premium neural compute tier.</p>
            </div>
            
            <div className="relative z-10">
              <div className="relative">
                <div className="absolute -inset-10 rounded-full bg-indigo-500/20 blur-3xl animate-pulse" />
                <div className="w-40 h-40 rounded-[2.5rem] bg-[#0a0a0c] border border-white/10 flex items-center justify-center rotate-6 group-hover:rotate-0 transition-transform duration-700 shadow-2xl relative">
                  <Zap className="w-16 h-16 text-indigo-500 fill-indigo-500/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="py-32 px-8 relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-b from-indigo-600/20 to-indigo-600/5 border border-indigo-500/20 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
            
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">Secure Your Entry</h2>
            <p className="text-slate-400 text-xl mb-16 max-w-xl mx-auto leading-relaxed font-medium">
              ForgeX is scaling up. Join the waitlist for priority access to our private production clusters.
            </p>

            {isSubmitted ? (
              <div className="animate-in zoom-in-95 duration-500 py-10">
                <div className="w-24 h-24 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-8 border border-emerald-500/20 shadow-2xl shadow-emerald-500/20">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">Authorization Confirmed</h3>
                <p className="text-slate-500 text-lg font-medium">Verification email sent. Welcome to the Forge.</p>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="space-y-6 max-w-md mx-auto">
                <div className="grid grid-cols-1 gap-4">
                  <div className="relative group">
                    <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                    <input
                      type="text"
                      required
                      disabled={isSubmitting}
                      placeholder="Your Name"
                      className="w-full bg-[#050505] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all disabled:opacity-50 font-medium"
                      value={waitlistData.name}
                      onChange={(e) => setWaitlistData({...waitlistData, name: e.target.value})}
                    />
                  </div>
                  <div className="relative group">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                    <input
                      type="email"
                      required
                      disabled={isSubmitting}
                      placeholder="Email Address"
                      className="w-full bg-[#050505] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all disabled:opacity-50 font-medium"
                      value={waitlistData.email}
                      onChange={(e) => setWaitlistData({...waitlistData, email: e.target.value})}
                    />
                  </div>
                  <div className="relative group">
                    <Layers className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                    <select 
                      disabled={isSubmitting}
                      className="w-full bg-[#050505] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none disabled:opacity-50 font-medium"
                      value={waitlistData.role}
                      onChange={(e) => setWaitlistData({...waitlistData, role: e.target.value})}
                    >
                      <option>Developer</option>
                      <option>Tech Founder</option>
                      <option>Student</option>
                      <option>Executive</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black text-lg py-5 rounded-2xl shadow-2xl shadow-indigo-600/30 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 uppercase tracking-widest"
                >
                  {isSubmitting ? (
                    <><Loader2 className="w-6 h-6 animate-spin" /> Verifying...</>
                  ) : (
                    <>Join the Forge <ArrowRight className="w-5 h-5" /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-8 border-t border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-1 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
                <Terminal className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-2xl text-white tracking-tight">ForgeX</span>
            </div>
            <p className="text-slate-500 text-lg leading-relaxed font-medium">
              Empowering the next generation of engineers to build production apps at the speed of thought.
            </p>
            <div className="flex gap-5">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:bg-indigo-600/20 hover:border-indigo-500/30 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {[
            { 
              title: "Product", 
              links: [
                { name: "Neural Forge", path: "/resources#neural-forge" },
                { name: "Studio Workspace", path: "/resources#studio-workspace" },
                { name: "Edge Deploy", path: "/resources#edge-deploy" },
                { name: "Enterprise", path: "/resources#enterprise" },
                { name: "Pricing", path: "/resources#pricing" }
              ] 
            },
            { 
              title: "Resources", 
              links: [
                { name: "Documentation", path: "/resources#documentation" },
                { name: "API Reference", path: "/resources#api-reference" },
                { name: "Showcase", path: "/resources#showcase" },
                { name: "Blog", path: "/resources#blog" },
                { name: "Community", path: "/resources#community" }
              ] 
            },
            { 
              title: "Legal", 
              links: [
                { name: "Terms", path: "/resources#terms" },
                { name: "Privacy", path: "/resources#privacy" },
                { name: "Cookies", path: "/resources#cookies" },
                { name: "Licenses", path: "/resources#licenses" },
                { name: "Security", path: "/resources#security-legal" }
              ] 
            }
          ].map((col, idx) => (
            <div key={idx} className="space-y-8">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white">{col.title}</h4>
              <ul className="space-y-5">
                {col.links.map((link, lidx) => (
                  <li key={lidx}>
                    <Link to={link.path} className="text-slate-500 hover:text-white transition-colors font-medium text-lg leading-none">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 pt-10 border-t border-white/5">
          <p className="text-sm font-bold uppercase tracking-widest text-slate-600">© 2025 ForgeX Studio Inc. Built for Scale.</p>
          <div className="flex gap-8 items-center">
            <span className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-widest text-emerald-500">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              Systems Online
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

const Sparkles = (props: any) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </svg>
);

const Clock = (props: any) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const Mail = (props: any) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export default Landing;
