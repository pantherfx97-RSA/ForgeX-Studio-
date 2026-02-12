
import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  Loader2, 
  Bot, 
  User as UserIcon,
  Code,
  Bug,
  Zap,
  Layout,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { chatWithAI } from '../services/gemini';
import { AgentType, Agent } from '../types';

const AGENTS: Agent[] = [
  { id: 'architect', name: 'Architect', role: 'System Design', description: 'Folder structures', color: 'indigo', icon: Layout },
  { id: 'coder', name: 'Coder', role: 'Feature Builder', description: 'Functional code', color: 'emerald', icon: Code },
  { id: 'debugger', name: 'Debugger', role: 'Problem Solver', description: 'Fixing logic', color: 'amber', icon: Bug },
  { id: 'security', name: 'Security', role: 'Reviewer', description: 'Audit & Safety', color: 'rose', icon: ShieldCheck },
];

interface Message {
  id: string;
  role: 'user' | 'assistant';
  agentId?: AgentType;
  text: string;
  timestamp: Date;
}

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      agentId: 'coder',
      text: "Hello! I'm your ForgeX AI specialist. Switch my persona above to focus on specific tasks like Architecture or Security.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [activeAgent, setActiveAgent] = useState<AgentType>('coder');
  const [isLoading, setIsLoading] = useState(false);
  const [showAgentList, setShowAgentList] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const context = {
        fileList: ['src/App.tsx', 'src/index.tsx', 'package.json', 'vite.config.ts'],
        currentFile: {
          path: 'src/App.tsx',
          content: "import React from 'react';\n\nexport default function App() {\n  return <div>ForgeX Rocks!</div>;\n}"
        }
      };

      const aiResponse = await chatWithAI(userMessage.text, context, activeAgent);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        agentId: activeAgent,
        text: aiResponse || "I'm sorry, I couldn't process that request.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        text: "Error connecting to AI services. Please check your API configuration.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  const currentAgent = AGENTS.find(a => a.id === activeAgent)!;

  return (
    <div className="w-[420px] border-l border-white/5 bg-[#0a0a0c]/95 backdrop-blur-2xl flex flex-col shrink-0 animate-in slide-in-from-right duration-300 z-20">
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <div className="relative">
           <button 
             onClick={() => setShowAgentList(!showAgentList)}
             className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 hover:border-indigo-500/30 transition-all"
           >
             <div className="w-6 h-6 rounded-lg bg-indigo-600/20 flex items-center justify-center">
               <currentAgent.icon className="w-3.5 h-3.5 text-indigo-400" />
             </div>
             <div className="text-left">
               <div className="text-[10px] font-bold text-white leading-none mb-0.5">{currentAgent.name} Agent</div>
               <div className="text-[8px] text-slate-500 font-bold uppercase tracking-widest leading-none">{currentAgent.role}</div>
             </div>
             <ChevronDown className={`w-3.5 h-3.5 text-slate-600 ml-2 transition-transform ${showAgentList ? 'rotate-180' : ''}`} />
           </button>

           {showAgentList && (
             <div className="absolute top-full left-0 mt-2 w-64 bg-[#111116] border border-white/10 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-200">
               {AGENTS.map((agent) => (
                 <button
                   key={agent.id}
                   onClick={() => {
                     setActiveAgent(agent.id);
                     setShowAgentList(false);
                   }}
                   className={`w-full flex items-start gap-3 p-3 rounded-xl transition-all ${
                     activeAgent === agent.id ? 'bg-indigo-600/10 border border-indigo-500/20' : 'hover:bg-white/5 border border-transparent'
                   }`}
                 >
                   <agent.icon className={`w-4 h-4 mt-0.5 ${activeAgent === agent.id ? 'text-indigo-400' : 'text-slate-500'}`} />
                   <div className="text-left">
                     <div className="text-xs font-bold text-white">{agent.name}</div>
                     <div className="text-[9px] text-slate-500 mt-0.5 leading-tight">{agent.description}</div>
                   </div>
                 </button>
               ))}
             </div>
           )}
        </div>
        <button 
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth"
      >
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-white/5 ${
              msg.role === 'assistant' ? 'bg-indigo-600/10 text-indigo-400' : 'bg-slate-800 text-slate-300'
            }`}>
              {msg.role === 'assistant' ? (
                (() => {
                  const Icon = AGENTS.find(a => a.id === msg.agentId)?.icon || Bot;
                  return <Icon className="w-4 h-4" />;
                })()
              ) : <UserIcon className="w-4 h-4" />}
            </div>
            <div className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'items-end' : ''}`}>
              <div className={`px-4 py-3 rounded-2xl text-[11px] leading-relaxed whitespace-pre-wrap font-medium ${
                msg.role === 'assistant' 
                ? 'bg-white/5 text-slate-300 rounded-tl-none border border-white/5 shadow-sm' 
                : 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/10'
              }`}>
                {msg.text}
              </div>
              <div className="flex items-center gap-2 mt-1.5 px-1">
                {msg.role === 'assistant' && msg.agentId && (
                  <span className="text-[8px] font-bold uppercase tracking-widest text-indigo-500/60">
                    {msg.agentId} Specialist
                  </span>
                )}
                <span className="text-[9px] text-slate-700 font-bold uppercase tracking-tighter">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 animate-pulse">
            <div className="w-8 h-8 rounded-full bg-indigo-600/10 flex items-center justify-center border border-white/5">
              <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
            </div>
            <div className="bg-white/5 px-4 py-2 rounded-2xl rounded-tl-none border border-white/5 h-10 w-32 shadow-inner"></div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-white/5 bg-[#0a0a0c]/80 backdrop-blur">
        <div className="relative group">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Ask the ${currentAgent.name} anything...`} 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-5 pr-12 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-700"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50 transition-all shadow-lg shadow-indigo-600/20 active:scale-90"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex items-center justify-center gap-4 mt-4">
           <button className="text-[9px] font-bold uppercase tracking-widest text-slate-600 hover:text-indigo-400 transition-colors flex items-center gap-1.5">
             <Zap className="w-3 h-3" /> Fix Code
           </button>
           <button className="text-[9px] font-bold uppercase tracking-widest text-slate-600 hover:text-emerald-400 transition-colors flex items-center gap-1.5">
             <Code className="w-3 h-3" /> Optimize
           </button>
           <button className="text-[9px] font-bold uppercase tracking-widest text-slate-600 hover:text-rose-400 transition-colors flex items-center gap-1.5">
             <ShieldCheck className="w-3 h-3" /> Audit
           </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
