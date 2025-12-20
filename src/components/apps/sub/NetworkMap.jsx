// src/components/apps/sub/NetworkMap.jsx
import React from 'react';
import { Lock, ShieldAlert, Zap, Database, Globe, Cpu } from 'lucide-react';

const NetworkNode = ({ node, onScan, playerCpu }) => {
    const isLocked = node.status === 'locked';
    const canHack = playerCpu >= node.reqCpu;

    return (
        <div 
            onClick={() => !isLocked && onScan(node)}
            className={`
                relative p-4 rounded-xl border-2 transition-all duration-500 cursor-pointer
                ${node.status === 'hacked' ? 'border-emerald-500 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 
                  isLocked ? 'border-slate-800 bg-slate-900/50 opacity-50 grayscale' : 
                  'border-indigo-500/50 bg-slate-900 hover:border-indigo-400 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]'}
            `}
        >
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${node.status === 'hacked' ? 'bg-emerald-500/20' : 'bg-slate-800'}`}>
                    {isLocked ? <Lock size={18} className="text-slate-500" /> : <Globe size={18} className="text-indigo-400" />}
                </div>
                <div className="flex-1 text-left">
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{node.difficulty}</div>
                    <div className="text-sm font-bold text-white tracking-tight">{node.name}</div>
                </div>
                {!canHack && !isLocked && (
                    <div className="text-[9px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded border border-red-500/50 flex items-center gap-1">
                        <Cpu size={10} /> REQ: {node.reqCpu}
                    </div>
                )}
            </div>
            
            {node.status === 'hacked' && (
                <div className="absolute -top-2 -right-2 bg-emerald-500 text-black rounded-full p-1 shadow-lg">
                    <Zap size={12} fill="currentColor" />
                </div>
            )}
        </div>
    );
};

const NetworkMap = ({ missions, onScan, playerCpu }) => {
    // On groupe les missions par couches pour l'affichage vertical
    const layers = [3, 2, 1, 0]; // On affiche le haut (Core) en premier

    return (
        <div className="flex flex-col gap-12 p-8 max-w-2xl mx-auto overflow-y-auto h-full scrollbar-hide">
            {layers.map(layerIdx => (
                <div key={layerIdx} className="flex justify-center gap-6 relative">
                    {/* Lignes de connexion (Optionnel: ajouter des lignes SVG entre les couches ici) */}
                    {missions.filter(m => m.layer === layerIdx).map(mission => (
                        <div key={mission.id} className="w-64">
                            <NetworkNode node={mission} onScan={onScan} playerCpu={playerCpu} />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default NetworkMap;