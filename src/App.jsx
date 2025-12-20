// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Globe, Terminal as TermIcon } from 'lucide-react';

import { DIFFICULTY_CONFIG, generateNetworkMap, HARDWARE_CATALOG, XP_TABLE } from './data/gameConfig';

import LoginScreen from './components/os/LoginScreen';
import WindowFrame from './components/ui/WindowFrame';
import TaskBar from './components/os/TaskBar';

import DarkWeb from './components/apps/DarkWeb';
import Shop from './components/apps/Shop';
import Terminal from './components/apps/Terminal';
import Wiki from './components/apps/Wiki';
import Settings from './components/apps/Settings';
import SignalMasker from './components/apps/SignalMasker';

export default function CyberOS() {
    const [session, setSession] = useState(null);
    const [windows, setWindows] = useState([]);
    const [activeWin, setActiveWin] = useState(null);
    const [scanTarget, setScanTarget] = useState(null);
    const [trace, setTrace] = useState(0);
    const [temp, setTemp] = useState(0);

    useEffect(() => {
        const coolingLvl = session?.hardware.cooling || 1;
        const coolingPower = HARDWARE_CATALOG.cooling.find(c => c.level === coolingLvl)?.cap || 1;

        const timer = setInterval(() => {
            setTemp(prev => {
                // Refroidissement passif : plus le cooling est haut, plus ça descend vite
                const nextTemp = Math.max(0, prev - (0.5 * coolingPower));
                
                // Si la température atteint 100, on inflige une pénalité de Trace
                if (nextTemp >= 100) {
                    setTrace(t => Math.min(100, t + 0.2));
                }
                return nextTemp;
            });
        }, 200);

        return () => clearInterval(timer);
    }, [session?.hardware.cooling]);

    // Fonction pour faire chauffer le CPU (sera appelée par le Terminal)
    const addHeat = (amount) => {
        const cpuLvl = session?.hardware.cpu || 1;
        const heatMult = HARDWARE_CATALOG.cpu.find(c => c.level === cpuLvl)?.heat || 1;
        setTemp(prev => Math.min(110, prev + (amount * heatMult)));
    };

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
        setSession({ 
            username, 
            money: 0, 
            xp: 0, 
            level: 1, 
            hardware: { cpu: 1, ram: 1, cooling: 1, network: 1, gpu: 0 }, 
            missions: generateNetworkMap(1) // <--- CHANGEMENT ICI
        });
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

    const handleHackResult = (success, cheatData = null) => {
        // --- LOGIQUE DE RESET TOTAL ---
        if (cheatData?.isReset) {
            setSession(prev => ({
                ...prev,
                money: 0,
                xp: 0,
                level: 1,
                hardware: { cpu: 1, ram: 1, cooling: 1, network: 1, gpu: 0 },
                missions: generateNetworkMap(1)
            }));
            setTrace(0);
            return;
        }

        // --- LOGIQUE CHEAT CODES ---
        if (cheatData) {
            setSession(prev => {
                const addedXp = cheatData.cheatXp || 0;
                const newXpTotal = prev.xp + addedXp;
                let newLvl = prev.level;
                while (newLvl < XP_TABLE.length && newXpTotal >= XP_TABLE[newLvl]) {
                    newLvl++;
                }
                return {
                    ...prev,
                    money: prev.money + (cheatData.cheatMoney || 0),
                    xp: newXpTotal,
                    level: newLvl
                };
            });
            if (cheatData.cheatTrace) setTrace(prev => Math.max(0, Math.min(100, prev + cheatData.cheatTrace)));
            return;
        }

        // --- LOGIQUE DE MISSION NORMALE (NODE MAP) ---
        const mission = scanTarget;
        setScanTarget(null);

        if (success && mission) {
            const config = DIFFICULTY_CONFIG[mission.difficulty];
            
            setSession(prev => {
                // Calcul de l'XP à l'intérieur du setter pour éviter le ReferenceError
                const currentXp = prev.xp + config.xp;
                let currentLvl = prev.level;

                while (currentLvl < XP_TABLE.length && currentXp >= XP_TABLE[currentLvl]) {
                    currentLvl++;
                }

                // Mise à jour de la carte des nœuds
                const updatedMissions = prev.missions.map(m => {
                    // 1. On marque le nœud réussi
                    if (m.id === mission.id) return { ...m, status: 'hacked' };
                    
                    // 2. On débloque les nœuds adjacents (couche suivante)
                    // Si le nœud est au niveau juste au-dessus, on le déverrouille
                    if (m.layer === mission.layer + 1 && m.status === 'locked') {
                        return { ...m, status: 'available' };
                    }
                    return m;
                });

                return {
                    ...prev,
                    money: prev.money + mission.budget,
                    xp: currentXp,
                    level: currentLvl,
                    missions: updatedMissions
                };
            });

            setTrace(prev => Math.min(100, prev + 5));
        } else if (!success && mission) {
            setTrace(prev => Math.min(100, prev + 15));
            // Optionnel : on pourrait verrouiller le nœud ou le laisser disponible
        }
    };

    const reduceTrace = (amount) => {
        setTrace(prev => Math.max(0, prev - amount));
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
            <div className="absolute inset-0 bg-[#0f172a] bg-[radial-gradient(circle_at_20%_30%,_#1e293b_0%,_#0f172a_100%)]">
                {/* Optionnel : ajout d'un léger effet de grain/bruit pour le réalisme */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
            </div>
            
            {windows.map(w => w.isOpen && (
                <WindowFrame key={w.id} id={w.id} title={w.title} icon={w.icon} isActive={activeWin === w.id} onFocus={setActiveWin} onClose={(id) => setWindows(p => p.map(wi => wi.id === id ? {...wi, isOpen:false} : wi))} initialX={100 + Math.random()*50} initialY={100 + Math.random()*50}>
                    {w.id === 'darkweb' && (
                        <DarkWeb 
                            missions={session.missions} 
                            onRequestScan={(m) => {setScanTarget(m); toggleWindow('terminal', 'Terminal', TermIcon)}} 
                            onRefresh={() => setSession(p => ({...p, missions: generateNetworkMap(p.level)}))} 
                            session={session}
                        />
                    )}
                    {w.id === 'terminal' && <Terminal scanTarget={scanTarget} hardware={session.hardware} onHackResult={handleHackResult} addHeat={addHeat} />}
                    {w.id === 'shop' && <Shop session={session} onBuy={handleBuy} onBuySoftware={handleBuySoftware} />}
                    {w.id === 'wiki' && <Wiki />}
                    {w.id === 'settings' && <Settings />}
                    {w.id === 'masker' && (
                        <SignalMasker 
                            trace={trace} 
                            onReduceTrace={reduceTrace} 
                            temp={temp}
                        />
                    )}
                </WindowFrame>
            ))}

            <TaskBar windows={windows} toggleWindow={toggleWindow} session={session} trace={trace} temp={temp} />
        </div>
    );
}