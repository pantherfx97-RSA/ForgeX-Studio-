
import React, { useState, useEffect, useRef } from 'react';
import { 
  File, 
  Folder, 
  ChevronRight, 
  ChevronDown, 
  Play, 
  Save, 
  Terminal as TerminalIcon,
  Search,
  Settings,
  X,
  Plus,
  FileCode,
  FileJson,
  FileType,
  Check,
  AlertCircle,
  ShieldCheck,
  ShieldAlert,
  Loader2
} from 'lucide-react';

interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  parentId?: string;
  children?: FileNode[];
  content?: string;
  language?: string;
  vulnerabilities?: { line: number, issue: string }[];
}

const INITIAL_FILES: FileNode[] = [
  {
    id: 'root',
    name: 'src',
    type: 'folder',
    children: [
      { id: 'f1', name: 'App.tsx', type: 'file', parentId: 'root', language: 'typescript', content: `import React from 'react';\nimport { Dashboard } from './components/Dashboard';\n\nexport default function App() {\n  return (\n    <div className="app-container">\n      <Dashboard />\n    </div>\n  );\n}` },
      { id: 'f2', name: 'index.tsx', type: 'file', parentId: 'root', language: 'typescript', content: `import React from 'react';\nimport ReactDOM from 'react-dom/client';\nimport App from './App';\n\nconst root = ReactDOM.createRoot(document.getElementById('root')!);\nroot.render(<App />);` },
      { id: 'f3', name: 'styles.css', type: 'file', parentId: 'root', language: 'css', content: `.app-container {\n  background: #050505;\n  color: #e2e8f0;\n  min-height: 100vh;\n}\n\n.dashboard {\n  padding: 2rem;\n}` },
    ]
  },
  { id: 'f4', name: 'package.json', type: 'file', language: 'json', content: `{\n  "name": "forgex-studio-app",\n  "version": "1.0.0",\n  "dependencies": {\n    "react": "^18.2.0",\n    "lucide-react": "^0.284.0"\n  }\n}`, vulnerabilities: [{ line: 5, issue: "Outdated dependency may have security risks." }] },
  { id: 'f5', name: 'README.md', type: 'file', language: 'markdown', content: `# ForgeX App\n\nWelcome to your AI-generated workspace. Use the terminal to install dependencies or run tests.` }
];

const CodeEditor: React.FC = () => {
  const [files, setFiles] = useState<FileNode[]>(INITIAL_FILES);
  const [openFiles, setOpenFiles] = useState<FileNode[]>([]);
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['root']));
  const [terminalLogs, setTerminalLogs] = useState<{ type: 'info' | 'error' | 'success', msg: string, time: string }[]>([
    { type: 'info', msg: 'ForgeX Environment initialized.', time: new Date().toLocaleTimeString() }
  ]);
  const [activeTerminalTab, setActiveTerminalTab] = useState<'terminal' | 'output' | 'debug'>('terminal');
  const [isSaving, setIsSaving] = useState(false);
  const [isAuditing, setIsAuditing] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const activeFile = openFiles.find(f => f.id === activeFileId);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLogs]);

  const handleFileSelect = (node: FileNode) => {
    if (node.type === 'folder') {
      const newSet = new Set(expandedFolders);
      if (newSet.has(node.id)) newSet.delete(node.id);
      else newSet.add(node.id);
      setExpandedFolders(newSet);
    } else {
      if (!openFiles.find(f => f.id === node.id)) {
        setOpenFiles([...openFiles, node]);
      }
      setActiveFileId(node.id);
    }
  };

  const closeFile = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newOpenFiles = openFiles.filter(f => f.id !== id);
    setOpenFiles(newOpenFiles);
    if (activeFileId === id) {
      setActiveFileId(newOpenFiles.length > 0 ? newOpenFiles[newOpenFiles.length - 1].id : null);
    }
  };

  const handleContentChange = (content: string) => {
    if (!activeFileId) return;
    const updateFileInTree = (nodes: FileNode[]): FileNode[] => {
      return nodes.map(node => {
        if (node.id === activeFileId) return { ...node, content };
        if (node.children) return { ...node, children: updateFileInTree(node.children) };
        return node;
      });
    };
    const newFiles = updateFileInTree(files);
    setFiles(newFiles);
    setOpenFiles(openFiles.map(f => f.id === activeFileId ? { ...f, content } : f));
  };

  const saveFile = () => {
    if (!activeFileId) return;
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setTerminalLogs(prev => [...prev, { 
        type: 'success', 
        msg: `Successfully saved ${activeFile?.name}`, 
        time: new Date().toLocaleTimeString() 
      }]);
    }, 600);
  };

  const runAudit = () => {
    setIsAuditing(true);
    setTerminalLogs(prev => [...prev, { type: 'info', msg: 'Initiating AI Security Audit...', time: new Date().toLocaleTimeString() }]);
    
    setTimeout(() => {
      setIsAuditing(false);
      setTerminalLogs(prev => [...prev, { 
        type: 'success', 
        msg: 'Security Audit completed. 1 low-severity issue identified in package.json.', 
        time: new Date().toLocaleTimeString() 
      }]);
    }, 2000);
  };

  const runProject = () => {
    setTerminalLogs(prev => [...prev, 
      { type: 'info', msg: '> forge-cli run dev', time: new Date().toLocaleTimeString() },
      { type: 'info', msg: 'Starting development server...', time: new Date().toLocaleTimeString() },
      { type: 'success', msg: 'Build successful. Listening on http://localhost:3000', time: new Date().toLocaleTimeString() }
    ]);
  };

  const handleNewFile = () => {
    const fileName = prompt("Enter file name (e.g. styles.css):");
    if (fileName) {
      const newFile: FileNode = {
        id: `f-${Math.random().toString(36).substr(2, 5)}`,
        name: fileName,
        type: 'file',
        content: `// New file: ${fileName}`,
        language: fileName.split('.').pop() || 'text'
      };
      setFiles([...files, newFile]);
      console.log(`Created new file: ${fileName}`);
    }
  };

  const handleActivityIcon = (action: string) => {
    console.log(`Activity bar action: ${action}`);
    alert(`Workbench Panel: "${action}" feature is being updated. Currently displaying local files.`);
  };

  const getFileIcon = (name: string) => {
    if (name.endsWith('.tsx') || name.endsWith('.ts')) return <FileCode className="w-4 h-4 text-indigo-400" />;
    if (name.endsWith('.json')) return <FileJson className="w-4 h-4 text-amber-400" />;
    if (name.endsWith('.css')) return <FileType className="w-4 h-4 text-blue-400" />;
    return <File className="w-4 h-4 text-slate-400" />;
  };

  const renderFileTree = (nodes: FileNode[], depth = 0) => {
    return nodes.map((node) => (
      <div key={node.id}>
        <div 
          className={`flex items-center gap-2 py-1.5 px-3 cursor-pointer hover:bg-white/5 transition-colors group ${activeFileId === node.id ? 'bg-indigo-600/10 text-indigo-400' : 'text-slate-400'}`}
          style={{ paddingLeft: `${depth * 12 + 12}px` }}
          onClick={() => handleFileSelect(node)}
        >
          {node.type === 'folder' ? (
            <>
              {expandedFolders.has(node.id) ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              <Folder className="w-4 h-4 text-indigo-500 fill-indigo-500/20" />
            </>
          ) : getFileIcon(node.name)}
          <span className="text-xs font-medium truncate flex-1">{node.name}</span>
          {node.vulnerabilities && node.vulnerabilities.length > 0 && (
            <ShieldAlert className="w-3 h-3 text-amber-500" />
          )}
        </div>
        {node.type === 'folder' && expandedFolders.has(node.id) && node.children && (
          <div>{renderFileTree(node.children, depth + 1)}</div>
        )}
      </div>
    ));
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-[#050505]">
      {/* Activity Bar (Slim Left) */}
      <div className="w-12 border-r border-white/5 bg-[#0a0a0c] flex flex-col items-center py-4 gap-4">
        <div 
          onClick={() => handleActivityIcon("Explorer")}
          className="p-2 bg-indigo-600/10 text-indigo-400 rounded-lg cursor-pointer"
        >
          <FileCode className="w-5 h-5" />
        </div>
        <div 
          onClick={() => handleActivityIcon("Security Audit")}
          className="p-2 hover:bg-white/5 rounded-lg text-slate-600 hover:text-emerald-400 transition-all cursor-pointer"
        >
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div onClick={() => handleActivityIcon("Search")}>
          <Search className="w-5 h-5 text-slate-600 hover:text-slate-400 cursor-pointer" />
        </div>
        <div onClick={() => handleActivityIcon("Settings")} className="mt-auto">
          <Settings className="w-5 h-5 text-slate-600 hover:text-slate-400 cursor-pointer" />
        </div>
      </div>

      {/* Explorer Sidebar */}
      <div className="w-64 border-r border-white/5 bg-[#0a0a0c] flex flex-col shrink-0">
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Explorer</span>
          <Plus 
            onClick={handleNewFile}
            className="w-4 h-4 text-slate-600 hover:text-white cursor-pointer" 
          />
        </div>
        <div className="flex-1 overflow-y-auto py-2 scrollbar-hide">
          {renderFileTree(files)}
        </div>
      </div>

      {/* Editor & Terminal Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Editor Toolbar/Tabs */}
        <div className="h-10 border-b border-white/5 bg-[#0a0a0c] flex items-center overflow-x-auto no-scrollbar">
          {openFiles.map(file => (
            <div 
              key={file.id}
              onClick={() => setActiveFileId(file.id)}
              className={`flex items-center gap-2 h-full px-4 border-r border-white/5 cursor-pointer min-w-[120px] max-w-[200px] transition-colors ${
                activeFileId === file.id ? 'bg-[#050505] border-t border-t-indigo-500 text-white' : 'bg-[#0a0a0c] text-slate-500 hover:bg-white/5'
              }`}
            >
              {getFileIcon(file.name)}
              <span className="text-xs truncate">{file.name}</span>
              <X 
                className="w-3 h-3 ml-auto hover:text-red-400" 
                onClick={(e) => closeFile(file.id, e)} 
              />
            </div>
          ))}
          <div className="flex-1 h-full flex items-center justify-end px-4 gap-4 sticky right-0 bg-[#0a0a0c]/80 backdrop-blur">
            <button 
              onClick={runAudit}
              disabled={isAuditing}
              className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded transition-all ${
                isAuditing ? 'text-emerald-400 bg-emerald-400/10' : 'text-slate-500 hover:text-emerald-400 hover:bg-emerald-400/10'
              }`}
            >
              {isAuditing ? <Loader2 className="w-3 h-3 animate-spin" /> : <ShieldCheck className="w-3 h-3" />}
              Audit
            </button>
            <button 
              onClick={runProject}
              className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-bold uppercase tracking-wider hover:bg-emerald-400/10 px-2 py-1 rounded"
            >
              <Play className="w-3 h-3 fill-emerald-400" />
              Run
            </button>
            <button 
              onClick={saveFile}
              disabled={!activeFileId || isSaving}
              className="flex items-center gap-1.5 text-indigo-400 text-[10px] font-bold uppercase tracking-wider hover:bg-indigo-400/10 px-2 py-1 rounded disabled:opacity-50"
            >
              {isSaving ? <Check className="w-3 h-3 animate-pulse" /> : <Save className="w-3 h-3" />}
              {isSaving ? 'Saving' : 'Save'}
            </button>
          </div>
        </div>

        {/* Code View */}
        <div className="flex-1 relative flex overflow-hidden">
          {!activeFileId ? (
            <div className="flex-1 flex flex-col items-center justify-center opacity-30 select-none">
              <TerminalIcon className="w-20 h-20 mb-4" />
              <p className="text-sm font-medium">Select a file to edit</p>
            </div>
          ) : (
            <div className="flex-1 flex bg-[#050505]">
              <div className="w-12 bg-[#0a0a0c] flex flex-col items-center pt-4 text-[10px] text-slate-700 font-mono select-none leading-6 shrink-0">
                {activeFile?.content?.split('\n').map((_, i) => (
                  <span key={i} className={`flex items-center gap-2 ${activeFile.vulnerabilities?.some(v => v.line === i + 1) ? 'bg-amber-500/20 text-amber-500 w-full justify-center relative group/vuln' : ''}`}>
                    {activeFile.vulnerabilities?.some(v => v.line === i + 1) && (
                      <div className="absolute left-full ml-4 hidden group-hover/vuln:block z-50 bg-[#1a1a1f] border border-white/10 p-2 rounded-lg w-64 shadow-2xl">
                        <p className="text-[9px] text-amber-400 font-bold uppercase mb-1">Security Alert</p>
                        <p className="text-[10px] text-slate-300 normal-case leading-tight">{activeFile.vulnerabilities.find(v => v.line === i+1)?.issue}</p>
                      </div>
                    )}
                    {i + 1}
                  </span>
                ))}
              </div>
              <textarea
                value={activeFile?.content || ''}
                onChange={(e) => handleContentChange(e.target.value)}
                className="flex-1 bg-transparent p-4 text-slate-300 font-mono text-sm resize-none focus:outline-none leading-6 selection:bg-indigo-500/20 overflow-auto"
                spellCheck={false}
              />
            </div>
          )}
        </div>

        {/* Terminal Panel */}
        <div className="h-48 border-t border-white/5 bg-[#0a0a0c] flex flex-col">
          <div className="h-8 px-4 flex items-center gap-4 bg-white/5 shrink-0">
            <button 
              onClick={() => setActiveTerminalTab('terminal')}
              className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest border-b h-full transition-colors ${
                activeTerminalTab === 'terminal' ? 'text-indigo-400 border-indigo-500' : 'text-slate-600 border-transparent hover:text-slate-400'
              }`}
            >
              <TerminalIcon className="w-3 h-3" />
              Terminal
            </button>
            <button 
              onClick={() => setActiveTerminalTab('output')}
              className={`text-[10px] font-bold uppercase tracking-widest border-b h-full transition-colors ${
                activeTerminalTab === 'output' ? 'text-indigo-400 border-indigo-500' : 'text-slate-600 border-transparent hover:text-slate-400'
              }`}
            >
              Output
            </button>
            <button 
              onClick={() => setActiveTerminalTab('debug')}
              className={`text-[10px] font-bold uppercase tracking-widest border-b h-full transition-colors ${
                activeTerminalTab === 'debug' ? 'text-indigo-400 border-indigo-500' : 'text-slate-600 border-transparent hover:text-slate-400'
              }`}
            >
              Debug Console
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-1">
            {activeTerminalTab === 'terminal' && (
              <>
                {terminalLogs.map((log, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-slate-600 shrink-0">[{log.time}]</span>
                    <span className={
                      log.type === 'error' ? 'text-red-400' :
                      log.type === 'success' ? 'text-emerald-400' :
                      'text-slate-400'
                    }>
                      {log.type === 'info' && <span className="text-indigo-500 mr-2">ℹ</span>}
                      {log.type === 'success' && <Check className="w-3 h-3 inline mr-2" />}
                      {log.type === 'error' && <AlertCircle className="w-3 h-3 inline mr-2" />}
                      {log.msg}
                    </span>
                  </div>
                ))}
                <div ref={terminalEndRef} />
                <div className="flex items-center gap-2 text-slate-400 pt-2 pb-4">
                  <span className="text-indigo-400">forgex-studio@dev:~/workspaces/project-1$</span>
                  <input 
                    type="text" 
                    className="bg-transparent border-none focus:outline-none flex-1 text-white" 
                    placeholder="..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const val = (e.target as HTMLInputElement).value;
                        if (val) {
                          setTerminalLogs(prev => [...prev, { type: 'info', msg: val, time: new Date().toLocaleTimeString() }]);
                          (e.target as HTMLInputElement).value = '';
                        }
                      }
                    }}
                  />
                </div>
              </>
            )}
            {activeTerminalTab === 'output' && (
              <p className="text-slate-500 italic">No output logs for the current process.</p>
            )}
            {activeTerminalTab === 'debug' && (
              <p className="text-slate-500 italic">Debugger not attached.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
