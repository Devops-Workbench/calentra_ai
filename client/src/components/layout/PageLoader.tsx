import { motion } from 'framer-motion';

export function PageLoader() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center font-display"
        >
            <div className="relative w-64 h-1 bg-white/10 overflow-hidden mb-4">
                <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="absolute inset-0 bg-white shadow-[0_0_10px_white]"
                />
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-white animate-pulse">
                INITIALIZING PROTOCOLS...
            </div>

            {/* HUD Elements */}
            <div className="absolute top-10 left-10 p-2 border-l border-t border-white/20 w-20 h-20" />
            <div className="absolute bottom-10 right-10 p-2 border-r border-b border-white/20 w-20 h-20" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.8)_100%)] pointer-events-none" />
            <div className="scan-line opacity-20" />
        </motion.div>
    );
}
