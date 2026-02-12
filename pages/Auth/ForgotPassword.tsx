
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Mail, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSent(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.05),transparent_70%)]" />

      <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <Terminal className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-3xl tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            ForgeX Studio
          </span>
        </div>

        <div className="bg-[#0a0a0c] border border-white/10 rounded-3xl p-8 shadow-2xl">
          {!isSent ? (
            <>
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2">Password Recovery</h1>
                <p className="text-slate-500 text-sm">We'll send you instructions to reset your password.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                  <div className="relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-700"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  Send Recovery Link
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-4 animate-in zoom-in-95 duration-500">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Link Sent!</h2>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                We have sent a recovery email to <span className="text-white font-semibold">{email}</span>. Please check your inbox and follow the instructions.
              </p>
              <button 
                onClick={() => setIsSent(false)}
                className="text-sm font-bold text-indigo-400 hover:text-indigo-300 flex items-center justify-center gap-2 mx-auto"
              >
                Didn't receive it? <span className="underline">Try again</span>
              </button>
            </div>
          )}
        </div>

        <Link to="/login" className="mt-8 flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-white transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Sign In
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
