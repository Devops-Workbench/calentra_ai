import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { PlusCircle, Info, CheckCircle2, Clock, ShieldCheck, Activity, ChevronRight, X, Terminal, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export function EmployeeDashboard() {
    const { user } = useAuth();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [myTickets, setMyTickets] = useState<any[]>([]);
    const [selectedTicket, setSelectedTicket] = useState<any>(null);

    useEffect(() => {
        fetch('http://localhost:5000/api/incidents')
            .then(res => res.json())
            .then(data => {
                setMyTickets(data.slice(0, 5));
            });
    }, []);

    return (
        <div className="h-full flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 overflow-hidden relative">
            {/* Personnel HUD Header */}
            <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-l-4 border-white pl-6 shrink-0">
                <div>
                    <h1 className="text-3xl font-display font-black text-white tracking-tighter uppercase italic">
                        Personnel <span className="opacity-20 text-text-steel not-italic">HUB</span>
                    </h1>
                    <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-white shadow-[0_0_8px_white]" />
                            <span className="text-[9px] font-display font-black text-white tracking-[0.2em] uppercase">{user?.name}</span>
                        </div>
                        <div className="h-[1px] w-12 bg-white/10" />
                        <span className="text-[9px] font-display font-black text-text-steel tracking-[0.4em] uppercase">ID: {user?.id?.slice(-8).toUpperCase() || 'EMP-SYNC'}</span>
                    </div>
                </div>
                <Link
                    to="/report/select"
                    className="relative px-8 py-3 bg-white text-black font-display text-[10px] font-black tracking-[0.3em] uppercase group overflow-hidden transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:bg-white/90"
                >
                    <div className="absolute inset-0 bg-black/5 translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                    <div className="relative flex items-center space-x-3">
                        <PlusCircle className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                        <span>Initiate System Audit</span>
                    </div>
                </Link>
            </header>

            {/* Personnel Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0">
                {[
                    { label: 'ACTIVE AUDITS', value: myTickets.length, icon: Clock, status: 'active' },
                    { label: 'RESOLVED OPS', value: '12', icon: CheckCircle2, status: 'nominal' },
                    { label: 'KNOWLEDGE REPOS', value: '1.2k', icon: Info, status: 'nominal' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="hud-panel p-6 border border-white/10 group relative flex items-center space-x-6 hover:border-white/30 transition-all cursor-crosshair"
                    >
                        <div className="border-beam opacity-0 group-hover:opacity-100" />
                        <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden shrink-0">
                            <stat.icon className="w-5 h-5 text-white opacity-40 group-hover:opacity-100 transition-all group-hover:scale-110" />
                            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white opacity-20" />
                        </div>
                        <div>
                            <div className="text-[8px] font-display font-black text-text-steel tracking-[0.2em] uppercase mb-0.5">{stat.label}</div>
                            <div className="text-2xl font-display font-black text-white tracking-tighter">{stat.value}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Tactical Activity Feed */}
            <div className="hud-panel border border-white/10 group relative overflow-hidden flex-1 min-h-0 flex flex-col">
                <div className="scan-line" />
                <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/[0.02] shrink-0">
                    <div className="flex items-center space-x-3">
                        <ShieldCheck className="w-3.5 h-3.5 text-white opacity-40" />
                        <h2 className="text-[9px] font-display font-black text-white uppercase tracking-[0.3em]">Operational Scan</h2>
                    </div>
                    <span className="text-[8px] font-display font-black text-text-steel uppercase tracking-widest italic opacity-40">Click row for fix details</span>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-white/5">
                    {myTickets.length > 0 ? myTickets.map(ticket => (
                        <div
                            key={ticket._id}
                            onClick={() => setSelectedTicket(ticket)}
                            className="p-6 hover:bg-white/[0.04] transition-all flex items-center justify-between group/row relative cursor-pointer"
                        >
                            <div className="absolute left-0 inset-y-0 w-1 bg-white opacity-0 group-hover/row:opacity-100 transition-all shadow-[0_0_10px_white]" />
                            <div className="flex items-center space-x-6">
                                <div className={`w-1 h-5 ${ticket.severity === 'critical' ? 'bg-white shadow-[0_0_12px_white]' : 'bg-white opacity-20'}`} />
                                <div>
                                    <h3 className="text-[10px] font-display font-black text-white uppercase tracking-widest group-hover/row:translate-x-1 transition-all">{ticket.title}</h3>
                                    <div className="flex items-center space-x-3 mt-1.5">
                                        <p className="text-[7px] text-text-steel font-bold uppercase tracking-widest">#{ticket._id.slice(-6).toUpperCase()}</p>
                                        <span className="w-1 h-1 bg-white/10 rounded-full" />
                                        <p className="text-[7px] text-text-steel font-bold uppercase tracking-widest">INGRESS_ACTIVE</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-6">
                                <div className="text-right hidden sm:block">
                                    <div className="text-[6px] text-text-steel uppercase font-display font-black tracking-widest mb-0.5">PULSE</div>
                                    <div className="text-[8px] text-white font-display font-black uppercase tracking-widest animate-pulse">{ticket.status}</div>
                                </div>
                                <ChevronRight className="w-4 h-4 text-white opacity-20 group-hover/row:opacity-100 group-hover/row:translate-x-1 transition-all" />
                            </div>
                        </div>
                    )) : (
                        <div className="h-full flex flex-col items-center justify-center p-12 text-center">
                            <Activity className="w-8 h-8 text-white opacity-5 mx-auto mb-4 animate-pulse" />
                            <p className="text-[9px] text-text-steel font-display font-black uppercase tracking-[0.5em] animate-pulse">Scanning Local Environment...</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Audit Detail Overlay */}
            <AnimatePresence>
                {selectedTicket && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md p-8 flex items-center justify-center"
                    >
                        <motion.div
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            className="hud-panel max-w-2xl w-full bg-sidebar p-10 relative border-white/10"
                        >
                            <button
                                onClick={() => setSelectedTicket(null)}
                                className="absolute top-6 right-6 text-text-steel hover:text-white transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="space-y-8">
                                <div className="flex items-start justify-between border-b border-white/5 pb-6">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-[8px] font-black text-white px-2 py-1 bg-white/10 uppercase tracking-widest">Audit Fix Detail</span>
                                            <span className="text-[8px] font-black text-text-steel uppercase tracking-widest">#{selectedTicket._id.slice(-8).toUpperCase()}</span>
                                        </div>
                                        <h2 className="text-2xl font-display font-black text-white uppercase tracking-tighter">{selectedTicket.title}</h2>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[8px] text-text-steel font-black uppercase tracking-widest block mb-1">State</span>
                                        <span className="text-xs font-black text-white uppercase tracking-widest animate-pulse">{selectedTicket.status}</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <Terminal className="w-4 h-4 text-white opacity-40" />
                                        <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Prescribed Remediation</h3>
                                    </div>
                                    <div className="bg-black/40 border-l-2 border-white p-6 rounded-none font-mono text-xs text-text-normal leading-relaxed">
                                        {selectedTicket.suggestedFix || "AI Engine still calculating optimized remediation protocol..."}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="hud-panel p-4 bg-white/5 border-white/5">
                                        <div className="text-[7px] text-text-steel uppercase font-black tracking-widest mb-1">AI Confidence</div>
                                        <div className="text-lg font-black text-white">{selectedTicket.aiConfidence || '88'}%</div>
                                    </div>
                                    <div className="hud-panel p-4 bg-white/5 border-white/5">
                                        <div className="text-[7px] text-text-steel uppercase font-black tracking-widest mb-1">Impact Vector</div>
                                        <div className="text-lg font-black text-white uppercase tracking-tight">{selectedTicket.service}</div>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <Link
                                        to={`/incidents/${selectedTicket._id}`}
                                        className="flex-1 bg-white text-black py-4 font-black text-center text-[10px] uppercase tracking-widest hover:bg-white/90 transition-all flex items-center justify-center gap-3"
                                    >
                                        <Zap className="w-4 h-4" />
                                        <span>Full Audit Interface</span>
                                    </Link>
                                    <button
                                        onClick={() => setSelectedTicket(null)}
                                        className="flex-1 border border-white/10 text-white py-4 font-black text-[10px] uppercase tracking-widest hover:bg-white/5 transition-all"
                                    >
                                        Dismiss Detail
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
