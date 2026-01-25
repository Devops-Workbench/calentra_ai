import { Search, Bell, ShieldAlert, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function Topbar() {
    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'critical', title: 'Critical Breach Detected', time: '2m ago', desc: 'Anomalous packet flow in subnet A' },
        { id: 2, type: 'success', title: 'System Audit Complete', time: '15m ago', desc: 'AEGIS verified incident #X9210' },
        { id: 3, type: 'info', title: 'New Access Request', time: '1h ago', desc: 'Operator "Chen" requesting Level 4' }
    ]);

    const removeNotification = (id: number) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    return (
        <div className="h-20 border-b border-white/10 bg-black/80 backdrop-blur-3xl flex items-center justify-between px-10 sticky top-0 z-40 hud-panel">
            <div className="scan-line" />
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            {/* Tactical Search HUD */}
            <div className="relative w-[450px] group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-text-steel group-focus-within:text-white transition-all transform group-focus-within:rotate-90" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-12 pr-4 py-3 border border-white/5 rounded-none bg-white/[0.02] text-text-primary font-mono text-[10px] tracking-tight placeholder-text-steel focus:outline-none focus:bg-white/[0.05] focus:border-white/30 transition-all uppercase"
                    placeholder="INITIATE GLOBAL SYSTEM SEARCH..."
                />
            </div>

            {/* Central System Heartbeat */}
            <div className="hidden lg:flex items-center space-x-8">
                <div className="flex flex-col items-center">
                    <div className="flex items-end space-x-1 h-4 mb-1">
                        {[40, 70, 45, 90, 60, 30].map((h, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.5 + (i * 0.1) }}
                                className="w-1 bg-white/20"
                            />
                        ))}
                    </div>
                    <span className="text-[8px] font-display font-black tracking-[0.3em] text-text-steel uppercase">Core Synchronized</span>
                </div>
            </div>

            {/* Operational Actions */}
            <div className="flex items-center space-x-8 relative">
                {/* HUD Clock */}
                <div className="flex flex-col items-end mr-4">
                    <span className="text-[12px] font-display font-black text-white tracking-widest">
                        {new Date().toLocaleTimeString([], { hour12: false })}
                    </span>
                    <span className="text-[7px] font-black text-text-steel tracking-[0.4em] uppercase">System Pulse</span>
                </div>

                {/* Notifications HUD */}
                <div className="relative">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className={cn(
                            "relative p-2.5 transition-all transform hover:scale-110 active:scale-95 border border-transparent hover:border-white/5",
                            showNotifications ? "text-white bg-white/5" : "text-text-steel hover:text-white"
                        )}
                    >
                        <Bell className="w-5 h-5" />
                        {notifications.length > 0 && (
                            <motion.span
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                                className="absolute top-2 right-2 w-2 h-2 bg-white shadow-[0_0_8px_white]"
                            />
                        )}
                    </button>

                    <AnimatePresence>
                        {showNotifications && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute right-0 mt-4 w-96 hud-panel bg-sidebar/95 backdrop-blur-2xl border border-white/10 z-50 overflow-hidden"
                            >
                                <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
                                    <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em] flex items-center">
                                        <Zap className="w-4 h-4 mr-3 opacity-40" />
                                        Operational Intelligence
                                    </h3>
                                    <span className="text-[8px] text-text-steel font-black uppercase tracking-widest">{notifications.length} Pending</span>
                                </div>
                                <div className="max-h-[400px] overflow-y-auto custom-scrollbar divide-y divide-white/5">
                                    {notifications.map((n) => (
                                        <div key={n.id} className="p-5 hover:bg-white/[0.01] transition-colors group relative">
                                            <div className="flex items-start gap-4">
                                                <div className={cn(
                                                    "w-8 h-8 flex items-center justify-center shrink-0",
                                                    n.type === 'critical' ? "bg-white text-black" : "bg-white/5 text-white/40"
                                                )}>
                                                    <ShieldAlert className="w-4 h-4" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex justify-between items-start">
                                                        <h4 className="text-[10px] font-black text-white uppercase tracking-wider">{n.title}</h4>
                                                        <span className="text-[7px] text-text-steel font-bold uppercase">{n.time}</span>
                                                    </div>
                                                    <p className="text-[9px] text-text-steel mt-1 leading-relaxed uppercase tracking-tight">{n.desc}</p>
                                                    <div className="flex gap-4 mt-3">
                                                        <button className="text-[7px] font-black text-white uppercase tracking-widest border-b border-white/20 hover:border-white transition-all">RESOLVE</button>
                                                        <button onClick={() => removeNotification(n.id)} className="text-[7px] font-black text-text-steel uppercase tracking-widest hover:text-white transition-all">DISMISS</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    {notifications.length === 0 && (
                                        <div className="p-10 text-center">
                                            <p className="text-[9px] text-text-steel font-black uppercase tracking-[0.4em]">Zero anomalies detected.</p>
                                        </div>
                                    )}
                                </div>
                                <div className="p-4 bg-white/[0.02] border-t border-white/10 text-center">
                                    <button className="text-[8px] font-black text-text-steel hover:text-white uppercase tracking-widest transition-all">Clear All History</button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Status Badge */}
                <div className="hidden sm:flex items-center space-x-3 bg-white/5 border border-white/10 px-5 py-2.5 hover:bg-white/10 transition-colors cursor-crosshair group relative">
                    <div className="w-2 h-2 rounded-none bg-white animate-pulse shadow-[0_0_10px_white]" />
                    <span className="text-[9px] font-display font-black text-white uppercase tracking-[0.2em]">Encrypted</span>
                </div>
            </div>
        </div>
    );
}
