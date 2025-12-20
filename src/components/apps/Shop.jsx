// src/components/apps/Shop.jsx
import React, { useState } from 'react';
import { Check, ThermometerSnowflake } from 'lucide-react';
import { HARDWARE_CATALOG, SOFTWARE_CATALOG } from '../../data/gameConfig';

const Shop = ({ session, onBuy, onBuySoftware }) => {
    const [tab, setTab] = useState('hardware');

    // Fonction interne pour gérer les sons et la validation
    const triggerBuyHardware = (cat, item) => {
        if (session.money >= item.cost) {
            new Audio("https://www.soundjay.com/misc/sounds/coins-purchase-01.mp3").play().catch(() => {});
            onBuy(cat, item);
        } else {
            new Audio("https://www.soundjay.com/buttons/beep-04.mp3").play().catch(() => {});
        }
    };

    const triggerBuySoftware = (item) => {
        if (session.money >= item.cost) {
            new Audio("https://www.soundjay.com/misc/sounds/coins-purchase-01.mp3").play().catch(() => {});
            onBuySoftware(item);
        } else {
            new Audio("https://www.soundjay.com/buttons/beep-04.mp3").play().catch(() => {});
        }
    };

    return (
        <div className="flex flex-col h-full bg-gradient-to-br from-[#0f172a] to-black text-slate-300 font-sans selection:bg-indigo-500/30">
            {/* Header */}
            <div className="p-8 border-b border-white/5 flex justify-between items-end bg-white/[0.02] backdrop-blur-sm">
                <div>
                    <h2 className="text-3xl font-black text-white mb-1 tracking-tighter uppercase italic">Black Market</h2>
                    <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-[0.3em]">Hardware & Tactical Software</p>
                </div>
                <div className="text-right">
                    <div className="text-xs text-slate-500 uppercase font-bold mb-1">Available Credits</div>
                    <div className="text-3xl font-mono text-emerald-400 font-bold drop-shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                        $ {session.money.toLocaleString()}
                    </div>
                </div>
            </div>
            
            {/* Tabs */}
            <div className="flex px-8 py-4 gap-4 border-b border-white/5 bg-black/20">
                <button 
                    onClick={() => setTab('hardware')} 
                    className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${tab==='hardware' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-500 hover:bg-white/5'}`}
                >
                    Hardware
                </button>
                <button 
                    onClick={() => setTab('software')} 
                    className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${tab==='software' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-500 hover:bg-white/5'}`}
                >
                    Software
                </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-auto p-8 custom-scrollbar">
                {tab === 'hardware' ? (
                    <div className="grid grid-cols-2 gap-8">
                        {Object.entries(HARDWARE_CATALOG).map(([cat, items]) => (
                            <div key={cat} className="space-y-4">
                                <div className="flex items-center gap-2 border-l-2 border-indigo-500 pl-3">
                                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{cat}</h3>
                                </div>
                                <div className="space-y-2">
                                    {items.map(item => {
                                        const current = session.hardware[cat];
                                        const isOwned = current >= item.level;
                                        const isLocked = session.level < item.reqLvl;
                                        const isNext = current + 1 === item.level;

                                        return (
                                            <div 
                                                key={item.name} 
                                                className={`p-4 rounded-xl border transition-all duration-300 ${
                                                    isOwned ? 'bg-indigo-500/5 border-indigo-500/20' : 'bg-white/[0.03] border-white/5 hover:border-white/10'
                                                }`}
                                            >
                                                <div className="flex justify-between items-center">
                                                    <div className="flex-1 pr-4">
                                                        <div className="flex items-center gap-2">
                                                            <div className={`font-bold text-sm ${isOwned ? 'text-indigo-300' : 'text-slate-200'}`}>
                                                                {item.name}
                                                            </div>
                                                            {cat === 'cooling' && <ThermometerSnowflake size={12} className="text-blue-400 opacity-50" />}
                                                        </div>
                                                        <div className="text-[10px] text-slate-500 mt-1 leading-relaxed italic">{item.desc}</div>
                                                    </div>

                                                    {isOwned ? (
                                                        <div className="bg-indigo-500/20 p-1.5 rounded-lg">
                                                            <Check size={16} className="text-indigo-400"/>
                                                        </div>
                                                    ) : (
                                                        <button 
                                                            onClick={() => triggerBuyHardware(cat, item)} 
                                                            disabled={!isNext || session.money < item.cost || isLocked} 
                                                            className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-tighter transition-all ${
                                                                !isNext || session.money < item.cost || isLocked 
                                                                ? 'bg-white/5 text-slate-600 cursor-not-allowed' 
                                                                : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/20 active:scale-95'
                                                            }`}
                                                        >
                                                            {isLocked ? `REQ. LVL ${item.reqLvl}` : `$${item.cost.toLocaleString()}`}
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-6">
                        {SOFTWARE_CATALOG.map(item => (
                            <div key={item.id} className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-indigo-500/50 transition-all group">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="font-black text-white text-sm uppercase tracking-tight">{item.name}</div>
                                    <div className="bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded text-[8px] font-black border border-indigo-500/20 uppercase">
                                        {item.type}
                                    </div>
                                </div>
                                <p className="text-xs text-slate-500 mb-6 leading-relaxed italic">{item.desc}</p>
                                <button 
                                    onClick={() => triggerBuySoftware(item)} 
                                    disabled={session.money < item.cost} 
                                    className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                        session.money < item.cost 
                                        ? 'bg-white/5 text-slate-600 cursor-not-allowed' 
                                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-500/10 active:scale-95'
                                    }`}
                                >
                                    Charge ${item.cost.toLocaleString()}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Shop;