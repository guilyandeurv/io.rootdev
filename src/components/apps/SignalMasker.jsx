// src/components/apps/SignalMasker.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Radio } from 'lucide-react';

const SignalMasker = ({ trace, onReduceTrace, temp }) => {
    const [position, setPosition] = useState(50);
    const [target, setTarget] = useState({ min: 40, max: 60 });
    const [isActive, setIsActive] = useState(false);
    const [integrity, setIntegrity] = useState(100);
    
    // On utilise un Ref pour la dérive afin qu'elle soit persistante entre les rendus
    const driftRef = useRef(0);

    // 1. Contrôles avec vélocité
    useEffect(() => {
        const handleKeys = (e) => {
            if (!isActive) return;
            // La puissance des flèches diminue avec la chaleur (système qui répond mal)
            const power = temp > 90 ? 2 : 4; 
            if (e.key === 'ArrowLeft') driftRef.current -= power;
            if (e.key === 'ArrowRight') driftRef.current += power;
        };
        window.addEventListener('keydown', handleKeys);
        return () => window.removeEventListener('keydown', handleKeys);
    }, [isActive, temp]);

    // 2. Boucle de physique (60 FPS)
    useEffect(() => {
        let interval;
        if (isActive) {
            interval = setInterval(() => {
                // FACTEUR DE DIFFICULTÉ : augmente avec la température
                // À 100°C+, le multiplicateur est de 4x
                const difficultyMult = 1 + (temp / 30); 
                
                // On ajoute une force aléatoire chaotique
                driftRef.current += (Math.random() - 0.5) * difficultyMult;

                // Friction (pour que le curseur ne s'envole pas à l'infini)
                driftRef.current *= 0.92;

                setPosition(p => {
                    const next = p + driftRef.current;
                    const isStable = next >= target.min && next <= target.max;
                    
                    if (isStable && trace > 0) {
                        requestAnimationFrame(() => onReduceTrace(0.04));
                    } else if (!isStable) {
                        // Perte d'intégrité plus violente
                        setIntegrity(i => {
                            const loss = temp > 90 ? 1 : 0.4;
                            const nextI = Math.max(0, i - loss);
                            if (nextI === 0) setIsActive(false);
                            return nextI;
                        });
                    }
                    
                    // Rebond sur les bords
                    if (next <= 0 || next >= 100) {
                        driftRef.current *= -0.5; // Rebondit en perdant de la vitesse
                        return Math.max(0, Math.min(100, next));
                    }
                    return next;
                });
            }, 16); // ~60fps pour une fluidité totale
        } else {
            driftRef.current = 0;
        }
        return () => clearInterval(interval);
    }, [isActive, target, trace, onReduceTrace, temp]);

    // 3. Zone cible beaucoup plus mobile
    useEffect(() => {
        if (!isActive) return;
        const moveTarget = setInterval(() => {
            // La zone cible devient minuscule si c'est chaud
            const size = Math.max(5, 20 - (temp / 8)); 
            const min = Math.random() * (100 - size);
            setTarget({ min, max: min + size });
        }, temp > 80 ? 1200 : 2500); // Bouge 2x plus vite si surchauffe
        return () => clearInterval(moveTarget);
    }, [isActive, temp]);

    return (
        <div className="h-full bg-[#0b0f1a] p-6 flex flex-col font-mono text-slate-300 relative overflow-hidden">
             <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{ backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />

            <div className="flex justify-between items-center mb-8 bg-black/40 p-4 rounded-xl border border-white/10 z-10">
                <div className="flex items-center gap-3">
                    <Radio className={isActive ? "text-indigo-400 animate-pulse" : "text-slate-500"} />
                    <div>
                        <h2 className="text-white font-bold text-xs tracking-[0.2em] uppercase">Signal Masker v2</h2>
                        <p className={`text-[9px] font-bold ${temp > 90 ? 'text-red-500 animate-pulse' : 'text-slate-500'}`}>
                            CPU_TEMP: {Math.floor(temp)}°C {temp > 90 && '!! CRITICAL !!'}
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-[9px] text-slate-500 uppercase font-black tracking-widest">Integrity</div>
                    <div className={`text-sm font-bold ${integrity < 40 ? 'text-red-500 animate-pulse' : 'text-indigo-400'}`}>
                        {Math.floor(integrity)}%
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center space-y-12 z-10 px-10">
                <div className="w-full space-y-6">
                    <div className={`relative h-20 bg-black/60 rounded-2xl border-2 transition-colors duration-500 overflow-hidden shadow-2xl
                        ${integrity < 40 ? 'border-red-500/50' : 'border-white/5'}`}>
                        
                        {/* Target Zone */}
                        <div 
                            className="absolute h-full bg-indigo-500/20 border-x-2 border-indigo-400/50 transition-all duration-700 ease-in-out"
                            style={{ left: `${target.min}%`, width: `${target.max - target.min}%` }}
                        />
                        
                        {/* Cursor avec traînée (Glow) */}
                        <div 
                            className={`absolute top-0 bottom-0 w-1.5 z-10 transition-all duration-75
                                ${temp > 90 ? 'bg-orange-500 shadow-[0_0_20px_#f97316]' : 'bg-white shadow-[0_0_15px_#fff]'}`}
                            style={{ left: `${position}%` }}
                        />
                    </div>

                    <div className="flex justify-between text-[10px] uppercase font-black text-slate-600">
                        <span>L_FREQ</span>
                        <div className="flex gap-4">
                            <span className={isActive ? "text-emerald-500" : ""}>POS: {position.toFixed(1)}</span>
                            <span className={Math.abs(driftRef.current) > 2 ? "text-red-500" : ""}>VEL: {driftRef.current.toFixed(1)}</span>
                        </div>
                        <span>H_FREQ</span>
                    </div>
                </div>

                <button
                    onClick={() => {
                        if (integrity <= 0) setIntegrity(100);
                        setIsActive(!isActive);
                    }}
                    className={`px-12 py-4 rounded-xl font-black text-[11px] uppercase tracking-[0.4em] transition-all duration-300
                        ${isActive 
                            ? 'bg-red-900/20 text-red-500 border border-red-500/30 hover:bg-red-500/40' 
                            : 'bg-indigo-600 text-white shadow-lg hover:bg-indigo-500 hover:scale-105'
                        }`}
                >
                    {isActive ? 'Disconnect' : 'Connect to Relay'}
                </button>
            </div>
        </div>
    );
};

export default SignalMasker;