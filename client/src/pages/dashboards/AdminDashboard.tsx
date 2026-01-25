import { useEffect, useState } from 'react';
import { Zap, Database } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function AdminDashboard() {
    const [incidents, setIncidents] = useState<any[]>([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/incidents')
            .then(res => res.json())
            .then(data => setIncidents(data))
            .catch(err => console.error(err));
    }, []);

    const stats = [
        { label: 'GLOBAL UPTIME', value: '99.98%', trend: '+0.02%', status: 'optimal' },
        { label: 'ACTIVE NODES', value: '1,284', trend: 'STABLE', status: 'optimal' },
        { label: 'THROUGHPUT', value: '8.4 PB', trend: '72GB/s', status: 'optimal' },
        { label: 'SLA COMPLIANCE', value: '94.2%', trend: '-1.4%', status: 'warning' },
    ];

    return (
        <div className="h-full flex flex-col space-y-4 animate-in fade-in slide-in-from-bottom-4 overflow-hidden">
            {/* HUD Header */}
            <header className="flex justify-between items-center mb-4 border-l-4 border-white pl-6 shrink-0">
                <div>
                    <h1 className="text-4xl font-display font-black text-white tracking-tighter uppercase italic">
                        Platform <span className="opacity-20 text-text-steel not-italic">COMMAND</span>
                    </h1>
                    <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-white animate-ping" />
                            <span className="text-[9px] font-display font-black text-white tracking-[0.4em] uppercase">Auth: Level 7</span>
                        </div>
                        <div className="h-[1px] w-24 bg-white/10" />
                        <span className="text-[9px] font-display font-black text-text-steel tracking-[0.4em] uppercase">Security: Hardened</span>
                    </div>
                </div>
                <div className="flex space-x-4">
                    <Link to="/setup" className="px-6 py-2 border border-white/10 text-white font-display text-[9px] font-black tracking-widest hover:bg-white/5 transition-all relative group overflow-hidden">
                        <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform" />
                        <span className="relative z-10 uppercase">System Setup</span>
                    </Link>
                    <button className="px-6 py-2 bg-white text-black font-display text-[9px] font-black tracking-widest hover:bg-white/90 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                        CORE REBOOT
                    </button>
                </div>
            </header>

            {/* Hyper-Info Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
                {stats.map((stat, i) => (
                    <div key={i} className="hud-panel p-6 border border-white/10 group relative h-32 flex flex-col justify-between hover:border-white/30 transition-all cursor-crosshair">
                        <div className="border-beam opacity-0 group-hover:opacity-100" />
                        <div className="flex justify-between items-start">
                            <span className="text-[8px] font-display font-black text-text-steel tracking-widest uppercase">{stat.label}</span>
                            <div className={cn("w-1.5 h-1.5", stat.status === 'optimal' ? "bg-white" : "bg-white animate-pulse shadow-[0_0_8px_white]")} />
                        </div>
                        <div>
                            <div className="flex items-baseline space-x-2">
                                <span className="text-2xl font-display font-black text-white tracking-tighter">{stat.value}</span>
                                <span className={cn("text-[7px] font-bold tracking-widest", stat.trend.includes('+') ? "text-white" : "text-text-steel")}>
                                    {stat.trend}
                                </span>
                            </div>
                            <div className="h-[1px] w-full bg-white/10 mt-3 overflow-hidden relative">
                                <motion.div
                                    initial={{ x: '-100%' }}
                                    animate={{ x: '100%' }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
                {/* Advanced Infrastructure Heatmap */}
                <div className="lg:col-span-2 hud-panel p-8 relative group overflow-hidden flex flex-col">
                    <div className="scan-line" />
                    <div className="border-beam" />
                    <div className="flex justify-between items-center mb-8 shrink-0">
                        <h3 className="font-display font-black text-[12px] text-white tracking-widest uppercase flex items-center">
                            <Database className="w-4 h-4 mr-3 opacity-40" />
                            Cluster Infrastructure Pulse
                        </h3>
                        <div className="flex border border-white/10 p-0.5">
                            {['REALTIME', 'HISTORY', 'FORECAST'].map(t => (
                                <button key={t} className="text-[7px] font-display font-black text-text-steel px-2 py-1 hover:text-white transition-colors hover:bg-white/5">{t}</button>
                            ))}
                        </div>
                    </div>

                    {/* Data Visualization Field */}
                    <div className="flex-1 flex items-end space-x-1 min-h-0">
                        {Array.from({ length: 60 }).map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${Math.random() * 70 + 30}%` }}
                                transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", delay: i * 0.02 }}
                                className="flex-1 bg-white/[0.05] hover:bg-white/60 transition-all relative group/bar"
                            >
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-white opacity-0 group-hover/bar:opacity-100" />
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 shrink-0">
                        <div>
                            <p className="text-[8px] text-text-steel font-display font-black tracking-widest uppercase mb-1">Network Load</p>
                            <div className="flex items-baseline space-x-2">
                                <span className="text-xl font-display font-black text-white">42.8 gb/s</span>
                                <span className="text-[7px] text-white opacity-40 font-bold uppercase tracking-widest">Global</span>
                            </div>
                        </div>
                        <div>
                            <p className="text-[8px] text-text-steel font-display font-black tracking-widest uppercase mb-1">Failure Probability</p>
                            <div className="flex items-baseline space-x-2">
                                <span className="text-xl font-display font-black text-white">0.04%</span>
                                <span className="text-[7px] text-white opacity-40 font-bold uppercase tracking-widest">Nominal</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[8px] text-text-steel font-display font-black tracking-widest uppercase mb-1">Sync Integrity</p>
                            <p className="text-xs font-mono font-bold text-white tracking-widest">SYSC_0x4F92_OK</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Tactical Governance Logs */}
                <div className="hud-panel p-8 group relative flex flex-col">
                    <div className="border-beam opacity-40" />
                    <h3 className="font-display font-black text-[12px] text-white tracking-widest uppercase mb-8 flex items-center shrink-0">
                        <Zap className="w-4 h-4 mr-3 opacity-40" />
                        System Governance
                    </h3>
                    <div className="flex-1 space-y-6 overflow-y-auto custom-scrollbar pr-2">
                        {incidents.slice(0, 10).map((incident) => (
                            <Link key={incident._id} to={`/incidents/${incident._id}`} className="block relative pl-4 border-l border-white/10 hover:border-white transition-all py-1 group/item cursor-crosshair">
                                <div className="absolute top-1/2 -left-[3px] -translate-y-1/2 w-[4px] h-[4px] bg-white opacity-0 group-hover/item:opacity-100 shadow-[0_0_8px_white]" />
                                <div className="flex justify-between items-start">
                                    <span className="text-[9px] font-display font-black text-white tracking-widest">{incident.title}</span>
                                    <span className={cn("text-[6px] px-1 py-0.5 font-black border", incident.severity === 'critical' ? "border-white bg-white text-black" : "border-white/10 text-white uppercase")}>
                                        {incident.severity}
                                    </span>
                                </div>
                                <p className="text-[7px] text-text-steel font-bold mt-1 uppercase tracking-widest line-clamp-1">ID: #{incident._id.slice(-6).toUpperCase()} | {incident.service}</p>
                            </Link>
                        ))}
                        {incidents.length === 0 && (
                            <p className="text-[9px] text-text-steel font-bold uppercase tracking-widest text-center py-10 opacity-40">No telemetry data detected.</p>
                        )}
                    </div>
                    <button className="w-full mt-8 py-3 border border-dashed border-white/20 text-[8px] font-display font-black tracking-[0.4em] text-text-steel hover:text-white hover:border-white/60 transition-all uppercase shrink-0">
                        MASTER AUDIT PERSISTENCE
                    </button>
                </div>
            </div>
        </div>
    );
}
