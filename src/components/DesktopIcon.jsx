import { motion } from 'framer-motion';

const DesktopIcon = ({ label, iconUrl, onClick, allowDrag = true }) => (
    <motion.div 
        drag={allowDrag}
        dragMomentum={false}
        dragElastic={0.1}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick} 
        className="group flex flex-col items-center gap-1.5 w-20 cursor-pointer p-1.5 transition-all duration-200 hover:bg-white/30 active:bg-white/50 rounded-lg border-2 border-transparent hover:border-white/40 backdrop-blur-sm"
    >
        <motion.div 
            className="w-14 h-14 bg-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#ffffb3] group-hover:to-[#ffff99] transition-all duration-200 relative pointer-events-none rounded-sm"
            whileHover={{ rotate: [0, -5, 5, 0], transition: { duration: 0.3 } }}
        >
            <img src={iconUrl} className="w-9 h-9 pixelated drop-shadow-sm" alt={label} />
        </motion.div>
        <span className="text-black text-[11px] text-center font-semibold bg-white/95 border border-black px-1.5 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-['Space_Grotesk'] leading-tight line-clamp-2 min-w-[65px] rounded-sm">
            {label}
        </span>
    </motion.div>
);

export default DesktopIcon;
