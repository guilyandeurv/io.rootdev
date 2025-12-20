// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Globe, Terminal as TermIcon } from 'lucide-react';

import { DIFFICULTY_CONFIG, generateNetworkMap, HARDWARE_CATALOG, XP_TABLE } from './data/gameConfig';

import LoginScreen from './components/os/LoginScreen';
import WindowFrame from './components/ui/WindowFrame';
import TaskBar from './components/os/TaskBar';
import GameOver from './components/os/GameOver'; // IMPORT DU GAME OVER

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
    const [temp, setTemp] = useState(20); // Température ambiante par défaut
    
    // NOUVEL ÉTAT POUR LE GAME OVER
    const [isGameOver, setIsGameOver] = useState(false);

    // --- GESTION THERMIQUE ---
    useEffect(() => {
        const coolingLvl = session?.hardware.cooling || 1;
        const coolingPower = HARDWARE_CATALOG.cooling.find(c => c.level === coolingLvl)?.cap || 1;

        const timer = setInterval(() => {
            setTemp(prev => {
                const nextTemp = Math.max(20, prev - (0.5 * coolingPower));
                
                // Pénalité de trace si surchauffe extrême
                if (nextTemp >= 100) {
                    setTrace(t => Math.min(100, t + 0.2));
                }
                return nextTemp;
            });
        }, 200);

        return () => clearInterval(timer);
    }, [session?.hardware.cooling]);

    const addHeat = (amount) => {
        const cpuLvl = session?.hardware.cpu || 1;
        const heatMult = HARDWARE_CATALOG.cpu.find(c => c.level === cpuLvl)?.heat || 1;
        setTemp(prev => Math.min(110, prev + (amount * heatMult)));
    };

    // --- DÉTECTION DU GAME OVER ---
    useEffect(() => {
        if (trace >= 100 && !isGameOver) {
            setIsGameOver(true);
            setWindows([]); // Ferme toutes les fenêtres pour l'effet dramatique
        }
    }, [trace, isGameOver]);

    // --- REVENUS PASSIFS (MINING) ---
    useEffect(() => {
        if (!session || isGameOver) return; // Arrêt si game over
        const gpuLvl = session.hardware.gpu || 0;
        const income = HARDWARE_CATALOG.gpu.find(g => g.level === gpuLvl)?.income || 0;
        
        if (income > 0) {
            const timer = setInterval(() => {
                setSession(prev => ({
                    ...prev,
                    money: prev.money + income,
                    lifetimeEarnings: (prev.lifetimeEarnings || prev.money) + income
                }));
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [session?.hardware.gpu, isGameOver]);

    // --- PERSISTANCE DES DONNÉES ---
    useEffect(() => {
        const save = localStorage.getItem('cyberos_v6');
        if (save) setSession(JSON.parse(save));
    }, []);
    
    useEffect(() => { 
        if (session && !isGameOver) {
            localStorage.setItem('cyberos_v6', JSON.stringify(session)); 
        }
    }, [session, isGameOver]);

    // --- INITIALISATION DU JEU ---
    const initGame = (username) => {
        setSession({ 
            username, 
            money: 1000, 
            xp: 0, 
            level: 1, 
            hardware: { cpu: 1, ram: 1, cooling: 1, network: 1, gpu: 0 }, 
            missions: generateNetworkMap(1),
            // STATS POUR LE GAME OVER
            totalHacks: 0,
            lifetimeEarnings: 1000,
            startTime: Date.now()
        });
        setWindows([{ id: 'darkweb', title: 'Dark Web', icon: Globe, isOpen: true }]);
        setActiveWin('darkweb');
        setTrace(0);
        setTemp(20);
        setIsGameOver(false);
    };

    // --- FONCTION DE RESET COMPLET (APPELÉE PAR GAMEOVER) ---
    const handleFullReset = () => {
        localStorage.removeItem('cyberos_v6');
        setIsGameOver(false);
        setTrace(0);
        setTemp(20);
        setSession(null); // Retour au login
    };

    const toggleWindow = (id, title, icon) => {
        setWindows(prev => {
            if (prev.find(w => w.id === id)) { setActiveWin(id); return prev.map(w => w.id === id ? { ...w, isOpen: true } : w); }
            return [...prev, { id, title, icon, isOpen: true }];
        });
        setActiveWin(id);
    };

    const handleHackResult = (success, cheatData = null) => {
        if (cheatData?.isReset) {
            handleFullReset();
            return;
        }

        if (cheatData) {
            setSession(prev => {
                const addedXp = cheatData.cheatXp || 0;
                const addedMoney = cheatData.cheatMoney || 0;
                
                // Recalcul du niveau (copié collé pour cheat)
                const newXpTotal = prev.xp + addedXp;
                let newLvl = prev.level;
                while (newLvl < XP_TABLE.length && newXpTotal >= XP_TABLE[newLvl]) { newLvl++; }

                return {
                    ...prev,
                    money: prev.money + addedMoney,
                    xp: newXpTotal,
                    level: newLvl,
                    lifetimeEarnings: (prev.lifetimeEarnings || prev.money) + addedMoney
                };
            });
            if (cheatData.cheatTrace) setTrace(prev => Math.max(0, Math.min(100, prev + cheatData.cheatTrace)));
            return;
        }

        const mission = scanTarget;
        setScanTarget(null);

        if (success && mission) {
            const config = DIFFICULTY_CONFIG[mission.difficulty];
            
            setSession(prev => {
                const currentXp = prev.xp + config.xp;
                let currentLvl = prev.level;
                while (currentLvl < XP_TABLE.length && currentXp >= XP_TABLE[currentLvl]) { currentLvl++; }

                const updatedMissions = prev.missions.map(m => {
                    if (m.id === mission.id) return { ...m, status: 'hacked' };
                    if (m.layer === mission.layer + 1 && m.status === 'locked') return { ...m, status: 'available' };
                    return m;
                });

                return {
                    ...prev,
                    money: prev.money + mission.budget,
                    xp: currentXp,
                    level: currentLvl,
                    missions: updatedMissions,
                    // STATS MISES À JOUR
                    totalHacks: (prev.totalHacks || 0) + 1,
                    lifetimeEarnings: (prev.lifetimeEarnings || prev.money) + mission.budget
                };
            });
            setTrace(prev => Math.min(100, prev + 5));
        } else if (!success && mission) {
            setTrace(prev => Math.min(100, prev + 15));
        }
    };

    const reduceTrace = (amount) => {
        setTrace(prev => Math.max(0, prev - amount));
    };

    const handleBuy = (cat, item) => setSession(prev => ({ ...prev, money: prev.money - item.cost, hardware: { ...prev.hardware, [cat]: item.level } }));
    
    const handleBuySoftware = (item) => {
        if (session.money < item.cost) {
            alert("Fonds insuffisants.");
            return;
        }

        setSession(prev => {
            let newXp = prev.xp;
            let newLvl = prev.level;

            // Gestion XP Boost
            if (item.effect.startsWith('xp_boost')) {
                const amount = parseInt(item.effect.split('_')[2]);
                newXp += amount;
                while (newLvl < XP_TABLE.length && newXp >= XP_TABLE[newLvl]) { newLvl++; }
            }

            return { 
                ...prev, 
                money: prev.money - item.cost,
                xp: newXp,
                level: newLvl
            };
        });

        // Gestion Trace Reduction
        if (item.effect.startsWith('trace_down')) {
            const amount = parseInt(item.effect.split('_')[2]);
            setTrace(prev => Math.max(0, prev - amount));
        }

        // Gestion Cooling 
        if (item.effect.startsWith('cool_down')) {
            const amount = parseInt(item.effect.split('_')[2]);
            setTemp(prev => Math.max(20, prev - amount));
        }

    };

    // --- RENDU PRINCIPAL ---
    if (!session) return <LoginScreen onLogin={initGame} />;

    return (
        <div className="w-full h-screen bg-black overflow-hidden relative font-sans selection:bg-indigo-500/30">
            {/* Si GAME OVER, on affiche l'écran rouge par dessus tout */}
            {isGameOver && <GameOver session={session} onReset={handleFullReset} />}

            {/* FOND D'ÉCRAN OS (Caché si Game Over pour éviter superposition bizarre) */}
            {!isGameOver && (
                <div className="absolute inset-0 bg-[#0f172a] bg-[radial-gradient(circle_at_20%_30%,_#1e293b_0%,_#0f172a_100%)]">
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                         style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
                </div>
            )}
            
            {/* FENÊTRES DE L'OS (Seulement si pas Game Over) */}
            {!isGameOver && windows.map(w => w.isOpen && (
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

            {/* BARRE DES TÂCHES (Seulement si pas Game Over) */}
            {!isGameOver && (
                <TaskBar windows={windows} toggleWindow={toggleWindow} session={session} trace={trace} temp={temp} />
            )}
        </div>
    );
}