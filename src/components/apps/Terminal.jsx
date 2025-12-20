// src/components/apps/Terminal.jsx
import React, { useState, useEffect, useRef } from 'react';
import { DIFFICULTY_CONFIG, HACK_DICT, HARDWARE_CATALOG } from '../../data/gameConfig';

const Terminal = ({ scanTarget, hardware, onHackResult }) => {
    const [history, setHistory] = useState([{ text: 'CyberOS Shell v6.0 ready...', type: 'sys' }]);
    const [input, setInput] = useState('');
    const [mode, setMode] = useState('IDLE');
    const [game, setGame] = useState(null);
    const [shake, setShake] = useState(false);
    
    const inputRef = useRef(null);
    const bottomRef = useRef(null);
    const timerRef = useRef(null);

    const focusInput = () => inputRef.current?.focus();
    useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [history, input]);
    useEffect(() => focusInput(), [history, mode]);

    // Initial Scan logic
    useEffect(() => {
        if (scanTarget && mode === 'IDLE') {
            setMode('SCANNING');
            setHistory(prev => [...prev, { text: `Connecting to ${scanTarget.ip}...`, type: 'sys' }]);
            const netLvl = hardware.network || 1;
            const scanTime = HARDWARE_CATALOG.network.find(n => n.level === netLvl)?.speed || 4000;

            setTimeout(() => {
                const config = DIFFICULTY_CONFIG[scanTarget.difficulty];
                setHistory(prev => [
                    ...prev, 
                    { text: 'CONNECTION ESTABLISHED.', type: 'success' },
                    { text: `TARGET: ${scanTarget.name} ${scanTarget.isBoss ? '[BOSS]' : ''}`, type: scanTarget.isBoss ? 'warn' : 'info' },
                    { text: `SECURITY CLASS: ${scanTarget.difficulty.toUpperCase()}`, type: 'info' },
                    { text: `BOUNTY: $${scanTarget.budget.toLocaleString()}`, type: 'info' },
                    { text: `CPU REQ: Lvl ${config.reqCpu} / Your CPU: Lvl ${hardware.cpu}`, type: config.reqCpu > hardware.cpu ? 'error' : 'info' },
                    { text: '--------------------------------', type: 'sys' },
                    { text: 'Authorize attack? (type "hack" or "deny")', type: 'warn' }
                ]);
                setMode('DECISION');
                focusInput();
            }, scanTime);
        }
    }, [scanTarget]);

    // Game Timer
    useEffect(() => {
        if (mode === 'HACKING' && game) {
            timerRef.current = setInterval(() => {
                setGame(prev => {
                    if (prev.time <= 0) {
                        clearInterval(timerRef.current);
                        endGame(false);
                        return prev;
                    }
                    const cpuHeat = HARDWARE_CATALOG.cpu.find(c => c.level === hardware.cpu)?.heat || 1;
                    const coolCap = HARDWARE_CATALOG.cooling.find(c => c.level === hardware.cooling)?.cap || 1;
                    const drain = cpuHeat > coolCap ? 0.2 : 0.1;
                    return { ...prev, time: prev.time - drain };
                });
            }, 100);
        }
        return () => clearInterval(timerRef.current);
    }, [mode, game]);

    const endGame = (success) => {
        setMode('IDLE');
        setGame(null);
        if (success) {
            setHistory(prev => [...prev, { text: 'ROOT ACCESS GRANTED. DOWNLOADING ASSETS...', type: 'success' }]);
            onHackResult(true);
        } else {
            setHistory(prev => [...prev, { text: 'INTRUSION DETECTED. DISCONNECTING.', type: 'error' }]);
            onHackResult(false);
        }
    };

    const handleInput = (e) => {
        const val = e.target.value;
        if (mode === 'HACKING') {
            const currentStep = game.steps[game.index];
            if (val.length < input.length) { setInput(val); return; } // Allow delete
            
            const lastChar = val.slice(-1);
            const expectedChar = currentStep[val.length - 1];

            if (lastChar !== expectedChar) {
                setShake(true);
                setTimeout(() => setShake(false), 300);
                return; 
            }
            setInput(val);
            if (val === currentStep) {
                setInput('');
                if (game.index + 1 >= game.steps.length) endGame(true);
                else setGame(prev => ({ ...prev, index: prev.index + 1 }));
            }
            return;
        }
        setInput(val);
    };

    const handleKeyDown = (e) => {
        if (mode === 'HACKING') return;
        if (e.key === 'Enter') {
            const cmd = input.trim().toLowerCase();
            setHistory(prev => [...prev, { text: input, type: 'user' }]);
            setInput('');

            if (mode === 'DECISION') {
                if (cmd === 'hack') {
                    const config = DIFFICULTY_CONFIG[scanTarget.difficulty];
                    if (hardware.cpu < config.reqCpu) {
                        setHistory(prev => [...prev, { text: 'ABORTING: Hardware Upgrade Required.', type: 'error' }]);
                        setMode('IDLE');
                        onHackResult(false);
                        return;
                    }
                    const ramBonus = HARDWARE_CATALOG.ram.find(r => r.level === hardware.ram)?.bonus || 0;
                    const steps = [];
                    const dict = HACK_DICT[scanTarget.difficulty];
                    for(let i=0; i<config.steps; i++) steps.push(dict[Math.floor(Math.random() * dict.length)]);
                    
                    setGame({ steps, index: 0, time: config.time + ramBonus, maxTime: config.time + ramBonus });
                    setMode('HACKING');
                    setHistory(prev => [...prev, { text: 'BYPASSING FIREWALL...', type: 'sys' }]);
                } else {
                    setHistory(prev => [...prev, { text: 'Operation cancelled.', type: 'sys' }]);
                    setMode('IDLE');
                    onHackResult(false);
                }
                return;
            }
            if (cmd === 'clear') setHistory([]);
            else if (cmd === 'help') setHistory(prev => [...prev, { text: 'Commands: clear, help.', type: 'sys' }]);
            else setHistory(prev => [...prev, { text: `Err: ${cmd}`, type: 'error' }]);
        }
    };

    return (
        <div className={`h-full bg-black/95 p-6 font-mono text-sm flex flex-col relative cursor-text ${shake ? 'animate-shake' : ''}`} onClick={focusInput}>
            
            {mode === 'HACKING' && game && (
                <div className="absolute inset-0 z-20 bg-black/90 flex flex-col items-center justify-center pointer-events-none">
                    <div className="w-full max-w-2xl text-center space-y-6">
                        <div className="flex justify-between items-end border-b border-slate-700 pb-2">
                            <span className="text-slate-500 text-xs tracking-widest uppercase">Decryption</span>
                            <span className={`text-3xl font-bold ${game.time < 5 ? 'text-red-500 animate-pulse' : 'text-emerald-400'}`}>{game.time.toFixed(1)}s</span>
                        </div>
                        <div className="relative py-12">
                            <div className="absolute inset-0 flex items-center justify-center text-4xl text-slate-800 font-bold select-none blur-[2px]">{game.steps[game.index]}</div>
                            <div className="relative text-4xl font-bold tracking-widest">
                                {game.steps[game.index].split('').map((char, i) => {
                                    const isTyped = i < input.length;
                                    return <span key={i} className={isTyped ? "text-emerald-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.8)]" : "text-transparent"}>{char}</span>
                                })}
                            </div>
                        </div>
                        <div className="text-xs text-slate-600">Sequence {game.index + 1} / {game.steps.length}</div>
                    </div>
                </div>
            )}

            {mode === 'SCANNING' && (
                 <div className="absolute top-0 left-0 w-full h-1 bg-slate-800">
                     <div className="h-full bg-indigo-500 animate-progress"></div>
                 </div>
            )}

            <div className="flex-1 overflow-auto space-y-1 custom-scrollbar pb-4">
                {history.map((h, i) => (
                    <div key={i} className={`${h.type==='error'?'text-red-500':h.type==='success'?'text-emerald-400':h.type==='warn'?'text-yellow-400 font-bold':h.type==='info'?'text-blue-300':h.type==='user'?'text-slate-100':'text-slate-400'}`}>
                        {h.type === 'user' && <span className="text-indigo-500 mr-2">root@os:~$</span>}{h.text}
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>

            {mode !== 'HACKING' && mode !== 'SCANNING' && (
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