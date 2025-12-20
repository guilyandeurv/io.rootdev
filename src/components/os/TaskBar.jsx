// src/components/os/TaskBar.jsx
import React, { useState, useEffect } from 'react';
import { Globe, Terminal, ShoppingCart, BookOpen, AlertOctagon, Settings, Zap, Radio, Thermometer } from 'lucide-react';
import { XP_TABLE } from '../../data/gameConfig';

const TaskBar = ({ windows, toggleWindow, session, trace, temp }) => {
    // États pour déclencher les classes d'animation
    const [moneyAnim, setMoneyAnim] = useState(false);
    const [xpAnim, setXpAnim] = useState(false);

    // Déclencheur Argent
    useEffect(() => {
        if (!session || session.money === 0) return;
        setMoneyAnim(true);
        const timer = setTimeout(() => setMoneyAnim(false), 500);
        return () => clearTimeout(timer);
    }, [session?.money]);

    // Déclencheur XP
    useEffect(() => {
        if (!session || session.xp === 0) return;
        setXpAnim(true);
        const timer = setTimeout(() => setXpAnim(false), 500);
        return () => clearTimeout(timer);
    }, [session?.xp]);

    const apps = [
        { id: 'darkweb', icon: Globe, label: 'Dark Web' },
        { id: 'terminal', icon: Terminal, label: 'Terminal' },
        { id: 'masker', icon: Radio, label: 'Signal Masker' },
        { id: 'shop', icon: ShoppingCart, label: 'Market' },
        { id: 'wiki', icon: BookOpen, label: 'Wiki' },
        { id: 'settings', icon: Settings, label: 'System' }
    ];

    // Calcul XP
    const currentLvlIdx = session.level - 1;
    const nextLvlXp = XP_TABLE[session.level] || XP_TABLE[currentLvlIdx];
    const currentLvlBaseXp = XP_TABLE[currentLvlIdx];
    const xpProgress = session.level >= XP_TABLE.length 
        ? 100 
        : ((session.xp - currentLvlBaseXp) / (nextLvlXp - currentLvlBaseXp)) * 100;

    return (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 p-3 bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl z-50">
            {/* RESTAURATION DES KEYFRAMES CSS */}
            <style>{`
                @keyframes money-glow {
                    0% { transform: scale(1); color: #fff; }
                    50% { transform: scale(1.1); color: #10b981; text-shadow: 0 0 10px #10b981; }
                    100% { transform: scale(1); color: #fff; }
                }
                @keyframes xp-flash {
                    0% { filter: brightness(1); }
                    50% { filter: brightness(2); box-shadow: 0 0 15px #34d399; }
                    100% { filter: brightness(1); }
                }
                .anim-money { animation: money-glow 0.5s ease-out forwards; }
                .anim-xp { animation: xp-flash 0.5s ease-out forwards; }
            `}</style>

            {apps.map(app => (
                <button 
                    key={app.id} 
                    onClick={() => toggleWindow(app.id, app.label, app.icon)} 
                    className={`p-3 rounded-xl transition-all relative group 
                        ${app.id === 'masker' && trace > 80 ? 'text-red-400 animate-pulse bg-red-500/10' : 'text-slate-300 hover:text-white hover:bg-white/10'}`}
                >
                    <app.icon size={24} />
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 text-[10px] text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">
                        {app.label}
                    </span>
                    {windows.find(w => w.id === app.id && w.isOpen) && (
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-400 rounded-full" />
                    )}
                </button>
            ))}
            
            <div className="w-px h-10 bg-white/10 mx-2" />

            {/* TRACE */}
            <div className="flex flex-col w-28">
                <div className="flex justify-between text-[9px] font-bold mb-1 tracking-tighter">
                    <span className="text-slate-400 flex items-center gap-1"><AlertOctagon size={10}/> TRACE</span>
                    <span className={trace > 80 ? "text-red-500 animate-pulse" : "text-slate-300"}>{Math.floor(trace)}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full border border-white/5 overflow-hidden">
                    <div className={`h-full transition-all duration-500 ${trace < 50 ? 'bg-indigo-500' : trace < 80 ? 'bg-yellow-500' : 'bg-red-600'}`} style={{ width: `${trace}%` }} />
                </div>
            </div>

            {/* HEAT BAR */}
            <div className="flex flex-col w-28">
                <div className="flex justify-between text-[9px] font-bold mb-1 tracking-tighter">
                    <span className="text-slate-400 flex items-center gap-1">
                        <Thermometer size={10} className={temp > 80 ? "text-orange-500 animate-bounce" : ""}/> HEAT
                    </span>
                    <span className={temp > 80 ? "text-orange-500 font-black" : "text-slate-300"}>{Math.floor(temp)}°C</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full border border-white/5 overflow-hidden">
                    <div 
                        className={`h-full transition-all duration-300 ${temp < 60 ? 'bg-blue-400' : temp < 85 ? 'bg-orange-500' : 'bg-red-600 animate-pulse'}`} 
                        style={{ width: `${Math.min(100, temp)}%` }} 
                    />
                </div>
            </div>

            <div className="w-px h-10 bg-white/10 mx-2" />

            {/* PROGRESS BAR */}
            <div className="flex flex-col w-28">
                <div className="flex justify-between text-[9px] font-bold mb-1 tracking-tighter">
                    <span className="text-slate-400 flex items-center gap-1"><Zap size={10}/> PROGRESS</span>
                    <span className="text-indigo-300">{Math.floor(xpProgress)}%</span>
                </div>
                {/* Application de la classe anim-xp ici */}
                <div className={`w-full h-1.5 bg-slate-800 rounded-full border border-white/5 overflow-hidden ${xpAnim ? 'anim-xp' : ''}`}>
                    <div className="h-full bg-emerald-500 transition-all duration-700" style={{ width: `${xpProgress}%` }} />
                </div>
            </div>

            <div className="w-px h-10 bg-white/10 mx-2" />

            {/* MONEY AREA */}
            {/* Application de la classe anim-money ici */}
            <div className={`flex flex-col text-right mr-2 min-w-[90px] transition-colors duration-300 ${moneyAnim ? 'anim-money' : 'text-white'}`}>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Lvl {session.level} | {session.username}</span>
                <span className="text-sm font-bold font-mono">$ {session.money.toLocaleString()}</span>
            </div>
        </div>
    );
};

export default TaskBar;