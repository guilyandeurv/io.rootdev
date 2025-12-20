// src/components/os/LoginScreen.jsx
import React, { useState } from 'react';
import { Lock } from 'lucide-react';

const LoginScreen = ({ onLogin }) => {
    const [user, setUser] = useState('');
    const [loading, setLoading] = useState(false);
    const [cookieAccepted, setCookieAccepted] = useState(false);

    return (
        <div className="w-full h-screen bg-black flex flex-col items-center justify-center font-sans relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1e1b4b_0%,_#000000_100%)] opacity-50" />
            <div className="z-10 w-full max-w-md p-10 bg-slate-900/50 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-2xl">
                <div className="flex justify-center mb-8"><div className="p-4 bg-indigo-500/20 rounded-2xl text-indigo-400"><Lock size={32} /></div></div>
                <h1 className="text-3xl font-bold text-center text-white mb-2">CyberOS v6.0</h1>
                <p className="text-center text-slate-500 text-sm mb-10">Secure Environment</p>
                
                <input value={user} onChange={e => setUser(e.target.value)} className="w-full bg-black/40 border border-white/10 focus:border-indigo-500 text-white px-5 py-4 rounded-xl outline-none" placeholder="Enter username..." autoFocus />
                
                <button onClick={() => {setLoading(true); setTimeout(() => onLogin(user), 1500)}} disabled={loading || !user || !cookieAccepted} className={`w-full py-4 rounded-xl font-bold text-sm uppercase mt-6 transition-all ${loading || !user || !cookieAccepted ? 'bg-slate-800 text-slate-500' : 'bg-indigo-600 text-white hover:bg-indigo-500'}`}>
                    {loading ? 'Decrypting...' : 'Connect'}
                </button>
            </div>
            {!cookieAccepted && (
                <div className="absolute bottom-8 z-50 bg-slate-900/90 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl max-w-lg mx-4 flex flex-col md:flex-row items-center gap-6 animate-in slide-in-from-bottom-10">
                    <div className="flex-1"><h4 className="text-white font-bold mb-1">System Notice</h4><p className="text-xs text-slate-400">We use local storage for save data only.</p></div>
                    <button onClick={() => setCookieAccepted(true)} className="whitespace-nowrap bg-white text-black px-6 py-3 rounded-xl text-xs font-bold hover:bg-slate-200">I Understand</button>
                </div>
            )}
        </div>
    );
};

export default LoginScreen;