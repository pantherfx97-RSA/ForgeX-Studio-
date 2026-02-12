
import React, { useEffect, useState } from 'react';
import { 
  Book, 
  Settings, 
  Rocket, 
  Newspaper, 
  Users, 
  ChevronRight, 
  ArrowLeft,
  Search,
  ExternalLink,
  Sparkles,
  Terminal,
  Cpu,
  Layout,
  Cloud,
  ShieldCheck,
  CreditCard,
  FileText,
  Lock,
  Cookie,
  Award
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Resources: React.FC = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'product' | 'resources' | 'legal'>('resources');

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash) {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Auto-switch tab based on target ID if necessary
        if (['neural-forge', 'studio-workspace', 'edge-deploy', 'enterprise', 'pricing'].includes(hash)) setActiveTab('product');
        if (['documentation', 'api-reference', 'showcase', 'blog', 'community'].includes(hash)) setActiveTab('resources');
        if (['terms', 'privacy', 'cookies', 'licenses', 'security-legal'].includes(hash)) setActiveTab('legal');
      }
    }
  }, [location]);

  const handleExplore = (id: string) => {
    console.log(`Exploring: ${id}`);
    alert(`The detailed view for "${id}" is being updated with the latest v2.5 specifications. Stay tuned!`);
  };

  const productSections = [
    {
      id: 'neural-forge',
      title: '1️⃣ Neural Forge',
      shortDesc: 'AI-powered app builder for rapid development.',
      fullContent: 'Neural Forge is the core AI engine of ForgeX Studio. Simply describe your app, and Neural Forge generates the full frontend, backend, database schema, and deployment-ready project — all in one workspace. Perfect for developers, founders, and innovators.',
      icon: Cpu,
      color: 'indigo'
    },
    {
      id: 'studio-workspace',
      title: '2️⃣ Studio Workspace',
      shortDesc: 'Code, design, and manage projects in one place.',
      fullContent: 'The Studio Workspace is ForgeX’s central hub for developers. It includes a code editor, visual drag-and-drop UI builder, project management dashboard, and AI assistant sidebar — everything you need to build, test, and deploy apps efficiently.',
      icon: Layout,
      color: 'emerald'
    },
    {
      id: 'edge-deploy',
      title: '3️⃣ Edge Deploy',
      shortDesc: 'One-click deployment to cloud or local servers.',
      fullContent: 'Edge Deploy allows users to deploy applications from ForgeX Studio to cloud or edge environments instantly. Manage multiple environments, track deployment logs, and push updates with a single click — secure and scalable for production.',
      icon: Cloud,
      color: 'purple'
    },
    {
      id: 'enterprise',
      title: '4️⃣ Enterprise',
      shortDesc: 'Enterprise-grade solutions for teams and organizations.',
      fullContent: 'ForgeX Studio Enterprise offers team collaboration, role-based access control, audit logs, multi-project management, and enhanced security. Designed for companies who need reliable AI-powered app development at scale.',
      icon: ShieldCheck,
      color: 'blue'
    },
    {
      id: 'pricing',
      title: '5️⃣ Pricing',
      shortDesc: 'Flexible plans for builders of all sizes.',
      fullContent: 'ForgeX Studio offers subscription plans tailored for individual developers, startups, and enterprises. Choose the plan that fits your needs, whether it’s experimenting with AI builds or scaling multiple apps across teams.',
      icon: CreditCard,
      color: 'amber'
    }
  ];

  const resourceSections = [
    {
      id: 'documentation',
      title: '📘 Documentation',
      shortDesc: 'Learn how to use ForgeX Studio to build, deploy, and scale AI-powered applications.',
      fullContent: 'The ForgeX Studio Documentation provides step-by-step guides, tutorials, and technical references to help you build applications using AI prompts, visual tools, and real code. Whether you’re a beginner or an advanced developer, our documentation covers everything from project setup to deployment and scaling.',
      icon: Book,
      color: 'indigo'
    },
    {
      id: 'api-reference',
      title: '⚙️ API Reference',
      shortDesc: 'Explore ForgeX Studio APIs for building, automating, and integrating apps.',
      fullContent: 'The ForgeX Studio API Reference provides detailed information about available endpoints, authentication methods, request formats, and response structures. Developers can use our APIs to automate workflows, manage projects, trigger AI builds, and integrate ForgeX capabilities into external systems.',
      icon: Settings,
      color: 'emerald'
    },
    {
      id: 'showcase',
      title: '🚀 Showcase',
      shortDesc: 'Discover apps built using ForgeX Studio.',
      fullContent: 'The ForgeX Showcase highlights real applications created using ForgeX Studio. Explore how developers, startups, and students are using AI to build full-stack apps faster than ever. Get inspired, learn from real examples, and see what’s possible with ForgeX.',
      icon: Rocket,
      color: 'amber'
    },
    {
      id: 'blog',
      title: '📰 Blog',
      shortDesc: 'Insights on AI development, product building, and the future of software creation.',
      fullContent: 'The ForgeX Blog shares product updates, development tutorials, AI trends, and startup insights. Learn how to build smarter, ship faster, and stay ahead in the AI-powered development era.',
      icon: Newspaper,
      color: 'purple'
    },
    {
      id: 'community',
      title: '👥 Community',
      shortDesc: 'Connect with other ForgeX builders and developers.',
      fullContent: 'Join the ForgeX Community to collaborate, ask questions, share projects, and get early access to new features. Connect with developers, founders, and AI builders shaping the future of software.',
      icon: Users,
      color: 'rose'
    }
  ];

  const legalSections = [
    {
      id: 'terms',
      title: '1️⃣ Terms',
      shortDesc: 'Terms of use for ForgeX Studio.',
      fullContent: 'Read the ForgeX Studio Terms of Service to understand your rights, obligations, and how you can safely use our platform. Covers account usage, intellectual property, and service rules.',
      icon: FileText,
      color: 'slate'
    },
    {
      id: 'privacy',
      title: '2️⃣ Privacy',
      shortDesc: 'How we handle your data.',
      fullContent: 'ForgeX Studio Privacy Policy explains what data we collect, how we use it, and how we protect your information. Transparency and user security are our top priorities.',
      icon: Lock,
      color: 'emerald'
    },
    {
      id: 'cookies',
      title: '3️⃣ Cookies',
      shortDesc: 'Cookie usage on ForgeX Studio.',
      fullContent: 'Learn how ForgeX Studio uses cookies for analytics, user experience, and platform functionality. Manage your preferences anytime.',
      icon: Cookie,
      color: 'amber'
    },
    {
      id: 'licenses',
      title: '4️⃣ Licenses',
      shortDesc: 'Software licenses and open-source usage.',
      fullContent: 'ForgeX Studio leverages open-source technologies and proprietary components. The Licenses page details which licenses govern the software and tools included in the platform.',
      icon: Award,
      color: 'indigo'
    },
    {
      id: 'security-legal',
      title: '5️⃣ Security',
      shortDesc: 'Security practices and safeguards.',
      fullContent: 'ForgeX Studio Security explains the measures we take to keep your apps, data, and AI projects safe — including encryption, secure authentication, and best-in-class infrastructure practices.',
      icon: ShieldCheck,
      color: 'rose'
    }
  ];

  const renderSection = (sections: any[]) => (
    <div className="grid grid-cols-1 gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {sections.map((section) => (
        <section 
          key={section.id} 
          id={section.id}
          className="scroll-mt-32 group relative p-8 md:p-10 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden"
        >
          <div className={`absolute top-0 right-0 w-64 h-64 blur-[100px] opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none bg-${section.color}-500`} />
          
          <div className="flex flex-col md:flex-row gap-10 relative z-10">
            <div className={`w-20 h-20 rounded-[1.5rem] border flex items-center justify-center shrink-0 shadow-2xl transition-transform group-hover:scale-105 duration-500 ${
              section.color === 'indigo' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400 shadow-indigo-500/10' :
              section.color === 'emerald' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-emerald-500/10' :
              section.color === 'amber' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400 shadow-amber-500/10' :
              section.color === 'purple' ? 'bg-purple-500/10 border-purple-500/20 text-purple-400 shadow-purple-500/10' : 
              section.color === 'blue' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400 shadow-blue-500/10' : 
              section.color === 'slate' ? 'bg-slate-500/10 border-slate-500/20 text-slate-400 shadow-slate-500/10' : 
              'bg-rose-500/10 border-rose-500/20 text-rose-400 shadow-rose-500/10'
            }`}>
              <section.icon className="w-10 h-10" />
            </div>
            
            <div className="space-y-4 flex-1">
              <div>
                <h2 className="text-3xl font-black text-white mb-2 tracking-tight">{section.title}</h2>
                <p className="text-indigo-400 font-bold text-xs uppercase tracking-[0.2em] mb-4">
                  {section.shortDesc}
                </p>
                <div className="h-[1px] w-20 bg-white/10 group-hover:w-full transition-all duration-700" />
              </div>
              
              <p className="text-slate-400 text-lg leading-relaxed font-medium">
                {section.fullContent}
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <button 
                  onClick={() => handleExplore(section.id)}
                  className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-bold py-3 px-6 rounded-2xl border border-white/10 transition-all group/btn"
                >
                  Learn More
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <div className="relative pt-20 pb-8 px-8 overflow-hidden border-b border-white/5 bg-[#0a0a0c]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-white transition-colors mb-12 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Return to Studio
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4">
                ForgeX <span className="text-indigo-500">Hub</span>
              </h1>
              <p className="text-slate-500 text-xl font-medium leading-relaxed">
                The ultimate companion for AI-powered development. Explore our ecosystem, documentation, and legal framework.
              </p>
            </div>
            
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
              <input 
                type="text" 
                placeholder="Search hub..."
                className="bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-sm w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-700"
              />
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-1 bg-white/5 p-1 rounded-2xl border border-white/10 w-fit">
            {(['product', 'resources', 'legal'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                  activeTab === tab 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto py-16 px-8">
        {activeTab === 'product' && renderSection(productSections)}
        {activeTab === 'resources' && renderSection(resourceSections)}
        {activeTab === 'legal' && renderSection(legalSections)}

        {/* Dynamic CTA */}
        <div className="mt-32 bg-gradient-to-br from-indigo-600/20 via-white/5 to-emerald-600/20 border border-white/5 rounded-[4rem] p-16 text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <div className="w-16 h-16 rounded-3xl bg-[#0a0a0c] flex items-center justify-center mx-auto border border-white/10 shadow-2xl group-hover:rotate-12 transition-transform duration-500">
              <Sparkles className="w-8 h-8 text-indigo-400" />
            </div>
            <h3 className="text-4xl font-black text-white tracking-tight">Accelerate Your Workflow</h3>
            <p className="text-slate-400 text-xl font-medium leading-relaxed">
              Don't just read about it. Experience the future of software engineering today with our production-ready AI clusters.
            </p>
            <Link to="/builder" className="inline-flex items-center gap-3 bg-white text-black font-black text-lg py-4 px-10 rounded-2xl shadow-2xl transition-all hover:bg-indigo-50 active:scale-95 uppercase tracking-widest">
              Forge Project Now
              <Terminal className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Support Info */}
      <div className="max-w-6xl mx-auto py-12 px-8 border-t border-white/5 text-center">
         <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">
           Last Hub Synchronization: {new Date().toLocaleDateString()} — v2.5.0 STABLE
         </p>
      </div>
    </div>
  );
};

export default Resources;
