// src/components/apps/DarkWeb.jsx
import React from 'react';
import { Globe, Skull } from 'lucide-react';

const DarkWeb = ({ missions, onRequestScan, onRefresh }) => (
    <div className="flex flex-col h-full bg-[#050505] text-slate-300 font-sans">
        <div className="p-6 bg-slate-900/50 flex justify-between items-center border-b border-white/5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Globe className="text-indigo-500"/> Hidden Services</h2>
            <button onClick={onRefresh} className="text-xs bg-slate-800 hover:bg-white/10 px-3 py-1.5 rounded-md border border-white/5 transition-colors">Refresh Nodes</button>
        </div>
        <div className="flex-1 overflow-auto p-6 grid grid-cols-1 gap-4">
            {missions.map(m => (
                <div key={m.id} className={`p-4 rounded-xl border transition-all flex justify-between items-center group
                    ${m.isBoss ? 'bg-purple-900/20 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.1)]' : 'bg-slate-900/40 border-white/5 hover:border-indigo-500/50'}`}>
                    <div>
                        <div className="flex items-center gap-2">
                            {m.isBoss && <Skull size={18} className="text-purple-400 animate-pulse" />}
                            <div className={`font-mono text-lg font-bold ${m.isBoss ? 'text-purple-200' : 'text-slate-200'}`}>{m.name}</div>
                        </div>
                        <div className="flex gap-2 mt-1">
                            <span className="text-xs text-slate-500 font-mono bg-black/20 px-2 py-1 rounded">{m.ip}</span>
                            {m.isBoss && <span className="text-xs font-bold text-purple-400 bg-purple-900/20 px-2 py-1 rounded">LEGENDARY TARGET</span>}
                        </div>
                    </div>
                    <button onClick={() => onRequestScan(m)} className={`px-6 py-2 rounded-lg text-xs font-bold uppercase border transition-all
                        ${m.isBoss ? 'bg-purple-600 hover:bg-purple-500 text-white border-purple-400 shadow-lg shadow-purple-900/50' : 'bg-indigo-600/10 hover:bg-indigo-600 text-indigo-400 hover:text-white border-indigo-500/20 hover:border-indigo-500'}`}>
                        Scan
                    </button>
                </div>
            ))}
        </div>
    </div>
);

export default DarkWeb;