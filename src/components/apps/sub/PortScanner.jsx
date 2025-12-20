// src/components/apps/sub/PortScanner.jsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Lock, Unlock, Zap } from 'lucide-react';

const PortScanner = ({ difficulty, networkLevel, onComplete, onAbort }) => {
    const [columns, setColumns] = useState([
        { id: 0, val: 0, locked: false, target: Math.floor(Math.random() * 9) },
        { id: 1, val: 0, locked: false, target: Math.floor(Math.random() * 9) },
        { id: 2, val: 0, locked: false, target: Math.floor(Math.random() * 9) },
        { id: 3, val: 0, locked: false, target: Math.floor(Math.random() * 9) },
    ]);
    
    // Vitesse inversement proportionnelle au niveau network (plus c'est haut, plus c'est lent)
    const speed = Math.max(50, 150 - (networkLevel * 20));

    // Animation du défilement des chiffres
    useEffect(() => {
        const interval = setInterval(() => {
            setColumns(prev => prev.map(col => 
                col.locked ? col : { ...col, val: (col.val + 1) % 10 }
            ));
        }, speed);
        return () => clearInterval(interval);
    }, [speed]);

    const lockPort = (id) => {
        setColumns(prev => {
            const next = prev.map(col => {
                if (col.id === id) {
                    const isMatch = col.val === col.target;
                    // Son de succès ou d'erreur
                    new Audio(isMatch ? "https://cdn.freesound.org/previews/264/264446_4322723-lq.mp3" : "https://cdn.freesound.org/previews/97/97044_321967-lq.mp3").play().catch(() => {});
                    return isMatch ? { ...col, locked: true } : col;
                }
                return col;
            });

            // Si tous les ports sont verrouillés
            if (next.every(c => c.locked)) {
                setTimeout(() => onComplete(), 500);
            }
            return next;
        });
    };

    return (
        <div className="absolute inset-0 bg-black/90 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-8 border border-indigo-500/30 rounded-lg animate-in zoom-in duration-300">
            <div className="mb-8 text-center">
                <h3 className="text-indigo-400 font-black tracking-[0.3em] uppercase text-sm mb-2">Manual Port Override</h3>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Network Speed: {200 - speed}ms latency</p>
            </div>

            <div className="flex gap-4 mb-12">
                {columns.map(col => (
                    <div key={col.id} className="flex flex-col items-center gap-4">
                        <div className={`w-16 h-24 border-2 rounded-xl flex items-center justify-center text-4xl font-mono font-black transition-all duration-300
                            ${col.locked ? 'border-emerald-500 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]' : 'border-white/10 text-white'}`}>
                            {col.val}
                        </div>
                        <div className="text-[10px] text-slate-600 font-bold uppercase tracking-tighter">Target: {col.target}</div>
                        <button 
                            onClick={() => lockPort(col.id)}
                            disabled={col.locked}
                            className={`w-full py-2 rounded-lg text-[10px] font-black uppercase transition-all
                                ${col.locked ? 'bg-emerald-500/10 text-emerald-500 cursor-default' : 'bg-indigo-600 hover:bg-indigo-500 text-white active:scale-95'}`}
                        >
                            {col.locked ? <Lock size={12} className="mx-auto"/> : 'Lock'}
                        </button>
                    </div>
                ))}
            </div>

            <div className="flex gap-4">
                <button onClick={onAbort} className="text-[10px] text-slate-500 hover:text-red-500 uppercase font-black tracking-widest transition-colors">
                    Cancel Scan
                </button>
            </div>
        </div>
    );
};

export default PortScanner;