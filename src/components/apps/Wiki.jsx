// src/components/apps/Wiki.jsx
import React, { useState } from 'react';
import { Book, Cpu, ShieldAlert, Radio, Globe, Terminal, ShoppingCart, Zap } from 'lucide-react';

const Wiki = () => {
    const [activeSection, setActiveSection] = useState('Basics');

    const sections = [
        { id: 'Basics', icon: Globe, label: 'Gameplay Basics' },
        { id: 'Network', icon: Terminal, label: 'Network & Nodes' },
        { id: 'Thermal', icon: Cpu, label: 'Thermal Management' },
        { id: 'Security', icon: ShieldAlert, label: 'Trace & Masking' },
        { id: 'Market', icon: ShoppingCart, label: 'Hardware Guide' },
    ];

    const content = {
        Basics: (
            <div className="space-y-6 animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Globe className="text-indigo-400" /> Guide de Survie CyberOS
                </h2>
                <p className="text-slate-400 leading-relaxed">
                    Bienvenue dans l'ombre. Votre but est d'infiltrer les infrastructures des méga-corporations. 
                    Chaque action laisse une trace. Gérez votre matériel, votre température et votre anonymat pour devenir une légende.
                </p>
                <div className="bg-indigo-500/10 border border-indigo-500/20 p-4 rounded-xl">
                    <h4 className="text-indigo-400 font-bold text-sm mb-2 uppercase tracking-widest">Cycle de Jeu</h4>
                    <ul className="text-sm space-y-2 text-slate-300">
                        <li>• <span className="text-white font-bold">Infiltration :</span> Choisissez une cible sur la Network Map.</li>
                        <li>• <span className="text-white font-bold">Port Scanning :</span> Synchronisez les fréquences de ports (Difficulté Medium+).</li>
                        <li>• <span className="text-white font-bold">Brèche :</span> Recopiez les paquets dans le Terminal avant la fin du temps.</li>
                        <li>• <span className="text-white font-bold">Évaporation :</span> Utilisez le Signal Masker pour effacer vos traces.</li>
                    </ul>
                </div>
            </div>
        ),
        Network: (
            <div className="space-y-6 animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Terminal className="text-emerald-400" /> Nœuds & Port Scanning
                </h2>
                <p className="text-slate-400 leading-relaxed">
                    Le réseau est une hiérarchie protégée par des couches. Pour les cibles sécurisées, une analyse de ports manuelle est requise.
                </p>

                <div className="bg-slate-900/50 p-4 rounded-xl border border-indigo-500/30">
                    <h3 className="text-indigo-400 font-bold text-sm mb-2 flex items-center gap-2">
                        <Zap size={14} /> Le Mini-Jeu : Port Override
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                        Certains systèmes (Medium et plus) cryptent leurs ports d'entrée. Vous verrez 4 colonnes de chiffres défiler. 
                        Votre objectif est de cliquer sur <strong>"Lock"</strong> exactement au moment où le chiffre affiché correspond à la <strong>Target</strong>.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3 mt-2 text-[10px]">
                        <div className="p-2 bg-black/40 rounded border border-white/5">
                            <span className="text-white font-bold block mb-1 uppercase">Vitesse (Speed)</span>
                            Dépend de votre <strong>Network Card</strong>. Plus elle est puissante, plus le défilement est lent et facile à lire.
                        </div>
                        <div className="p-2 bg-black/40 rounded border border-white/5">
                            <span className="text-white font-bold block mb-1 uppercase">Échec</span>
                            Un mauvais verrouillage n'est pas fatal, mais vous fait perdre un temps précieux pendant que votre <strong>Trace</strong> continue de monter.
                        </div>
                    </div>
                </div>
            </div>
        ),
        Thermal: (
            <div className="space-y-6 animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Cpu className="text-orange-400" /> Gestion de la Surchauffe (HEAT)
                </h2>
                <p className="text-slate-400 leading-relaxed">
                    Votre processeur n'est pas infini. Chaque caractère tapé dans le terminal génère de la chaleur.
                </p>
                
                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl">
                    <h4 className="text-red-400 font-bold text-sm mb-2 uppercase">Thermal Throttling</h4>
                    <p className="text-xs text-slate-300">
                        Si votre température dépasse <span className="text-white font-bold">100°C</span> :
                        <br/>1. Votre <strong>Trace</strong> augmente automatiquement (ventilateurs bruyants).
                        <br/>2. Le <strong>Signal Masker</strong> devient instable et difficile à contrôler.
                    </p>
                </div>
                <p className="text-xs italic text-slate-500 italic">Astuce : Investissez dans le "Cooling" au Market pour refroidir plus vite entre deux hacks.</p>
            </div>
        ),
        Security: (
            <div className="space-y-6 animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Radio className="text-indigo-400" /> Anonymat & Signal Masker
                </h2>
                <div className="space-y-4">
                    <section>
                        <h3 className="text-white font-bold text-sm underline decoration-indigo-500 decoration-2 underline-offset-4 mb-2">La Jauge de Trace</h3>
                        <p className="text-sm text-slate-400">
                            Si elle atteint 100%, le FBI localise votre serveur. C'est la fin. Vous perdrez tout votre argent et une partie de votre XP.
                        </p>
                    </section>
                    <section className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
                        <h3 className="text-indigo-400 font-bold text-sm mb-2">Application Signal Masker</h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                            C'est votre outil de défense principal. Activez-le pour injecter des paquets leurres. 
                            Maintenez la fréquence avec les <span className="text-white font-bold">Touches Fléchées</span>. 
                            Tant que le signal est stable, votre trace diminue.
                        </p>
                    </section>
                </div>
            </div>
        ),
        Market: (
            <div className="space-y-6 animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <ShoppingCart className="text-yellow-400" /> Hardware & Catalog
                </h2>
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 border border-white/5 rounded-lg bg-black/20">
                        <div className="text-white font-bold text-xs mb-1 uppercase tracking-tighter">CPU</div>
                        <p className="text-[10px] text-slate-500">Débloque l'accès aux cibles de haute sécurité.</p>
                    </div>
                    <div className="p-3 border border-white/5 rounded-lg bg-black/20">
                        <div className="text-white font-bold text-xs mb-1 uppercase tracking-tighter">RAM</div>
                        <p className="text-[10px] text-slate-500">Augmente le temps alloué pour le mini-jeu de hack.</p>
                    </div>
                    <div className="p-3 border border-white/5 rounded-lg bg-black/20">
                        <div className="text-white font-bold text-xs mb-1 uppercase tracking-tighter">Cooling</div>
                        <p className="text-[10px] text-slate-500">Accélère le refroidissement passif du processeur.</p>
                    </div>
                    <div className="p-3 border border-white/5 rounded-lg bg-black/20">
                        <div className="text-white font-bold text-xs mb-1 uppercase tracking-tighter">NETWORK</div>
                        <p className="text-[10px] text-slate-500">Accélère le scan et ralentit le mini-jeu de ports.</p>
                    </div>
                </div>
            </div>
        )
    };

    return (
        <div className="flex h-full bg-[#030712] text-slate-300 font-sans">
            {/* Sidebar de navigation */}
            <div className="w-64 border-r border-white/5 bg-black/40 p-6 flex flex-col gap-1">
                <div className="flex items-center gap-2 mb-8">
                    <Book className="text-indigo-500" size={20} />
                    <span className="text-xs font-black text-white uppercase tracking-[0.2em]">Cyber_Wiki</span>
                </div>
                
                {sections.map(section => (
                    <button 
                        key={section.id} 
                        onClick={() => setActiveSection(section.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl text-xs font-bold transition-all
                            ${activeSection === section.id 
                                ? 'bg-indigo-500/10 text-white border border-indigo-500/20' 
                                : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'}`}
                    >
                        <section.icon size={16} />
                        {section.label}
                    </button>
                ))}

                <div className="mt-auto p-4 bg-white/[0.02] rounded-xl border border-white/5">
                    <p className="text-[9px] text-slate-600 uppercase font-black tracking-widest leading-loose">
                        Version 0.7.0 Alpha<br/>Build: 2025_DEC_20
                    </p>
                </div>
            </div>

            {/* Zone de contenu */}
            <div className="flex-1 p-12 overflow-auto relative">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <Book size={200} />
                </div>
                <div className="max-w-2xl relative z-10">
                    {content[activeSection]}
                </div>
            </div>
        </div>
    );
};

export default Wiki;