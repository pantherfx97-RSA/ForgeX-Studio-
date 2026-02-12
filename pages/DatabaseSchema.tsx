
import React, { useState } from 'react';
import { 
  Database, 
  Table as TableIcon, 
  Key, 
  Hash, 
  Type, 
  Clock, 
  Plus, 
  Download, 
  Cpu, 
  ChevronRight, 
  ArrowRight,
  Code2,
  Trash2,
  Lock,
  Search,
  // Fix: Added missing ShieldCheck import
  ShieldCheck
} from 'lucide-react';

interface Column {
  name: string;
  type: string;
  isPrimary?: boolean;
  isForeign?: boolean;
  references?: string;
  nullable?: boolean;
}

interface Table {
  name: string;
  description: string;
  columns: Column[];
}

const FORGEX_SCHEMA: Table[] = [
  {
    name: 'Users',
    description: 'Central identity storage for platform authentication.',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true },
      { name: 'email', type: 'VARCHAR(255)', nullable: false },
      { name: 'password_hash', type: 'TEXT', nullable: false },
      { name: 'role', type: 'ENUM(\'Admin\', \'Dev\', \'Viewer\')', nullable: false },
      { name: 'created_at', type: 'TIMESTAMP', nullable: false },
    ]
  },
  {
    name: 'Projects',
    description: 'Workspace containers for user-generated applications.',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true },
      { name: 'user_id', type: 'UUID', isForeign: true, references: 'Users.id' },
      { name: 'name', type: 'VARCHAR(100)', nullable: false },
      { name: 'description', type: 'TEXT' },
      { name: 'status', type: 'VARCHAR(20)' },
      { name: 'created_at', type: 'TIMESTAMP' },
      { name: 'updated_at', type: 'TIMESTAMP' },
    ]
  },
  {
    name: 'ProjectFiles',
    description: 'Source code and configuration assets for projects.',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true },
      { name: 'project_id', type: 'UUID', isForeign: true, references: 'Projects.id' },
      { name: 'file_name', type: 'VARCHAR(255)', nullable: false },
      { name: 'file_content', type: 'TEXT' },
      { name: 'file_type', type: 'VARCHAR(50)' },
      { name: 'updated_at', type: 'TIMESTAMP' },
    ]
  },
  {
    name: 'AI_Generations',
    description: 'Audit logs and artifacts from neural forging sessions.',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true },
      { name: 'project_id', type: 'UUID', isForeign: true, references: 'Projects.id' },
      { name: 'prompt_text', type: 'TEXT', nullable: false },
      { name: 'generated_output', type: 'JSONB' },
      { name: 'generation_type', type: 'VARCHAR(50)' },
      { name: 'created_at', type: 'TIMESTAMP' },
    ]
  },
  {
    name: 'Deployments',
    description: 'Tracking for edge-node production releases.',
    columns: [
      { name: 'id', type: 'UUID', isPrimary: true },
      { name: 'project_id', type: 'UUID', isForeign: true, references: 'Projects.id' },
      { name: 'deployment_url', type: 'TEXT' },
      { name: 'environment', type: 'VARCHAR(50)' },
      { name: 'deployment_status', type: 'VARCHAR(50)' },
      { name: 'created_at', type: 'TIMESTAMP' },
    ]
  }
];

const DatabaseSchema: React.FC = () => {
  const [activeSchema, setActiveSchema] = useState(FORGEX_SCHEMA);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);

  const generateSQL = () => {
    let sql = `-- ForgeX Generated DDL\n\n`;
    activeSchema.forEach(table => {
      sql += `CREATE TABLE ${table.name} (\n`;
      table.columns.forEach((col, idx) => {
        sql += `  ${col.name} ${col.type}${col.isPrimary ? ' PRIMARY KEY' : ''}${!col.nullable && !col.isPrimary ? ' NOT NULL' : ''}${idx === table.columns.length - 1 ? '' : ','}\n`;
      });
      sql += `);\n\n`;
    });
    
    // Copy to clipboard or download
    const blob = new Blob([sql], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'forgex_schema.sql';
    a.click();
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-bold text-white tracking-tight">Database Architect</h1>
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-0.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">PostgreSQL Engine</span>
            </div>
          </div>
          <p className="text-slate-500 text-sm">Visualize relationships and generate production-ready DDL artifacts.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Filter entities..." 
              className="bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs w-48 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-700"
            />
          </div>
          <button 
            onClick={generateSQL}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/20 transition-all active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            Export SQL
          </button>
          <button className="flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest px-5 py-2.5 rounded-xl transition-all">
            <Plus className="w-3.5 h-3.5" />
            New Entity
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* ERD Canvas Overlay */}
        <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 relative">
          {activeSchema.map((table) => (
            <div 
              key={table.name}
              onClick={() => setSelectedTable(table.name)}
              className={`group bg-[#0a0a0c] border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer shadow-xl ${
                selectedTable === table.name ? 'border-indigo-500 ring-1 ring-indigo-500/50 scale-[1.02]' : 'border-white/5 hover:border-white/20'
              }`}
            >
              <div className="bg-white/5 px-5 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TableIcon className={`w-4 h-4 ${selectedTable === table.name ? 'text-indigo-400' : 'text-slate-500'}`} />
                  <span className="font-bold text-xs font-mono tracking-tight text-white">{table.name}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-slate-600 px-1.5 py-0.5 rounded bg-white/5 border border-white/5">
                    {table.columns.length} Cols
                  </span>
                </div>
              </div>
              
              <div className="p-2 space-y-0.5">
                {table.columns.map((col) => (
                  <div key={col.name} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors group/row">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-4 flex justify-center shrink-0">
                        {col.isPrimary ? <Key className="w-3 h-3 text-amber-500" /> : 
                         col.isForeign ? <ArrowRight className="w-3 h-3 text-emerald-400" /> :
                         <Hash className="w-3 h-3 text-slate-700 group-hover/row:text-slate-400 transition-colors" />}
                      </div>
                      <span className={`text-[11px] font-mono truncate ${col.isPrimary ? 'text-white font-bold' : 'text-slate-400'}`}>
                        {col.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[9px] font-mono text-slate-600 group-hover/row:text-indigo-400 transition-colors bg-white/5 px-1.5 py-0.5 rounded">
                        {col.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {selectedTable === table.name && (
                <div className="bg-indigo-600/5 px-4 py-2 flex justify-end gap-2 border-t border-white/5">
                   <button className="p-1 hover:text-white text-slate-600 transition-colors"><Code2 className="w-3.5 h-3.5" /></button>
                   <button className="p-1 hover:text-red-400 text-slate-600 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              )}
            </div>
          ))}

          {/* New Table Placeholder */}
          <div className="border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center p-12 group hover:border-indigo-500/20 hover:bg-indigo-500/5 transition-all cursor-pointer min-h-[200px]">
             <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:bg-indigo-500/20 transition-colors">
                <Plus className="w-5 h-5 text-slate-600 group-hover:text-indigo-400" />
             </div>
             <p className="text-xs font-bold text-slate-600 uppercase tracking-widest group-hover:text-slate-400 transition-colors">Forge New Entity</p>
          </div>
        </div>

        {/* Property Inspector Panel */}
        <div className="xl:col-span-4 space-y-6 sticky top-24">
          <div className="bg-[#0a0a0c] border border-white/10 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Database className="w-32 h-32" />
            </div>
            
            {!selectedTable ? (
              <div className="text-center py-12 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6 text-slate-700">
                  <Database className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Entity Inspector</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Select a table entity from the canvas to view detailed attributes and indexing strategies.</p>
              </div>
            ) : (
              <div className="relative z-10 space-y-8 animate-in slide-in-from-right-4 duration-300">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <TableIcon className="w-5 h-5 text-indigo-400" />
                    <h3 className="text-2xl font-bold text-white tracking-tight">{selectedTable}</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed italic">
                    {activeSchema.find(t => t.name === selectedTable)?.description}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Relationships</span>
                    <button className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest">Manage All</button>
                  </div>
                  
                  <div className="space-y-3">
                    {activeSchema.find(t => t.name === selectedTable)?.columns.filter(c => c.isForeign).map((col, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between group hover:border-indigo-500/30 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                             <ArrowRight className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-[11px] font-bold text-white uppercase tracking-wider">{col.name}</p>
                            <p className="text-[10px] text-slate-500 flex items-center gap-1">
                              Belongs to <span className="text-indigo-400 font-mono">{col.references?.split('.')[0]}</span>
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-700 group-hover:text-white transition-colors" />
                      </div>
                    ))}
                    {activeSchema.find(t => t.name === selectedTable)?.columns.filter(c => c.isForeign).length === 0 && (
                      <p className="text-xs text-slate-600 italic">No external relationships detected.</p>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">ForgeX Insights</span>
                  <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                    <div className="flex items-center gap-3 mb-2">
                      <Cpu className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-bold text-white">AI Suggestion</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Consider adding an index to <span className="text-white font-mono">updated_at</span> to optimize sort operations on project listing views.
                    </p>
                    <button className="mt-4 w-full bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-400 text-[10px] font-bold py-2 rounded-lg border border-indigo-500/20 transition-all">
                      Apply Optimization
                    </button>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex items-center gap-4">
                   <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold py-3 rounded-xl transition-all">
                     Alter Table
                   </button>
                   <button className="p-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-500 rounded-xl transition-all">
                      <Trash2 className="w-4 h-4" />
                   </button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-[#11111a] to-[#0a0a0c] border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-4 h-4 text-indigo-400" />
              <h4 className="text-[10px] font-bold text-white uppercase tracking-widest">Security Layer</h4>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
              ForgeX Architect automatically applies Row Level Security (RLS) to all generated PostgreSQL entities.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500">
               <ShieldCheck className="w-3 h-3" />
               RLS Policies Active
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabaseSchema;
