// src/components/ui/WindowFrame.jsx
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const WindowFrame = ({ id, title, icon: Icon, children, isActive, onFocus, onClose, initialX = 100, initialY = 100, width="w-[900px]", height="h-[600px]" }) => {
    const [pos, setPos] = useState({ x: initialX, y: initialY });
    const [dragging, setDragging] = useState(false);
    const [rel, setRel] = useState({ x: 0, y: 0 });

    const handleMouseDown = (e) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        onFocus(id);
        setDragging(true);
        setRel({ x: e.clientX - pos.x, y: e.clientY - pos.y });
    };

    useEffect(() => {
        const handleMouseMove = (e) => { if (dragging) setPos({ x: e.clientX - rel.x, y: e.clientY - rel.y }); };
        const handleMouseUp = () => setDragging(false);

        if (dragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [dragging, rel]);

    return (
        <div 
            className={`absolute flex flex-col rounded-2xl overflow-hidden transition-transform duration-75 border
                ${isActive ? 'z-50 shadow-[0_20px_60px_rgba(0,0,0,0.6)] border-white/20 scale-[1.00]' : 'z-0 opacity-80 border-white/5 scale-[0.98] grayscale-[0.3]'} 
                bg-[#0a0f1c]/90 backdrop-blur-xl ${width} ${height}`}
            style={{ left: pos.x, top: pos.y }} 
            onMouseDown={() => onFocus(id)}
        >
            <div className={`flex items-center justify-between px-4 py-3 select-none cursor-move border-b border-white/5 ${isActive ? 'bg-white/5' : 'bg-transparent'}`} onMouseDown={handleMouseDown}>
                <div className="flex items-center gap-3 pointer-events-none">
                    <Icon size={16} className={isActive ? 'text-indigo-400' : 'text-slate-500'} />
                    <span className={`font-sans text-sm font-bold tracking-wide ${isActive ? 'text-white' : 'text-slate-500'}`}>{title}</span>
                </div>
                <button onClick={(e) => {e.stopPropagation(); onClose(id)}} className="p-1 hover:bg-red-500/20 text-slate-600 hover:text-red-400 rounded-full transition-colors"><X size={16} /></button>
            </div>
            <div className="flex-1 overflow-hidden relative flex flex-col">{children}</div>
        </div>
    );
};

export default WindowFrame;