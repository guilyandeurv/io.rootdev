import React from 'react';
import { Github, Info, Save } from 'lucide-react';
import { GAME_VERSION, GITHUB_URL } from '../../data/gameConfig';

const Settings = () => {
    return (
        <div className="flex flex-col h-full bg-[#0F172A] text-slate-300 font-sans p-8">
            <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">Paramètres du système</h2>
            
            <div className="space-y-6">
                {/* Bloc Version */}
                <div className="bg-slate-900/50 p-6 rounded-xl border border-white/5 flex items-start gap-4">
                    <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
                        <Info size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">io.rootdev.fr Build Info</h3>
                        <p className="text-sm text-slate-500 mt-1">Version actuelle: <span className="text-emerald-400 font-mono">{GAME_VERSION}</span></p>
                        <p className="text-xs text-slate-600 mt-2">Engine: React + Tailwind + Vite</p>
                    </div>
                </div>

                {/* Bloc GitHub */}
                <div className="bg-slate-900/50 p-6 rounded-xl border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-slate-800 rounded-lg text-white">
                            <Github size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-white">Source Code</h3>
                            <p className="text-xs text-slate-500">Contribuez ou ajoutez une étoile au projet :)</p>
                        </div>
                    </div>
                    <a 
                        href={GITHUB_URL} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-slate-200 transition-colors"
                    >
                        Ouvrir GitHub
                    </a>
                </div>

                {/* Bloc Sauvegarde (Info) */}
                <div className="bg-slate-900/50 p-6 rounded-xl border border-white/5 flex items-center gap-4 opacity-70">
                    <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-lg">
                        <Save size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-300">Auto-Save activée</h3>
                        <p className="text-xs text-slate-500">La progession est enregistrée automatiquement dans vos cookies.</p>
                    </div>
                </div>
            </div>
            
            <div className="mt-auto text-center text-[10px] text-slate-600">
                IO Game © RootDev.fr 2026 - par Guilyan
            </div>
        </div>
    );
};

export default Settings;