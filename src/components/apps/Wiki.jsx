// src/components/apps/Wiki.jsx
import React from 'react';

const Wiki = () => (
    <div className="flex h-full text-slate-300 font-sans">
      <div className="w-64 border-r border-white/5 bg-black/20 p-4 space-y-1">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Documentation</div>
        {['Gameplay Basics', 'Hardware Guide', 'Terminal Commands', 'Passive Income'].map(item => (
          <div key={item} className="p-3 rounded-lg text-sm font-medium hover:bg-white/5 cursor-pointer text-slate-400 hover:text-white transition-colors">{item}</div>
        ))}
      </div>
      <div className="flex-1 p-8 overflow-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Guide de Survie</h1>
        <p className="text-slate-400 mb-8">Base de connaissances CyberOS.</p>
        <div className="space-y-8">
          <section>
            <h3 className="text-lg text-indigo-400 font-bold mb-2">1. Scanner & Hacker</h3>
            <p className="text-sm leading-relaxed">
              Dans le <strong>Dark Web</strong>, lancez un Scan. Le <strong>Terminal</strong> analyse la cible.
              Tapez <code className="bg-slate-800 px-1 rounded text-emerald-400">hack</code> pour attaquer.
            </p>
          </section>
        </div>
      </div>
    </div>
);

export default Wiki;