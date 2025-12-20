import React from 'react';
import { Globe, Terminal, ShoppingCart, BookOpen, AlertOctagon, Settings } from 'lucide-react'; // Ajoute Settings ici

const TaskBar = ({ windows, toggleWindow, session, trace }) => {
    // Ajout de l'app Settings dans la liste
    const apps = [
        { id: 'darkweb', icon: Globe, label: 'Dark Web' },
        { id: 'terminal', icon: Terminal, label: 'Terminal' },
        { id: 'shop', icon: ShoppingCart, label: 'Market' },
        { id: 'wiki', icon: BookOpen, label: 'Wiki' },
        { id: 'settings', icon: Settings, label: 'System' } // <-- NOUVEAU
    ];

    return (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 p-3 bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl z-50">
            {apps.map(app => (
                <button key={app.id} onClick={() => toggleWindow(app.id, app.label, app.icon)} className="p-3 rounded-xl hover:bg-white/10 transition-all text-slate-300 hover:text-white relative group">
                    <app.icon size={24} />
                    {windows.find(w => w.id === app.id && w.isOpen) && <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-400 rounded-full" />}
                    
                    {/* Tooltip */}
                    <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">
                        {app.label}
                    </span>
                </button>
            ))}
            
            {/* ... Le reste du code (Barre de trace, argent, etc) reste identique ... */}
             <div className="w-px h-10 bg-white/10 mx-2" />

            <div className="flex flex-col w-32">
                <div className="flex justify-between text-[10px] font-bold mb-1">
                    <span className="text-slate-400 flex items-center gap-1"><AlertOctagon size={10}/> TRACE</span>
                    <span className={trace > 80 ? "text-red-500 animate-pulse" : "text-slate-300"}>{Math.floor(trace)}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden border border-white/5">
                    <div className={`h-full transition-all duration-500 ${trace < 50 ? 'bg-indigo-500' : trace < 80 ? 'bg-yellow-500' : 'bg-red-600'}`} style={{ width: `${trace}%` }} />
                </div>
            </div>

            <div className="w-px h-10 bg-white/10 mx-2" />

            <div className="flex flex-col text-right mr-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{session.username} | Lvl {session.level}</span>
                <span className="text-sm font-bold text-white font-mono">$ {session.money.toLocaleString()}</span>
            </div>
        </div>
    );
};

export default TaskBar;