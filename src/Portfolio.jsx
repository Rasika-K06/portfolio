import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard as KeyboardIcon, Heart, Zap, Ghost } from 'lucide-react';

import { useSound } from './hooks/useSound';
import SplineBootSequence from './components/SplineBootSequence';
import BigBang from './components/BigBang';
import RetroWindow from './components/RetroWindow';
import DesktopIcon from './components/DesktopIcon';

import SkillsTerminal from './components/apps/SkillsTerminal';
import LogAnalyzerGUI from './components/apps/LogAnalyzerGUI';
import AutoMLStudio from './components/apps/AutoMLStudio';
import ResumeViewer from './components/apps/ResumeViewer';
import CertificationsGUI from './components/apps/CertificationsGUI';
import PublicationsGUI from './components/apps/PublicationsGUI';
import AchievementsGUI from './components/apps/AchievementsGUI';
import DevDocsRAGGUI from './components/apps/DevDocsRAGGUI';

export default function Portfolio() {
    const { playClick, playBoot, stopAudio } = useSound();
    const [stage, setStage] = useState('desk');
    const [inputBuffer, setInputBuffer] = useState("");
    const [flash, setFlash] = useState(false);
    const [isScreensaver, setIsScreensaver] = useState(false);
    const idleTimer = useRef(null);

    const [windows, setWindows] = useState({
        about: true,
        skills: false,
        automl: false,
        logs: false,
        cert: false,
        pub: false,
        award: false,
        resume: false,
        contact: false,
        devdocs: false
    });
    const [activeZ, setActiveZ] = useState({
        about: 20, skills: 21, automl: 22,
        logs: 23, cert: 24, pub: 25, award: 26,
        resume: 27, contact: 28, devdocs: 29
    });
    const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    const [startOpen, setStartOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Mobile Detection
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Clock
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })), 1000);
        return () => clearInterval(timer);
    }, []);

    // Idle Timer / Screensaver
    useEffect(() => {
        const resetIdle = () => {
            setIsScreensaver(false);
            clearTimeout(idleTimer.current);
            idleTimer.current = setTimeout(() => setIsScreensaver(true), 15000); // 15s idle
        };
        window.addEventListener('mousemove', resetIdle);
        window.addEventListener('keydown', resetIdle);
        window.addEventListener('click', resetIdle);
        return () => {
            window.removeEventListener('mousemove', resetIdle);
            window.removeEventListener('keydown', resetIdle);
            window.removeEventListener('click', resetIdle);
        }
    }, []);

    // Window Logic
    const toggleWindow = (key) => {
        playClick();
        setWindows(prev => ({ ...prev, [key]: true }));
        const maxZ = Math.max(...Object.values(activeZ));
        setActiveZ(prev => ({ ...prev, [key]: maxZ + 1 }));
    };

    const closeWindow = (key) => {
        playClick();
        setWindows(prev => ({ ...prev, [key]: false }));
    };

    // Boot Sequence Logic - "ON" Trigger
    useEffect(() => {
        if (stage !== 'desk') return;

        if (isMobile) {
            const timer = setTimeout(() => {
                playBoot();
                setStage('bigbang');
            }, 1000);
            return () => clearTimeout(timer);
        }

        const handleKeyDown = (e) => {
            // Ignore meta keys
            if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
            if (e.key.length === 1) {
                playClick();
                setInputBuffer(prev => (prev + e.key).slice(-5));
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [stage, isMobile, playBoot]);

    // Check for "ON" sequence
    useEffect(() => {
        if (stage === 'desk' && inputBuffer.toLowerCase().endsWith("on")) {
            // Trigger boot transition
            playBoot();
            setStage('bigbang');
        }
    }, [inputBuffer, stage, playBoot]);

    return (
        <div className="relative w-full h-screen bg-black text-black font-sans overflow-hidden select-none">

            {/* 3D CANVAS */}
            {stage !== 'portfolio' && (
                <div className="absolute inset-0 z-0">
                    {stage === 'desk' && (
                        <SplineBootSequence />
                    )}

                    {stage === 'bigbang' && (
                        <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 1.5, 5], fov: 45 }}>
                            <Suspense fallback={null}>
                                <color attach="background" args={['#000']} />
                                <BigBang onComplete={() => { setFlash(true); setTimeout(() => { stopAudio(); setStage('portfolio'); setFlash(false); }, 500); }} />
                            </Suspense>
                        </Canvas>
                    )}
                </div>
            )}

            {/* FLASH TRANSITION */}
            <AnimatePresence>{flash && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-white z-[9999]" />}</AnimatePresence>

            {/* DESK OVERLAY */}
            <AnimatePresence>
                {stage === 'desk' && !isMobile && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute bottom-10 left-0 w-full text-center pointer-events-none z-10">
                        <div className="flex flex-col items-center gap-3">
                            <KeyboardIcon className="animate-pulse text-[#00ff41]" size={32} />
                            <p className="font-mono text-sm text-[#00ff41] bg-black/50 px-4 py-1">TYPE "ON" TO START</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* VAPORWAVE DESKTOP */}
            {stage === 'portfolio' && (
                <div
                    className="absolute inset-0 vaporwave-bg cursor-default font-sans text-black"
                    onClick={() => setStartOpen(false)}
                    style={{
                        backgroundImage: 'url(/cat.png)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                    }}
                >

                    {/* Floating Decorative Elements - Enhanced */}
                    <motion.div
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute top-10 right-10 opacity-40 pointer-events-none"
                    >
                        <Ghost size={80} className="text-white drop-shadow-[6px_6px_0px_rgba(0,0,0,0.3)]" />
                    </motion.div>

                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 10, -10, 0]
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute bottom-32 left-20 opacity-25 pointer-events-none"
                    >
                        <Heart size={140} className="text-pink-300 drop-shadow-[6px_6px_0px_rgba(0,0,0,0.2)]" fill="currentColor" />
                    </motion.div>

                    <motion.div
                        animate={{
                            x: [0, 10, 0],
                            y: [0, -10, 0]
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute top-1/3 right-1/4 opacity-30 pointer-events-none"
                    >
                        <Zap size={60} className="text-yellow-300 drop-shadow-[4px_4px_0px_rgba(0,0,0,0.2)]" fill="currentColor" />
                    </motion.div>

                    {/* SCREENSAVER */}
                    <AnimatePresence>
                        {isScreensaver && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[1000] bg-[#ffcce0] flex items-center justify-center overflow-hidden" onClick={() => setIsScreensaver(false)}>
                                <div className="text-white font-['VT323'] text-9xl animate-pulse drop-shadow-[8px_8px_0px_#000]">
                                    SLEEP MODE
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* ICONS - Windows Desktop Style: Single Column on Left */}
                    {/* ICONS - Windows Desktop Style: Single Column on Left */}
                    <div className={`absolute top-4 left-4 z-10 pointer-events-auto ${isMobile ? 'right-4 grid grid-cols-3 gap-4 justify-items-center' : 'bottom-24 flex flex-col gap-1 flex-wrap content-start'}`}>
                        <DesktopIcon label="About Me" iconUrl="https://win98icons.alexmeub.com/icons/png/computer_explorer-5.png" onClick={() => toggleWindow('about')} allowDrag={!isMobile} />
                        <DesktopIcon label="Skills" iconUrl="https://win98icons.alexmeub.com/icons/png/console_prompt-0.png" onClick={() => toggleWindow('skills')} allowDrag={!isMobile} />
                        <DesktopIcon label="AutoML" iconUrl="/icons/automl.png" onClick={() => toggleWindow('automl')} allowDrag={!isMobile} />
                        <DesktopIcon label="Logs" iconUrl="https://win98icons.alexmeub.com/icons/png/search_file-2.png" onClick={() => toggleWindow('logs')} allowDrag={!isMobile} />
                        <DesktopIcon label="Certs" iconUrl="https://win98icons.alexmeub.com/icons/png/certificate-1.png" onClick={() => toggleWindow('cert')} allowDrag={!isMobile} />
                        <DesktopIcon label="Papers" iconUrl="/icons/papers.png" onClick={() => toggleWindow('pub')} allowDrag={!isMobile} />
                        <DesktopIcon label="Awards" iconUrl="/icons/awards.png" onClick={() => toggleWindow('award')} allowDrag={!isMobile} />
                        <DesktopIcon label="Resume" iconUrl="https://win98icons.alexmeub.com/icons/png/notepad_file-0.png" onClick={() => toggleWindow('resume')} allowDrag={!isMobile} />
                        <DesktopIcon label="DevDocs" iconUrl="https://win98icons.alexmeub.com/icons/png/html-3.png" onClick={() => toggleWindow('devdocs')} allowDrag={!isMobile} />
                        <DesktopIcon label="Contact" iconUrl="https://win98icons.alexmeub.com/icons/png/mailbox_world-0.png" onClick={() => toggleWindow('contact')} allowDrag={!isMobile} />
                    </div>

                    {/* WINDOWS */}
                    <RetroWindow title="About_Rasika.exe" iconUrl="https://win98icons.alexmeub.com/icons/png/computer_explorer-5.png" isOpen={windows.about} onClose={() => closeWindow('about')} zIndex={activeZ.about} onFocus={() => toggleWindow('about')} initialPos={isMobile ? { x: 2, y: 5 } : { x: 20, y: 10 }} width={isMobile ? '95vw' : '600px'} allowDrag={!isMobile}>
                        <div className={`p-6 bg-white flex ${isMobile ? 'flex-col' : 'flex-row'} gap-6 h-full`}>
                            <div className="w-40 h-40 bg-[#e0ccff] border-2 border-black shadow-[4px_4px_0px_0px_#000] flex items-center justify-center shrink-0 mx-auto">
                                <img src="https://win98icons.alexmeub.com/icons/png/computer_explorer-5.png" className="w-20 h-20 pixelated" alt="user" />
                            </div>
                            <div className="overflow-y-auto pr-2">
                                <h1 className="text-3xl font-bold font-['Space_Grotesk'] mb-1 bg-[#ffffb3] inline-block px-2 border border-black shadow-[2px_2px_0px_0px_#000]">Rasika Kharche</h1>
                                <p className="text-sm font-bold text-gray-600 mb-4 mt-2 font-mono">Data Scientist / AI Engineer</p>
                                <p className="text-base leading-relaxed font-['Space_Grotesk']">
                                    Published researcher and final-year CSE student specializing in scalable Data & AI pipelines, production-grade ETL systems, GenAI-based data quality automation, and resilient MLOps orchestration. Skilled in architecting fault-tolerant pipelines using Docker, Celery, Redis, FastAPI, and microservices.
                                </p>
                                <div className="mt-4 flex gap-2">
                                    <span className="px-2 py-1 bg-pink-200 border border-black text-xs font-bold rounded-full">Python</span>
                                    <span className="px-2 py-1 bg-blue-200 border border-black text-xs font-bold rounded-full">Docker</span>
                                    <span className="px-2 py-1 bg-green-200 border border-black text-xs font-bold rounded-full">AWS</span>
                                </div>
                            </div>
                        </div>
                    </RetroWindow>

                    <RetroWindow title="C:\System\Skills.exe" iconUrl="https://win98icons.alexmeub.com/icons/png/console_prompt-0.png" isOpen={windows.skills} onClose={() => closeWindow('skills')} zIndex={activeZ.skills} onFocus={() => toggleWindow('skills')} width={isMobile ? '95vw' : '650px'} initialPos={isMobile ? { x: 2, y: 5 } : { x: 20, y: 10 }} allowDrag={!isMobile}>
                        <SkillsTerminal />
                    </RetroWindow>

                    <RetroWindow title="AutoML Studio v1.0" iconUrl="/icons/automl.png" isOpen={windows.automl} onClose={() => closeWindow('automl')} zIndex={activeZ.automl} onFocus={() => toggleWindow('automl')} width={isMobile ? '95vw' : '750px'} initialPos={isMobile ? { x: 2, y: 5 } : { x: 20, y: 10 }} allowDrag={!isMobile}>
                        <AutoMLStudio />
                    </RetroWindow>

                    <RetroWindow title="AI Log Anomaly Detector" iconUrl="https://win98icons.alexmeub.com/icons/png/search_file-2.png" isOpen={windows.logs} onClose={() => closeWindow('logs')} zIndex={activeZ.logs} onFocus={() => toggleWindow('logs')} width={isMobile ? '95vw' : '600px'} initialPos={isMobile ? { x: 2, y: 5 } : { x: 20, y: 10 }} allowDrag={!isMobile}>
                        <LogAnalyzerGUI />
                    </RetroWindow>

                    <RetroWindow title="Certifications" iconUrl="https://win98icons.alexmeub.com/icons/png/certificate-1.png" isOpen={windows.cert} onClose={() => closeWindow('cert')} zIndex={activeZ.cert} onFocus={() => toggleWindow('cert')} width={isMobile ? '95vw' : '500px'} initialPos={isMobile ? { x: 2, y: 5 } : { x: 20, y: 10 }} allowDrag={!isMobile}>
                        <CertificationsGUI />
                    </RetroWindow>

                    <RetroWindow title="Publications.exe" iconUrl="/icons/papers.png" isOpen={windows.pub} onClose={() => closeWindow('pub')} zIndex={activeZ.pub} onFocus={() => toggleWindow('pub')} width={isMobile ? '95vw' : '600px'} initialPos={isMobile ? { x: 2, y: 5 } : { x: 20, y: 10 }} allowDrag={!isMobile}>
                        <PublicationsGUI />
                    </RetroWindow>

                    <RetroWindow title="Achievements.dll" iconUrl="/icons/awards.png" isOpen={windows.award} onClose={() => closeWindow('award')} zIndex={activeZ.award} onFocus={() => toggleWindow('award')} width={isMobile ? '95vw' : '500px'} initialPos={isMobile ? { x: 2, y: 5 } : { x: 20, y: 10 }} allowDrag={!isMobile}>
                        <AchievementsGUI />
                    </RetroWindow>

                    <RetroWindow title="Resume.doc - WordPad" iconUrl="https://win98icons.alexmeub.com/icons/png/notepad_file-0.png" isOpen={windows.resume} onClose={() => closeWindow('resume')} zIndex={activeZ.resume} onFocus={() => toggleWindow('resume')} width={isMobile ? '95vw' : '800px'} initialPos={isMobile ? { x: 2, y: 5 } : { x: 20, y: 10 }} allowDrag={!isMobile}>
                        <ResumeViewer />
                    </RetroWindow>

                    <RetroWindow title="DevDocs RAG - Documentation Search" iconUrl="https://win98icons.alexmeub.com/icons/png/html-3.png" isOpen={windows.devdocs} onClose={() => closeWindow('devdocs')} zIndex={activeZ.devdocs} onFocus={() => toggleWindow('devdocs')} width={isMobile ? '95vw' : '750px'} initialPos={isMobile ? { x: 2, y: 5 } : { x: 15, y: 8 }} allowDrag={!isMobile}>
                        <DevDocsRAGGUI />
                    </RetroWindow>

                    <RetroWindow title="Outlook Express" iconUrl="https://win98icons.alexmeub.com/icons/png/mailbox_world-0.png" isOpen={windows.contact} onClose={() => closeWindow('contact')} zIndex={activeZ.contact} onFocus={() => toggleWindow('contact')} initialPos={isMobile ? { x: 2, y: 5 } : { x: 30, y: 30 }} width={isMobile ? '95vw' : '600px'} allowDrag={!isMobile}>
                        <div className="flex flex-col gap-2 p-4 bg-white h-full font-mono">
                            <div className="flex gap-2 text-sm items-center border-b border-black pb-2"><span className="w-12 font-bold">To:</span><input className="flex-1 px-2 py-1 bg-gray-100 border border-black" value="rasika.kharche6@gmail.com" readOnly /></div>
                            <div className="flex gap-2 text-sm items-center border-b border-black pb-2"><span className="w-12 font-bold">Subj:</span><input className="flex-1 px-2 py-1 bg-white border border-black focus:bg-yellow-50" /></div>
                            <textarea className="flex-1 p-2 text-sm border border-black focus:bg-yellow-50 resize-none" placeholder="Message..."></textarea>
                            <button className="self-end px-6 py-2 bg-[#99ccff] border-2 border-black shadow-[2px_2px_0px_0px_#000] font-bold text-sm hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#000] active:translate-y-[2px] active:shadow-none transition-all">SEND MESSAGE</button>
                        </div>
                    </RetroWindow>

                    {/* TASKBAR - Enhanced */}
                    <motion.div
                        initial={{ y: 100 }}
                        animate={{ y: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                        className="fixed bottom-4 left-4 right-4 h-14 bg-gradient-to-r from-white via-[#fff5ff] to-white border-3 border-black shadow-[6px_6px_0px_0px_#000] flex items-center px-3 z-[9999] rounded-2xl backdrop-blur-md"
                    >
                        <motion.button
                            onClick={(e) => { e.stopPropagation(); setStartOpen(!startOpen); }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`h-10 px-5 rounded-xl flex items-center gap-2.5 font-bold border-2 border-black transition-all shadow-[3px_3px_0px_0px_#000] ${startOpen ? 'bg-gradient-to-br from-pink-400 to-purple-400 text-white translate-y-[2px] shadow-[1px_1px_0px_0px_#000]' : 'bg-gradient-to-br from-[#ff99cc] to-[#ffb3d9] hover:from-[#ffb3d9] hover:to-[#ffc9e6] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#000]'}`}
                        >
                            <Heart size={18} fill="white" className="drop-shadow-sm" />
                            <span className="font-['Space_Grotesk'] font-bold tracking-wide">START</span>
                        </motion.button>

                        <div className="flex-1 ml-4 flex gap-2 overflow-x-auto items-center scrollbar-hide">
                            {Object.entries(windows).map(([k, v]) => v && (
                                <motion.div
                                    key={k}
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="h-9 bg-gradient-to-br from-[#ccffff] to-[#e6ffff] border-2 border-black flex items-center px-3 text-xs font-bold capitalize cursor-pointer gap-2 shadow-[2px_2px_0px_0px_#000] hover:shadow-[3px_3px_0px_0px_#000] active:translate-y-[2px] active:shadow-none rounded-lg transition-all"
                                    onClick={() => toggleWindow(k)}
                                >
                                    <img src={
                                        k === 'automl' ? '/icons/automl.png' :
                                            k === 'pub' ? '/icons/papers.png' :
                                                k === 'award' ? '/icons/awards.png' :
                                                    "https://win98icons.alexmeub.com/icons/png/computer_explorer-5.png"
                                    } className="w-4 h-4 pixelated" alt="icon" />
                                    <span className="font-['Space_Grotesk']">{k}</span>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className={`h-9 px-4 bg-gradient-to-br from-[#ffffb3] to-[#ffff99] border-2 border-black rounded-xl items-center text-xs gap-2 font-bold shadow-[2px_2px_0px_0px_#000] ml-2 ${isMobile ? 'hidden' : 'flex'}`}
                        >
                            <Zap size={16} className="text-black" fill="currentColor" />
                            <span className="font-['VT323'] text-base">{time}</span>
                        </motion.div>
                    </motion.div>

                    {/* START MENU - Enhanced */}
                    {startOpen && (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="fixed bottom-20 left-6 w-72 bg-white border-3 border-black shadow-[8px_8px_0px_0px_#000] flex flex-col z-[10000] rounded-2xl overflow-hidden backdrop-blur-md max-h-[70vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="bg-gradient-to-br from-[#ff99cc] via-[#cc99ff] to-[#99ccff] p-4 border-b-3 border-black relative overflow-hidden">
                                {/* Animated background pattern */}
                                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.8)_1px,transparent_1px)] bg-[length:15px_15px]"></div>
                                <div className="font-['VT323'] text-3xl font-bold flex items-center gap-3 relative z-10">
                                    <motion.img
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.5 }}
                                        src="https://win98icons.alexmeub.com/icons/png/computer_explorer-5.png"
                                        className="w-10 h-10 bg-white border-2 border-black p-1.5 rounded-full shadow-[2px_2px_0px_0px_#000]"
                                    />
                                    <span className="drop-shadow-sm">RASIKA OS</span>
                                </div>
                            </div>
                            <div className="p-2 flex flex-col gap-1 bg-gradient-to-b from-white to-gray-50 overflow-y-auto">
                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ffffb3" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => { toggleWindow('about'); setStartOpen(false); }}
                                >
                                    <img src="https://win98icons.alexmeub.com/icons/png/directory_program_group_small-0.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">About Me</span>
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ffffb3" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => { toggleWindow('skills'); setStartOpen(false); }}
                                >
                                    <img src="https://win98icons.alexmeub.com/icons/png/console_prompt-0.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">Skills</span>
                                </motion.div>



                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ffffb3" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => { toggleWindow('automl'); setStartOpen(false); }}
                                >
                                    <img src="/icons/automl.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">AutoML Studio</span>
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ffffb3" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => { toggleWindow('logs'); setStartOpen(false); }}
                                >
                                    <img src="https://win98icons.alexmeub.com/icons/png/search_file-2.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">Log Analyzer</span>
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ffffb3" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => { toggleWindow('cert'); setStartOpen(false); }}
                                >
                                    <img src="https://win98icons.alexmeub.com/icons/png/certificate-1.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">Certifications</span>
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ffffb3" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => { toggleWindow('pub'); setStartOpen(false); }}
                                >
                                    <img src="/icons/papers.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">Publications</span>
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ffffb3" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => { toggleWindow('award'); setStartOpen(false); }}
                                >
                                    <img src="/icons/awards.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">Achievements</span>
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ffffb3" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => { toggleWindow('resume'); setStartOpen(false); }}
                                >
                                    <img src="https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-0.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">Resume</span>
                                </motion.div>
                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ffffb3" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => { toggleWindow('devdocs'); setStartOpen(false); }}
                                >
                                    <img src="https://win98icons.alexmeub.com/icons/png/html-3.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">DevDocs RAG</span>
                                </motion.div>
                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ffffb3" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => { toggleWindow('contact'); setStartOpen(false); }}
                                >
                                    <img src="https://win98icons.alexmeub.com/icons/png/mailbox_world-0.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">Contact</span>
                                </motion.div>
                                <div className="h-[2px] bg-black my-1 mx-2 opacity-20"></div>
                                <motion.div
                                    whileHover={{ x: 5, backgroundColor: "#ff6b6b", color: "#ffffff" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-3 border-2 border-transparent hover:border-black flex gap-3 text-sm items-center cursor-pointer font-bold transition-all rounded-lg"
                                    onClick={() => window.location.reload()}
                                >
                                    <img src="https://win98icons.alexmeub.com/icons/png/shut_down_normal-0.png" className="w-6 h-6 pixelated" />
                                    <span className="font-['Space_Grotesk']">Shut Down</span>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </div>
            )}
        </div>
    );
}
