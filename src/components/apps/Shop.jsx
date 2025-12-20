// src/components/apps/Shop.jsx
import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { HARDWARE_CATALOG, SOFTWARE_CATALOG } from '../../data/gameConfig';

const Shop = ({ session, onBuy, onBuySoftware }) => {
    const [tab, setTab] = useState('hardware');

    return (
        <div className="flex flex-col h-full bg-gradient-to-br from-slate-900 to-black text-slate-300 font-sans">
            <div className="p-8 border-b border-white/5 flex justify-between items-end bg-white/[0.02]">
                <div><h2 className="text-3xl font-bold text-white mb-1">Black Market</h2><p className="text-xs text-slate-500">Illegal Hardware & Software</p></div>
                <div className="text-right"><div className="text-3xl font-mono text-emerald-400 font-bold">$ {session.money.toLocaleString()}</div></div>
            </div>
            
            <div className="flex px-8 py-4 gap-4 border-b border-white/5">
                <button onClick={() => setTab('hardware')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${tab==='hardware' ? 'bg-indigo-600 text-white' : 'hover:bg-white/5'}`}>Hardware</button>
                <button onClick={() => setTab('software')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${tab==='software' ? 'bg-indigo-600 text-white' : 'hover:bg-white/5'}`}>Software / Consumables</button>
            </div>

            <div className="flex-1 overflow-auto p-8">
                {tab === 'hardware' ? (
                    <div className="grid grid-cols-2 gap-6">
                        {Object.entries(HARDWARE_CATALOG).map(([cat, items]) => (
                            <div key={cat} className="space-y-3">
                                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">{cat}</h3>
                                {items.map(item => {
                                    const current = session.hardware[cat];
                                    const isNext = current + 1 === item.level;
                                    return (
                                        <div key={item.name} className={`p-4 rounded-xl border transition-all ${current >= item.level ? 'bg-indigo-500/10 border-indigo-500/30' : 'bg-white/5 border-white/5'}`}>
                                            <div className="flex justify-between items-start">
                                                <div><div className="font-bold text-sm text-slate-200">{item.name}</div><div className="text-xs text-slate-500">{item.desc}</div></div>
                                                {current >= item.level ? <Check size={16} className="text-indigo-400"/> : (
                                                    <button onClick={() => onBuy(cat, item)} disabled={!isNext || session.money < item.cost || session.level < item.reqLvl} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${!isNext || session.money < item.cost || session.level < item.reqLvl ? 'bg-white/5 text-slate-600 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-400 text-black'}`}>
                                                        {session.level < item.reqLvl ? `Lvl ${item.reqLvl}` : `$${item.cost.toLocaleString()}`}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-6">
                        {SOFTWARE_CATALOG.map(item => (
                            <div key={item.id} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-indigo-500 transition-all">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="font-bold text-white">{item.name}</div>
                                    <div className="bg-indigo-900/50 text-indigo-300 px-2 py-1 rounded text-[10px] font-bold uppercase">{item.type}</div>
                                </div>
                                <p className="text-xs text-slate-400 mb-4">{item.desc}</p>
                                <button onClick={() => onBuySoftware(item)} disabled={session.money < item.cost} className={`w-full py-2 rounded-lg text-xs font-bold ${session.money < item.cost ? 'bg-slate-700 text-slate-500' : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/20'}`}>
                                    Purchase for ${item.cost.toLocaleString()}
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