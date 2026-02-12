
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Shield, 
  Key, 
  CreditCard, 
  Bell, 
  Zap,
  LogOut,
  Lock,
  ShieldCheck,
  Eye,
  EyeOff,
  Activity,
  Fingerprint
} from 'lucide-react';

const Settings: React.FC = () => {
  const [secureDefault, setSecureDefault] = useState(true);
  const [hideSecrets, setHideSecrets] = useState(true);
  const [encryptionStatus] = useState('AES-256 Active');
  const navigate = useNavigate();

  const handleLogout = () => {
    console.log("Signing out from ForgeX");
    localStorage.removeItem('forgex_token');
    window.location.href = '/'; // Full refresh to clear states
  };

  const handleConfigure = (section: string) => {
    console.log(`Configuring settings for: ${section}`);
    alert(`Configuration portal for "${section}" is currently under maintenance. Estimated uptime: Q2 2025.`);
  };

  const sections = [
    { name: 'Profile', icon: User, desc: 'Manage your public persona and avatars.' },
    { name: 'Security', icon: Shield, desc: '2FA, password management and sessions.' },
    { name: 'API Keys', icon: Key, desc: 'Manage access keys for ForgeX CLI.' },
    { name: 'Billing', icon: CreditCard, desc: 'Usage-based invoices and payment methods.' },
    { name: 'Notifications', icon: Bell, desc: 'Email and push alert preferences.' },
    { name: 'Integrations', icon: Zap, desc: 'Connect Github, Slack, and AWS.' },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto animate-in fade-in duration-500 scroll-smooth pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">System Settings</h1>
          <p className="text-slate-500 text-sm mt-1">Configure your development environment and account preferences.</p>
        </div>
        <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Platform Secure</span>
        </div>
      </div>

      <div className="space-y-12">
        {/* Security Health Dashboard */}
        <section className="bg-indigo-600/5 border border-indigo-500/20 rounded-3xl p-8">
           <div className="flex items-center gap-3 mb-8">
             <Activity className="w-5 h-5 text-indigo-400" />
             <h2 className="text-xs font-bold uppercase tracking-widest text-white">Security Infrastructure Status</h2>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
             <div className="space-y-1">
               <p className="text-[10px] font-bold text-slate-500 uppercase">Encryption Engine</p>
               <p className="text-sm font-bold text-white flex items-center gap-2">
                 <Lock className="w-3 h-3 text-indigo-400" /> {encryptionStatus}
               </p>
             </div>
             <div className="space-y-1">
               <p className="text-[10px] font-bold text-slate-500 uppercase">Rate Limiter</p>
               <p className="text-sm font-bold text-emerald-400">30 Requests/min (Active)</p>
             </div>
             <div className="space-y-1">
               <p className="text-[10px] font-bold text-slate-500 uppercase">Vault Persistence</p>
               <p className="text-sm font-bold text-white flex items-center gap-2">
                 <Fingerprint className="w-3 h-3 text-indigo-400" /> Enabled (Local KMS)
               </p>
             </div>
           </div>
        </section>

        {/* Security Feature Flags */}
        <section>
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5" />
            ForgeX Shield Configuration
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div 
              onClick={() => setSecureDefault(!secureDefault)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer group ${
                secureDefault ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-white/5 border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <ShieldCheck className={`w-8 h-8 ${secureDefault ? 'text-emerald-400' : 'text-slate-600'}`} />
                <div className={`w-10 h-5 rounded-full relative transition-colors ${secureDefault ? 'bg-emerald-500' : 'bg-slate-700'}`}>
                  <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${secureDefault ? 'left-6' : 'left-1'}`} />
                </div>
              </div>
              <h4 className="font-bold text-white mb-1">Auto-Security Scan</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Automatically trigger a deep security audit after every project forge.</p>
            </div>

            <div 
              onClick={() => setHideSecrets(!hideSecrets)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer group ${
                hideSecrets ? 'bg-indigo-500/5 border-indigo-500/20' : 'bg-white/5 border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                {hideSecrets ? <EyeOff className="w-8 h-8 text-indigo-400" /> : <Eye className="w-8 h-8 text-slate-600" />}
                <div className={`w-10 h-5 rounded-full relative transition-colors ${hideSecrets ? 'bg-indigo-500' : 'bg-slate-700'}`}>
                  <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${hideSecrets ? 'left-6' : 'left-1'}`} />
                </div>
              </div>
              <h4 className="font-bold text-white mb-1">Secret Masking</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Automatically hide potential environment variables and keys in code previews.</p>
            </div>
          </div>
        </section>

        {/* Standard Sections */}
        <section className="grid grid-cols-1 gap-4">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Account Management</h2>
          {sections.map((section) => (
            <div 
              key={section.name} 
              onClick={() => handleConfigure(section.name)}
              className="group bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center justify-between hover:bg-white/[0.07] transition-all cursor-pointer"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-indigo-600/20 group-hover:text-indigo-400 transition-colors">
                  <section.icon className="w-6 h-6 text-slate-400 group-hover:text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">{section.name}</h3>
                  <p className="text-sm text-slate-500">{section.desc}</p>
                </div>
              </div>
              <button className="text-xs font-bold text-slate-500 border border-white/10 px-4 py-2 rounded-lg hover:text-white hover:border-white/20 transition-all">Configure</button>
            </div>
          ))}
        </section>

        <div className="mt-8 pt-8 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-500 hover:text-red-400 font-bold px-4 py-2 rounded-lg hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out of ForgeX Studio
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
