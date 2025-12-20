// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Globe, Terminal as TermIcon } from 'lucide-react';

import { DIFFICULTY_CONFIG, generateMissionList, HARDWARE_CATALOG, XP_TABLE } from './data/gameConfig';

import LoginScreen from './components/os/LoginScreen';
import WindowFrame from './components/ui/WindowFrame';
import TaskBar from './components/os/TaskBar';

import DarkWeb from './components/apps/DarkWeb';
import Shop from './components/apps/Shop';
import Terminal from './components/apps/Terminal';
import Wiki from './components/apps/Wiki';
import Settings from './components/apps/Settings';

export default function CyberOS() {
    const [session, setSession] = useState(null);
    const [windows, setWindows] = useState([]);
    const [activeWin, setActiveWin] = useState(null);
    const [scanTarget, setScanTarget] = useState(null);
    const [trace, setTrace] = useState(0);

    // TRACE DECAY
    useEffect(() => {
        const interval = setInterval(() => setTrace(prev => Math.max(0, prev - 0.5)), 3000);
        return () => clearInterval(interval);
    }, []);

    // GAME OVER
    useEffect(() => {
        if (trace >= 100) {
            alert("⚠️ SYSTEM FAILURE ⚠️\n\nFBI RAID DETECTED.\nAssets Seized.");
            setSession(prev => ({ ...prev, money: 0, xp: Math.floor(prev.xp * 0.8) }));
            setTrace(0);
        }
    }, [trace]);

    // PASSIVE INCOME
    useEffect(() => {
        if (!session) return;
        const gpuLvl = session.hardware.gpu || 0;
        const income = HARDWARE_CATALOG.gpu.find(g => g.level === gpuLvl)?.income || 0;
        if (income > 0) {
            const timer = setInterval(() => setSession(prev => ({ ...prev, money: prev.money + income })), 1000);
            return () => clearInterval(timer);
        }
    }, [session?.hardware.gpu]);

    // LOAD / SAVE
    useEffect(() => {
        const save = localStorage.getItem('cyberos_v6');
        if (save) setSession(JSON.parse(save));
    }, []);
    useEffect(() => { if (session) localStorage.setItem('cyberos_v6', JSON.stringify(session)); }, [session]);

    const initGame = (username) => {
        setSession({ username, money: 0, xp: 0, level: 1, hardware: { cpu: 1, ram: 1, cooling: 1, network: 1, gpu: 0 }, missions: generateMissionList(6, 1) });
        setWindows([{ id: 'darkweb', title: 'Dark Web', icon: Globe, isOpen: true }]);
        setActiveWin('darkweb');
    };

    const toggleWindow = (id, title, icon) => {
        setWindows(prev => {
            if (prev.find(w => w.id === id)) { setActiveWin(id); return prev.map(w => w.id === id ? { ...w, isOpen: true } : w); }
            return [...prev, { id, title, icon, isOpen: true }];
        });
        setActiveWin(id);
    };

    const handleHackResult = (success) => {
        setScanTarget(null);
        if (success && scanTarget) {
            const config = DIFFICULTY_CONFIG[scanTarget.difficulty];
            let newXp = session.xp + config.xp;
            let newLvl = 1;
            while(newLvl < XP_TABLE.length && newXp >= XP_TABLE[newLvl]) newLvl++;
            
            setSession(prev => ({
                ...prev,
                money: prev.money + scanTarget.budget,
                xp: newXp,
                level: newLvl,
                missions: prev.missions.filter(m => m.id !== scanTarget.id)
            }));
            setTrace(prev => Math.min(100, prev + 5));
        } else {
            setTrace(prev => Math.min(100, prev + 15));
        }
    };

    const handleBuy = (cat, item) => setSession(prev => ({ ...prev, money: prev.money - item.cost, hardware: { ...prev.hardware, [cat]: item.level } }));
    
    const handleBuySoftware = (item) => {
        setSession(prev => ({ ...prev, money: prev.money - item.cost }));
        if (item.effect === 'trace_down_30') setTrace(prev => Math.max(0, prev - 30));
        if (item.effect === 'trace_down_60') setTrace(prev => Math.max(0, prev - 60));
        alert(`${item.name} used.`);
    };

    if (!session) return <LoginScreen onLogin={initGame} />;

    return (
        <div className="w-full h-screen bg-black overflow-hidden relative font-sans selection:bg-indigo-500/30">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#1e1b4b_0%,_#000000_100%)]" />
            
            {windows.map(w => w.isOpen && (
                <WindowFrame key={w.id} id={w.id} title={w.title} icon={w.icon} isActive={activeWin === w.id} onFocus={setActiveWin} onClose={(id) => setWindows(p => p.map(wi => wi.id === id ? {...wi, isOpen:false} : wi))} initialX={100 + Math.random()*50} initialY={100 + Math.random()*50}>
                    {w.id === 'darkweb' && <DarkWeb missions={session.missions} onRequestScan={(m) => {setScanTarget(m); toggleWindow('terminal', 'Terminal', TermIcon)}} onRefresh={() => setSession(p => ({...p, missions: generateMissionList(6, session.level)}))} />}
                    {w.id === 'terminal' && <Terminal scanTarget={scanTarget} hardware={session.hardware} onHackResult={handleHackResult} />}
                    {w.id === 'shop' && <Shop session={session} onBuy={handleBuy} onBuySoftware={handleBuySoftware} />}
                    {w.id === 'wiki' && <Wiki />}
                    {w.id === 'settings' && <Settings />}
                </WindowFrame>
            ))}

            <TaskBar windows={windows} toggleWindow={toggleWindow} session={session} trace={trace} />
        </div>
    );
}