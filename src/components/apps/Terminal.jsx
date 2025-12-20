// src/components/apps/Terminal.jsx
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { DIFFICULTY_CONFIG, HACK_DICT, HARDWARE_CATALOG } from '../../data/gameConfig';
import PortScanner from './sub/PortScanner';

const Terminal = ({ scanTarget, hardware, onHackResult, addHeat }) => {
    const [history, setHistory] = useState([{ text: 'RootDevOS Shell v6.2 initialized...', type: 'sys' }]);
    const [input, setInput] = useState('');
    const [mode, setMode] = useState('IDLE');
    const [game, setGame] = useState(null);
    const [shake, setShake] = useState(false);
    const [scanText, setScanText] = useState('');
    
    const inputRef = useRef(null);
    const bottomRef = useRef(null);
    const timerRef = useRef(null);
    const isDone = useRef(false);
    
    // Nouvel état pour le mini-jeu de ports
    const [isPortDecoded, setIsPortDecoded] = useState(false);

    // --- CONFIGURATION AUDIO ---
    const sounds = useMemo(() => ({
        keySuccess: new Audio("https://www.soundjay.com/communication/sounds/typewriter-key-1.mp3"),
        keyError: new Audio("https://cdn.freesound.org/previews/662/662780_7395592-lq.mp3"), 
        hackSuccess: new Audio("https://cdn.freesound.org/previews/242/242501_4414128-lq.mp3"),
        hackFailure: new Audio("https://www.soundjay.com/buttons/sounds/beep-03.mp3"),
        scanInit: new Audio("https://cdn.freesound.org/previews/706/706445_10485202-lq.mp3"),
        systemPurged: new Audio("https://cdn.freesound.org/previews/72/72865_7037-lq.mp3"),
    }), []);

    const play = (soundKey, volume = 0.5) => {
        const sound = sounds[soundKey];
        if (sound) {
            sound.muted = false;
            sound.volume = volume;
            sound.currentTime = 0;
            sound.play().catch(() => {});
        }
    };

    const focusInput = () => {
        inputRef.current?.focus();
        Object.values(sounds).forEach(s => {
            s.play().then(() => { s.pause(); s.currentTime = 0; }).catch(() => {});
        });
    };

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history, input]);

    // --- LOGIQUE DE SCAN ---
    useEffect(() => {
        if (scanTarget && scanTarget.ip && mode === 'IDLE') {
            isDone.current = false;
            setIsPortDecoded(false); // Reset le décodage pour la nouvelle cible
            setMode('SCANNING');
            play('scanInit', 0.2);
            setHistory(prev => [...prev, { text: `Establishing secure link to ${scanTarget.ip}...`, type: 'sys' }]);
            
            const netLvl = hardware.network || 1;
            const scanTime = HARDWARE_CATALOG.network.find(n => n.level === netLvl)?.speed || 3000;

            const timer = setTimeout(() => {
                const config = DIFFICULTY_CONFIG[scanTarget.difficulty];
                if (!config) { setMode('IDLE'); return; }

                setHistory(prev => [
                    ...prev, 
                    { text: '--- TARGET ANALYSIS ---', type: 'success' },
                    { text: `SECURITY: ${scanTarget.difficulty?.toUpperCase()}`, type: 'info' },
                    { text: `MIN CPU: Lvl ${config.reqCpu}`, type: hardware.cpu < config.reqCpu ? 'error' : 'info' },
                    { text: `BOUNTY: $${scanTarget.budget?.toLocaleString()}`, type: 'info' },
                    { text: '--------------------------------', type: 'sys' }
                ]);

                // Logique d'activation du mini-jeu de port
                if (scanTarget.difficulty !== 'easy') {
                    setHistory(prev => [...prev, { text: 'ENCRYPTED PORTS DETECTED. Manual override required.', type: 'warn' }]);
                    setMode('PORT_DECODING');
                } else {
                    setHistory(prev => [...prev, { text: 'Type "hack" to confirm or "clear" to abort.', type: 'warn' }]);
                    setIsPortDecoded(true);
                    setMode('DECISION');
                }
            }, scanTime);
            return () => clearTimeout(timer);
        }
    }, [scanTarget, hardware.cpu, hardware.network]);

    // Animation glitch pendant scan
    useEffect(() => {
        if (mode === 'SCANNING') {
            const interval = setInterval(() => {
                const chars = "010101_#X$%&@";
                let str = "";
                for(let i=0; i<20; i++) str += chars[Math.floor(Math.random()*chars.length)];
                setScanText(str);
            }, 80);
            return () => clearInterval(interval);
        }
    }, [mode]);

    // Timer du mini-jeu de hack
    useEffect(() => {
        if (mode === 'HACKING' && game && !isDone.current) {
            timerRef.current = setInterval(() => {
                setGame(prev => {
                    if (!prev || prev.time <= 0) {
                        if (!isDone.current) endGame(false);
                        return prev;
                    }
                    return { ...prev, time: prev.time - 0.1 };
                });
            }, 100);
        }
        return () => clearInterval(timerRef.current);
    }, [mode, game]);

    const endGame = (success) => {
        if (isDone.current) return;
        isDone.current = true;
        
        clearInterval(timerRef.current);
        setMode('IDLE');
        setGame(null);
        setInput('');

        if (success) {
            play('hackSuccess', 0.5);
            setHistory(prev => [...prev, { text: 'BREACH SUCCESSFUL.', type: 'success' }]);
            onHackResult(true);
        } else {
            play('hackFailure', 0.5);
            setHistory(prev => [...prev, { text: 'CONNECTION LOST.', type: 'error' }]);
            onHackResult(false);
        }
    };

    const handleInput = (e) => {
        const val = e.target.value;
        if (mode === 'HACKING' && game && !isDone.current) {
            const currentStep = game.steps[game.index];
            if (val.length < input.length) { setInput(val); return; }
            
            const lastChar = val.slice(-1);
            const expectedChar = currentStep[val.length - 1];

            if (lastChar.toLowerCase() !== expectedChar.toLowerCase()) {
                play('keyError', 0.5);
                setShake(true);
                setTimeout(() => setShake(false), 200);
                return; 
            }

            play('keySuccess', 0.2);
            setInput(val);
            addHeat(1.2);

            if (val.toLowerCase() === currentStep.toLowerCase()) {
                if (game.index + 1 >= game.steps.length) {
                    endGame(true);
                } else {
                    setInput('');
                    setGame(prev => ({ ...prev, index: prev.index + 1 }));
                }
            }
            return;
        }
        setInput(val);
    };

    const handleKeyDown = (e) => {
        if (mode === 'HACKING' || mode === 'PORT_DECODING') return;
        if (e.key === 'Enter') {
            const cmd = input.trim().toLowerCase();

            setHistory(prev => [...prev, { text: input, type: 'user' }]);
            setInput('');

            if (mode === 'CONFIRM_RESET') {
                if (cmd === 'y' || cmd === 'yes') {
                    play('systemPurged', 0.6);
                    onHackResult(true, { isReset: true });
                }
                setMode('IDLE');
                return;
            }

            if (cmd.startsWith('sudo ')) {
                const parts = cmd.split(' ');
                const action = parts[1];
                const value = parseInt(parts[2]);

                if (action === 'reset') {
                    setHistory(p => [...p, { text: "⚠️ WARNING: Wipe all progress and hardware? (y/n)", type: 'warn' }]);
                    setMode('CONFIRM_RESET');
                }
                if (action === 'money') onHackResult(true, { cheatMoney: value || 10000 });
                if (action === 'xp') onHackResult(true, { cheatXp: value || 5000 });
                if (action === 'untrace') onHackResult(true, { cheatTrace: -100 });
                return;
            }

            if (mode === 'DECISION' && cmd === 'hack') {
                if (!isPortDecoded) {
                    setHistory(p => [...p, { text: "ERROR: Port encryption active. Unable to inject.", type: 'error' }]);
                    return;
                }

                const config = DIFFICULTY_CONFIG[scanTarget.difficulty];
                if (hardware.cpu < config.reqCpu) {
                    setHistory(p => [...p, { text: `ERROR: CPU Lvl ${config.reqCpu} required.`, type: 'error' }]);
                    setMode('IDLE');
                    return;
                }
                const ramBonus = HARDWARE_CATALOG.ram.find(r => r.level === hardware.ram)?.bonus || 0;
                let pool = [...HACK_DICT[scanTarget.difficulty]];
                const steps = [];
                for(let i=0; i < config.steps; i++) {
                    steps.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
                }
                setGame({ steps, index: 0, time: config.time + ramBonus });
                setMode('HACKING');
                return;
            }

            if (cmd === 'clear') setHistory([]);
        }
    };

    return (
        <div className={`h-full bg-black/95 p-6 font-mono text-sm flex flex-col relative overflow-hidden ${shake ? 'animate-shake' : ''}`} onClick={focusInput}>
            <style>{`
                @keyframes progress { from { width: 0%; } to { width: 100%; } }
                .animate-progress { animation: progress 3s linear forwards; }
                @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
                .animate-shake { animation: shake 0.15s ease-in-out; }
            `}</style>
            
            {/* PORT SCANNER OVERLAY */}
            {mode === 'PORT_DECODING' && (
                <PortScanner 
                    difficulty={scanTarget.difficulty}
                    networkLevel={hardware.network}
                    onComplete={() => {
                        setIsPortDecoded(true);
                        setMode('DECISION');
                        setHistory(prev => [...prev, { text: "PORT OVERRIDE SUCCESSFUL. Vulnerability open.", type: 'success' }]);
                        setHistory(prev => [...prev, { text: 'Type "hack" to confirm.', type: 'warn' }]);
                    }}
                    onAbort={() => {
                        setMode('IDLE');
                        setHistory(prev => [...prev, { text: "Manual override aborted.", type: 'sys' }]);
                    }}
                />
            )}

            {mode === 'SCANNING' && (
                <div className="absolute inset-0 z-30 bg-black flex flex-col items-center justify-center space-y-4">
                    <div className="text-indigo-500 font-bold text-xl tracking-tighter uppercase italic">Decrypting Packets...</div>
                    <div className="text-emerald-500/50 text-xs">{scanText}</div>
                    <div className="w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 animate-progress" />
                    </div>
                </div>
            )}

            {mode === 'HACKING' && game && (
                <div className="absolute inset-0 z-20 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center pointer-events-none">
                    <div className="w-full max-w-5xl text-center space-y-8 px-8">
                        <div className="flex justify-between items-end border-b border-white/10 pb-2 text-white">
                            <span className="text-xs uppercase font-bold tracking-widest opacity-60 italic">Node Breach</span>
                            <span className={`text-4xl font-mono font-bold drop-shadow-[0_0_10px_rgba(16,185,129,0.5)] ${game.time < 5 ? 'text-red-500 animate-pulse' : 'text-emerald-400'}`}>
                                {game.time.toFixed(1)}s
                            </span>
                        </div>
                        
                        <div className="py-12 flex justify-center w-full">
                            <div className="relative font-mono font-bold leading-tight tracking-[0.1em] text-left break-all whitespace-pre-wrap max-w-full"
                                style={{ fontSize: game.steps[game.index].length > 60 ? '1rem' : game.steps[game.index].length > 40 ? '1.4rem' : '2.4rem' }}>
                                <div className="text-white/10 select-none">{game.steps[game.index]}</div>
                                <div className="absolute top-0 left-0 text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.8)] border-r-2 border-emerald-500">
                                    {game.steps[game.index].substring(0, input.length)}
                                </div>
                            </div>
                        </div>
                        <div className="text-xs text-white/40 uppercase tracking-[0.4em]">Step {game.index + 1} / {game.steps.length}</div>
                    </div>
                </div>
            )}

            <div className="flex-1 overflow-auto space-y-1 pb-4 scrollbar-thin scrollbar-thumb-slate-800">
                {history.map((h, i) => (
                    <div key={i} className={`${h.type==='error'?'text-red-500':h.type==='success'?'text-emerald-400':h.type==='warn'?'text-yellow-400 font-bold':h.type==='user'?'text-slate-100':'text-slate-400'}`}>
                        {h.type === 'user' && <span className="text-indigo-500 mr-2 font-bold">root@os:~$</span>}{h.text}
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>

            {(mode === 'IDLE' || mode === 'DECISION' || mode === 'CONFIRM_RESET') && (
                 <div className="flex items-center pt-2 border-t border-slate-800/50">
                    <span className="text-indigo-500 mr-2 font-bold">root@os:~$</span>
                    <span className="text-slate-100">{input}</span>
                    <span className="w-2 h-4 bg-indigo-500 ml-1 animate-pulse"/>
                </div>
            )}
            <input ref={inputRef} type="text" value={input} onChange={handleInput} onKeyDown={handleKeyDown} className="opacity-0 absolute inset-0 -z-10" autoFocus />
        </div>
    );
};

export default Terminal;