// src/components/apps/DarkWeb.jsx
import React from 'react';
import { Lock, Globe, Database, Server, Cpu, ShieldCheck } from 'lucide-react';

const DarkWeb = ({ missions, onRequestScan, onRefresh, session }) => {
    const layerIds = [4, 3, 2, 1, 0];

    const getIcon = (type, size = 24) => {
        switch (type) {
            case 'WEB': return <Globe size={size} />;
            case 'DB': return <Database size={size} />;
            case 'INFRA': return <Server size={size} />;
            default: return <Cpu size={size} />;
        }
    };

    return (
        <div className="h-full bg-[#0b0f1a] flex flex-col font-mono text-slate-300 select-none relative">
            {/* Background Texture: Petit maillage pour éclaircir et donner du détail */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{ backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />

            {/* Header */}
            <div className="p-5 border-b border-white/10 flex justify-between items-center bg-[#111827]/80 backdrop-blur-md z-20">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-indigo-500/20 rounded-lg border border-indigo-500/30">
                        <ShieldCheck className="text-indigo-400" size={20} />
                    </div>
                    <div>
                        <h2 className="text-white font-black text-xs tracking-[0.2em] uppercase">Infiltration Map</h2>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Status: Online</p>
                        </div>
                    </div>
                </div>
                <button 
                    onClick={onRefresh}
                    className="text-[10px] px-4 py-2 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/40 rounded-lg uppercase font-bold transition-all"
                >
                    Reset Grid
                </button>
            </div>

            {/* Grid Area */}
            <div className="flex-1 overflow-auto p-12 relative flex flex-col gap-24 scrollbar-thin scrollbar-thumb-slate-800">
                
                {/* SVG Connections : Lignes avec Glow */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minHeight: '1000px' }}>
                    <defs>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>
                    {layerIds.map((layerId, idx) => {
                        if (idx === layerIds.length - 1) return null;
                        return (
                            <line 
                                key={`line-${layerId}`}
                                x1="50%" y1={`${(idx * 160) + 120}px`} // Ajusté selon le gap et la taille des nodes
                                x2="50%" y2={`${((idx + 1) * 160) + 120}px`}
                                stroke="#3730a3" // Indigo sombre
                                strokeWidth="2"
                                strokeDasharray="8,8"
                                filter="url(#glow)"
                                className="opacity-40"
                            />
                        );
                    })}
                </svg>

                {layerIds.map(layerId => {
                    const layerNodes = missions?.filter(m => m.layer === layerId) || [];
                    if (layerNodes.length === 0) return null;

                    return (
                        <div key={layerId} className="flex justify-center gap-16 relative z-10">
                            {/* Sector Label */}
                            <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] text-indigo-500/50 font-black tracking-[0.5em] uppercase">
                                Sector_0{layerId}
                            </div>

                            {layerNodes.map(node => (
                                <div key={node.id} className="flex flex-col items-center gap-3 group">
                                    <div 
                                        onClick={() => node.status === 'available' && onRequestScan(node)}
                                        className={`
                                            w-24 h-24 rounded-full border-2 flex items-center justify-center transition-all duration-500 relative
                                            ${node.status === 'hacked' ? 'border-emerald-500 bg-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.4)]' : 
                                              node.status === 'available' ? 'border-indigo-400 bg-[#1e293b] cursor-pointer hover:border-white hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:-translate-y-2' : 
                                              'border-slate-800 bg-[#0f172a] opacity-40'}
                                        `}
                                    >
                                        {node.status === 'locked' ? <Lock size={24} className="text-slate-600" /> : getIcon(node.type)}

                                        {/* Status Glow pour les noeuds dispos */}
                                        {node.status === 'available' && (
                                            <div className="absolute inset-0 rounded-full animate-pulse border border-indigo-400/50 scale-110 pointer-events-none" />
                                        )}
                                    </div>

                                    {/* Infos */}
                                    <div className="text-center w-32 bg-[#0b0f1a]/80 p-1 rounded-md">
                                        <div className={`text-[8px] font-black uppercase tracking-tighter ${node.status === 'available' ? 'text-indigo-400' : 'text-slate-500'}`}>
                                            {node.difficulty}
                                        </div>
                                        <div className="text-[10px] font-bold text-slate-200 truncate">{node.name}</div>
                                        {node.status === 'available' && (
                                            <div className="text-[9px] text-emerald-400 font-bold mt-1 tracking-widest animate-pulse">${node.budget}</div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DarkWeb;