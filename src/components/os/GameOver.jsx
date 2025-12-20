// src/components/os/GameOver.jsx
import React, { useState, useEffect } from 'react';
import { Siren, Skull, Terminal, BarChart3, Clock, Hash } from 'lucide-react';

const GameOver = ({ session, onReset }) => {
    const [phase, setPhase] = useState('GLITCH'); // 'GLITCH' ou 'REPORT'
    const [glitchText, setGlitchText] = useState('');

    useEffect(() => {
        // Son d'alarme critique
        const audio = new Audio("https://cdn.freesound.org/previews/415/415511_5121236-lq.mp3");
        audio.volume = 0.5;
        audio.loop = true;
        audio.play().catch(() => {});

        // Générateur de texte aléatoire pour l'effet glitch
        const chars = "ERROR_FATAL_SYSTEM_HALT_FBI_OPEN_UP_010101";
        const interval = setInterval(() => {
            setGlitchText(chars.split('').sort(() => 0.5 - Math.random()).join('').substring(0, 10));
        }, 50);

        // Transition vers le rapport après 3 secondes
        const timer = setTimeout(() => {
            setPhase('REPORT');
            clearInterval(interval);
        }, 3000);

        return () => {
            audio.pause();
            clearInterval(interval);
            clearTimeout(timer);
        };
    }, []);

    // Formatage du temps de jeu (si tu as une date de début, sinon on met une valeur fictive ou calculée)
    const playTime = session.startTime 
        ? Math.floor((Date.now() - session.startTime) / 60000) + " min" 
        : "N/A";

    if (phase === 'GLITCH') {
        return (
            <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-red-600/20 animate-pulse" />
                <div className="text-red-500 font-mono font-black text-9xl animate-bounce opacity-50 tracking-tighter">
                    {glitchText}
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center space-y-4">
                    <Siren size={120} className="text-red-500 mx-auto animate-ping" />
                    <h1 className="text-6xl text-white font-black bg-red-600 px-4 py-2 uppercase tracking-widest">
                        DÉTECTION CRITIQUE
                    </h1>
                </div>
                {/* Lignes de scan glitchées */}
                <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#ff0000_3px)] opacity-20" />
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-[9999] bg-[#0f0000] flex flex-col items-center justify-center p-6 font-mono text-red-500">
            {/* Arrière-plan statique FBI */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#450a0a_0%,_#000000_100%)]" />
            
            <div className="relative z-10 max-w-2xl w-full bg-black/80 border-2 border-red-600/50 p-8 rounded-sm shadow-[0_0_50px_rgba(220,38,38,0.3)] animate-in zoom-in duration-500">
                {/* Header Saisie */}
                <div className="flex items-center gap-6 border-b-4 border-red-600 pb-6 mb-8">
                    <div className="bg-red-600 text-black p-4 rounded-full">
                        <Skull size={48} strokeWidth={3} />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-white uppercase tracking-[0.2em] mb-1">
                            Avis de Saisie
                        </h1>
                        <p className="text-red-400 text-sm font-bold uppercase tracking-widest">
                            Bureau Fédéral d'Investigation // Cyber-Division
                        </p>
                    </div>
                </div>

                {/* Message central */}
                <div className="mb-8 text-center bg-red-900/10 p-4 border border-red-500/20 rounded">
                    <p className="text-lg text-white font-bold mb-2">
                        ADRESSE IP LOCALISÉE ET VERROUILLÉE.
                    </p>
                    <p className="text-sm text-red-400 uppercase">
                        Tout le matériel informatique a été confisqué. <br/>
                        Vos données cryptées ont été purgées définitivement.
                    </p>
                </div>

                {/* Statistiques de la session (Le "High Score") */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-red-950/30 p-4 border border-red-900/50 rounded flex items-center justify-between group hover:bg-red-900/20 transition-colors">
                        <div>
                            <div className="text-[10px] text-red-400 uppercase font-bold mb-1">Niveau Atteint</div>
                            <div className="text-2xl text-white font-black">{session.level}</div>
                        </div>
                        <Terminal className="text-red-600 opacity-50 group-hover:opacity-100" />
                    </div>

                    <div className="bg-red-950/30 p-4 border border-red-900/50 rounded flex items-center justify-between group hover:bg-red-900/20 transition-colors">
                        <div>
                            <div className="text-[10px] text-red-400 uppercase font-bold mb-1">Fortune Totale</div>
                            <div className="text-2xl text-white font-black">$ {(session.lifetimeEarnings || session.money).toLocaleString()}</div>
                        </div>
                        <BarChart3 className="text-red-600 opacity-50 group-hover:opacity-100" />
                    </div>

                    <div className="bg-red-950/30 p-4 border border-red-900/50 rounded flex items-center justify-between group hover:bg-red-900/20 transition-colors">
                        <div>
                            <div className="text-[10px] text-red-400 uppercase font-bold mb-1">Hacks Réussis</div>
                            <div className="text-2xl text-white font-black">{session.totalHacks || 0}</div>
                        </div>
                        <Hash className="text-red-600 opacity-50 group-hover:opacity-100" />
                    </div>

                    <div className="bg-red-950/30 p-4 border border-red-900/50 rounded flex items-center justify-between group hover:bg-red-900/20 transition-colors">
                        <div>
                            <div className="text-[10px] text-red-400 uppercase font-bold mb-1">Temps de Fuite</div>
                            <div className="text-2xl text-white font-black">{playTime}</div>
                        </div>
                        <Clock className="text-red-600 opacity-50 group-hover:opacity-100" />
                    </div>
                </div>

                {/* Bouton Reset */}
                <button 
                    onClick={onReset}
                    className="w-full bg-white text-black font-black uppercase py-4 text-sm tracking-[0.3em] hover:bg-red-500 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]"
                >
                    Initialiser une nouvelle identité
                </button>
            </div>
            
            <div className="absolute bottom-4 text-[10px] text-red-800 uppercase font-bold tracking-[0.5em] animate-pulse">
                Connexion Sécurisée Terminée - Dossier #884-AX
            </div>
        </div>
    );
};

export default GameOver;