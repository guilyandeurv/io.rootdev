// src/components/os/LoginScreen.jsx
import React, { useState } from 'react';
import { ShieldCheck, Terminal as TermIcon } from 'lucide-react';

const LoginScreen = ({ onLogin }) => {
    const [user, setUser] = useState('');
    const [loading, setLoading] = useState(false);
    const [cookieAccepted, setCookieAccepted] = useState(false);

    // Sons de connexion
    const playAuthClick = () => {
        const audio = new Audio("https://cdn.freesound.org/previews/264/264446_4322723-lq.mp3");
        audio.volume = 0.5;
        audio.play().catch(() => {});
    };

    const playSuccessOS = () => {
        const audio = new Audio("https://cdn.freesound.org/previews/496/496200_633184-lq.mp3");
        audio.volume = 0.6;
        audio.play().catch(() => {});
    };

    const handleTyping = (e) => {
        const val = e.target.value;
        setUser(val);
        const audio = new Audio("https://www.soundjay.com/communication/sounds/typewriter-key-1.mp3");
        audio.volume = 0.3;
        audio.play().catch(() => {});
    };

    const handleConnection = () => {
        setLoading(true);
        playAuthClick(); // Son au clic sur le bouton

        setTimeout(() => {
            playSuccessOS(); // Son de démarrage de l'OS
            // On attend encore un peu pour que le son de succès commence avant de changer d'écran
            setTimeout(() => {
                onLogin(user);
            }, 800);
        }, 1500);
    };

    return (
        <div className="w-full h-screen bg-[#020617] flex flex-col items-center justify-center font-sans relative overflow-hidden">
            {/* FOND D'ÉCRAN LOGIN */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#064e3b_0%,_#020617_100%)] opacity-40" />
            
            <div className="absolute inset-0 pointer-events-none opacity-10"
                style={{
                    background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 255, 0, 0.06))',
                    backgroundSize: '100% 4px, 3px 100%'
                }} 
            />

            <div className="z-10 w-full max-w-md p-1 bg-gradient-to-b from-emerald-500/20 to-transparent rounded-[2.5rem]">
                <div className="bg-slate-900/80 backdrop-blur-3xl p-10 rounded-[2.3rem] border border-white/5 shadow-2xl">
                    <div className="flex justify-center mb-8">
                        <div className="relative">
                            <div className="p-5 bg-emerald-500/10 rounded-2xl text-emerald-400 animate-pulse">
                                <ShieldCheck size={40} />
                            </div>
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-4 border-slate-900" />
                        </div>
                    </div>

                    <h1 className="text-2xl font-black text-center text-white mb-1 uppercase tracking-tighter italic">
                        ROOTAR.IO <span className="text-emerald-500">Nœud_v6</span>
                    </h1>
                    <p className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-bold">
                        Accès Réservé au Personnel Autorisé
                    </p>
                    
                    <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500/50 group-focus-within:text-emerald-400 transition-colors">
                            <TermIcon size={18} />
                        </div>
                        <input 
                            value={user} 
                            onChange={handleTyping} 
                            className="w-full bg-black/40 border border-white/5 focus:border-emerald-500/50 text-white pl-12 pr-5 py-4 rounded-2xl outline-none transition-all font-mono text-sm" 
                            placeholder="Identifiez-vous..." 
                            autoFocus 
                        />
                    </div>
                    
                    <button 
                        onClick={handleConnection} 
                        disabled={loading || !user || !cookieAccepted} 
                        className={`w-full py-4 rounded-2xl font-black text-xs uppercase mt-6 tracking-widest transition-all
                            ${loading || !user || !cookieAccepted 
                                ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                                : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-xl shadow-emerald-900/20 active:scale-95'}`}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-2 h-2 bg-white rounded-full animate-bounce" />
                                Authentification
                            </span>
                        ) : 'Établir la Liaison'}
                    </button>

                    <div className="mt-8 pt-8 border-t border-white/5 flex justify-center gap-6">
                        <div className="text-center">
                            <p className="text-[8px] text-slate-600 uppercase font-black">Chiffrement</p>
                            <p className="text-[10px] text-slate-400 font-bold">AES-256</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[8px] text-slate-600 uppercase font-black">État</p>
                            <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-tighter">Sécurisé</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Notification de consentement */}
            {!cookieAccepted && (
                <div className="absolute bottom-8 z-50 bg-slate-900/95 backdrop-blur-2xl border border-white/10 p-6 rounded-[2rem] shadow-2xl max-w-lg mx-4 flex flex-col md:flex-row items-center gap-6 animate-in slide-in-from-bottom-10 border-l-4 border-l-emerald-500">
                    <div className="flex-1">
                        <h4 className="text-white font-black uppercase text-xs tracking-widest mb-1">Protocole de Confidentialité</h4>
                        <p className="text-[10px] text-slate-400 leading-relaxed uppercase">
                            La persistance de session nécessite l'usage du LocalStorage. Aucun traçage externe n'est actif.
                        </p>
                    </div>
                    <button 
                        onClick={() => setCookieAccepted(true)} 
                        className="whitespace-nowrap bg-emerald-600 text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase hover:bg-emerald-500 transition-colors tracking-widest"
                    >
                        J'accepte
                    </button>
                </div>
            )}
        </div>
    );
};

export default LoginScreen;