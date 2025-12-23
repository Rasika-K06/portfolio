import React from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Maximize2 } from 'lucide-react';

const popStyle = {
    border: '3px solid #000',
    boxShadow: '8px 8px 0px 0px #000',
    backgroundColor: '#fff',
};

const RetroWindow = ({ title, iconUrl, children, isOpen, onClose, zIndex, onFocus, initialPos = {x:20, y:10}, width = '600px', allowDrag = true }) => {
    if (!isOpen) return null;
    return (
        <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute flex flex-col overflow-hidden rounded-xl glass-effect"
            style={{ 
                ...popStyle, 
                top: `${initialPos.y}%`, 
                left: `${initialPos.x}%`, 
                width, 
                maxWidth: '90vw', 
                maxHeight: '80vh',
                zIndex: zIndex, 
            }}
            onClick={onFocus} 
            drag={allowDrag}
            dragMomentum={false}
            dragElastic={0.1}
        >
            {/* Title Bar */}
            <div className="bg-gradient-to-r from-[#ff99cc] via-[#cc99ff] to-[#99ccff] border-b-3 border-black px-3 py-2 flex items-center justify-between cursor-grab active:cursor-grabbing select-none h-12 relative overflow-hidden">
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.8)_1px,transparent_1px)] bg-[length:20px_20px]"></div>
                
                <div className="flex items-center gap-2.5 text-black font-bold text-lg font-['VT323'] tracking-wider uppercase relative z-10">
                    {iconUrl && <img src={iconUrl} className="w-6 h-6 pixelated drop-shadow-md" alt="icon" />} 
                    <span className="drop-shadow-sm">{title}</span>
                </div>
                <div className="flex gap-2 relative z-10">
                    <motion.button 
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-7 h-7 bg-[#ffffb3] border-2 border-black hover:bg-yellow-300 flex items-center justify-center transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[2px] active:shadow-none rounded-sm"
                    >
                        <Minus size={14} strokeWidth={3} />
                    </motion.button>
                    <motion.button 
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-7 h-7 bg-[#b3ffb3] border-2 border-black hover:bg-green-300 flex items-center justify-center transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[2px] active:shadow-none rounded-sm"
                    >
                        <Maximize2 size={14} strokeWidth={3} />
                    </motion.button>
                    <motion.button 
                        onClick={(e) => { e.stopPropagation(); onClose(); }} 
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-7 h-7 bg-[#ff6b6b] border-2 border-black hover:bg-red-500 text-white flex items-center justify-center transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[2px] active:shadow-none rounded-sm"
                    >
                        <X size={16} strokeWidth={3} />
                    </motion.button>
                </div>
            </div>

            {/* Menu Bar */}
            <div className="flex gap-5 px-4 py-1.5 text-xs font-bold border-b-2 border-black bg-gradient-to-r from-[#fff0f5] to-[#f0f5ff] select-none font-mono">
                <motion.span whileHover={{ scale: 1.05 }} className="cursor-pointer hover:bg-[#ffccff] px-2 py-1 border border-transparent hover:border-black rounded transition-all">FILE</motion.span>
                <motion.span whileHover={{ scale: 1.05 }} className="cursor-pointer hover:bg-[#ffccff] px-2 py-1 border border-transparent hover:border-black rounded transition-all">EDIT</motion.span>
                <motion.span whileHover={{ scale: 1.05 }} className="cursor-pointer hover:bg-[#ffccff] px-2 py-1 border border-transparent hover:border-black rounded transition-all">VIEW</motion.span>
                <motion.span whileHover={{ scale: 1.05 }} className="cursor-pointer hover:bg-[#ffccff] px-2 py-1 border border-transparent hover:border-black rounded transition-all">HELP</motion.span>
            </div>

            {/* Content */}
            <div className="flex-1 bg-white p-0 overflow-auto flex flex-col relative">
                {/* Subtle pattern background */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
                <div className="relative z-10 h-full">
                    {children}
                </div>
            </div>
        </motion.div>
    );
};

export default RetroWindow;
