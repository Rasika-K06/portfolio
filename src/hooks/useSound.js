import { useRef } from 'react';

export const useSound = () => {
    const audioCtx = useRef(null);

    const initAudio = () => {
        if (!audioCtx.current) {
            audioCtx.current = new (window.AudioContext || window.webkitAudioContext)();
        }
    };

    const activeOscillators = useRef([]);

    const stopAudio = () => {
        activeOscillators.current.forEach(osc => {
            try {
                osc.stop();
                osc.disconnect();
            } catch (e) {
                // Ignore errors if already stopped
            }
        });
        activeOscillators.current = [];
    };

    const trackOscillator = (osc) => {
        activeOscillators.current.push(osc);
        osc.onended = () => {
            activeOscillators.current = activeOscillators.current.filter(o => o !== osc);
        };
    };

    const playClick = () => {
        if (!audioCtx.current) initAudio();
        if (audioCtx.current.state === 'suspended') audioCtx.current.resume();
        
        const osc = audioCtx.current.createOscillator();
        const gain = audioCtx.current.createGain();
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(800, audioCtx.current.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.current.currentTime + 0.05);
        
        gain.gain.setValueAtTime(0.1, audioCtx.current.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.current.currentTime + 0.05);
        
        osc.connect(gain);
        gain.connect(audioCtx.current.destination);
        
        trackOscillator(osc);
        osc.start();
        osc.stop(audioCtx.current.currentTime + 0.05);
    };

    const playBoot = () => {
        if (!audioCtx.current) initAudio();
        const osc = audioCtx.current.createOscillator();
        const gain = audioCtx.current.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(110, audioCtx.current.currentTime);
        osc.frequency.linearRampToValueAtTime(880, audioCtx.current.currentTime + 0.5);
        gain.gain.setValueAtTime(0.1, audioCtx.current.currentTime);
        gain.gain.linearRampToValueAtTime(0, audioCtx.current.currentTime + 1.5);
        osc.connect(gain);
        gain.connect(audioCtx.current.destination);
        
        trackOscillator(osc);
        osc.start();
        osc.stop(audioCtx.current.currentTime + 1.5);
    }

    return { playClick, playBoot, stopAudio };
};
