import { useState, useEffect } from 'react';
import { Activity, ShieldCheck, AlertTriangle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

export function ManagerDashboard() {
    const [incidents, setIncidents] = useState<any[]>([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/incidents')
            .then(res => res.json())
            .then(data => setIncidents(data));
    }, []);

    const criticalCount = incidents.filter(i => i.severity === 'critical').length;

    const stats = [
        { label: 'SLA COMPLIANCE', value: '96.4%', trend: 'STABLE', status: 'optimal' },
        { label: 'OPEN CRITICALS', value: String(criticalCount).padStart(2, '0'), trend: criticalCount > 0 ? '+1' : 'STABLE', status: criticalCount > 0 ? 'warning' : 'optimal' },
        { label: 'UNIT LOAD', value: '84%', trend: 'OPTIMAL', status: 'optimal' },
        { label: 'RESOLVED (24H)', value: '142', trend: '+12%', status: 'optimal' },
    ];

    return (
        <div className="p-8 space-y-10 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4">
            {/* Manager HUD Header */}
            <header className="flex justify-between items-end mb-12 border-l-4 border-white pl-8">
                <div>
                    <h1 className="text-4xl font-display font-black text-white tracking-tighter uppercase italic">
                        Operational <span className="opacity-20 text-text-steel not-italic">GOVERNANCE</span>
                    </h1>
                    <div className="flex items-center space-x-6 mt-3">
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-white animate-pulse" />
                            <span className="text-[10px] font-display font-black text-white tracking-[0.4em] uppercase">Sector: Security Ops</span>
                        </div>
                        <div className="h-[1px] w-20 bg-white/10" />
                        <span className="text-[10px] font-display font-black text-text-steel tracking-[0.4em] uppercase">Status: Nominal</span>
                    </div>
                </div>
                <div className="flex space-x-4">
                    <button className="px-6 py-3 border border-white/10 text-white font-display text-[10px] font-black tracking-widest hover:bg-white/5 transition-all">TEAM CONFIG</button>
                    <button className="px-6 py-3 bg-white text-black font-display text-[10px] font-black tracking-widest shadow-[0_0_20px_white] hover:opacity-90 transition-all">AUDIT EXPORT</button>
                </div>
            </header>

            {/* Tactical Metric Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="hud-panel p-8 border border-white/10 group relative h-36 flex flex-col justify-between hover:border-white/30 transition-all cursor-crosshair">
                        <div className="border-beam opacity-0 group-hover:opacity-100" />
                        <div className="flex justify-between items-start">
                            <span className="text-[9px] font-display font-black text-text-steel tracking-widest uppercase">{stat.label}</span>
                            <div className={cn("w-2 h-2", stat.status === 'optimal' ? "bg-white" : "bg-white animate-pulse shadow-[0_0_8px_white]")} />
                        </div>
                        <div className="flex items-baseline justify-between">
                            <span className="text-3xl font-display font-black text-white tracking-tighter">{stat.value}</span>
                            <span className="text-[8px] font-bold text-text-steel uppercase tracking-widest">{stat.trend}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Unit Performance HUD */}
                <div className="lg:col-span-2 hud-panel p-10 relative group overflow-hidden">
                    <div className="scan-line" />
                    <div className="border-beam" />
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-[10px] font-display font-black text-white uppercase tracking-[0.3em] flex items-center">
                            <Activity className="w-5 h-5 mr-3 opacity-40" />
                            Tactical Unit Analysis
                        </h2>
                        <div className="text-[8px] font-display font-black text-text-steel tracking-[0.2em] border border-white/10 px-3 py-1 uppercase">Live Stream</div>
                    </div>

                    <div className="space-y-10">
                        {[
                            { team: 'Network Engineering', load: 85, sla: 98, predictiveMttr: '14m' },
                            { team: 'Security Operations', load: 42, sla: 100, predictiveMttr: '8m' },
                            { team: 'Application Systems', load: 60, sla: 92, predictiveMttr: '22m' },
                        ].map((t, idx) => (
                            <div key={idx} className="group/item relative pb-6 border-b border-white/5 last:border-0">
                                <div className="flex justify-between items-end mb-4">
                                    <div>
                                        <h3 className="text-[11px] font-display font-black text-white uppercase tracking-widest mb-1">{t.team}</h3>
                                        <p className="text-[8px] text-text-steel font-bold uppercase tracking-tight">Active Ingress Points: {idx + 4}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-[9px] font-display font-black text-white tracking-widest">{t.predictiveMttr}</div>
                                        <div className="text-[7px] text-text-steel font-bold uppercase tracking-widest">PREDICTIVE MTTR</div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-10">
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-[8px] font-display font-black uppercase tracking-widest text-text-steel">
                                            <span>Current Load</span>
                                            <span className="text-white">{t.load}%</span>
                                        </div>
                                        <div className="h-1 bg-white/5 relative overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${t.load}%` }}
                                                transition={{ duration: 1.5, delay: idx * 0.2 }}
                                                className="h-full bg-white shadow-[0_0_10px_white]"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-[8px] font-display font-black uppercase tracking-widest text-text-steel">
                                            <span>Compliance Index</span>
                                            <span className="text-white">{t.sla}%</span>
                                        </div>
                                        <div className="h-1 bg-white/5 relative overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${t.sla}%` }}
                                                transition={{ duration: 1.5, delay: idx * 0.3 }}
                                                className="h-full bg-white opacity-40 shadow-[0_0_5px_white]"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Performance HUD Sidebar */}
                <div className="space-y-8">
                    <div className="hud-panel p-8 border border-white/10 group relative h-fit">
                        <div className="border-beam opacity-40" />
                        <h2 className="text-[10px] font-display font-black text-white uppercase tracking-[0.3em] mb-8 flex items-center">
                            <ShieldCheck className="w-4 h-4 mr-3 opacity-40" />
                            Operational Health
                        </h2>
                        <div className="flex flex-col items-center justify-center py-12 border border-dashed border-white/10">
                            <div className="relative">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className="w-32 h-32 border-2 border-white/5 border-t-white rounded-full"
                                />
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-2xl font-display font-black text-white tracking-tighter">98.4%</span>
                                    <span className="text-[7px] text-text-steel font-black tracking-widest">STABILITY</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 space-y-4">
                            <div className="flex justify-between items-center text-[9px] font-display font-black text-text-steel tracking-widest uppercase">
                                <span>Global Latency</span>
                                <span className="text-white">42ms</span>
                            </div>
                            <div className="flex justify-between items-center text-[9px] font-display font-black text-text-steel tracking-widest uppercase">
                                <span>Data Integrity</span>
                                <span className="text-white">VERIFIED</span>
                            </div>
                        </div>
                    </div>

                    <div className="hud-panel p-8 border border-white/10 group relative">
                        <div className="border-beam opacity-20" />
                        <h2 className="text-[10px] font-display font-black text-white uppercase tracking-[0.3em] mb-6 flex items-center">
                            <Clock className="w-4 h-4 mr-3 opacity-40" />
                            Recent Alerts
                        </h2>
                        <div className="space-y-4">
                            {incidents.slice(0, 4).map((incident) => (
                                <Link key={incident._id} to={`/incidents/${incident._id}`} className="block border-l border-white/10 pl-4 py-1 hover:border-white transition-all group/alert">
                                    <div className="flex justify-between items-start">
                                        <span className="text-[9px] font-display font-black text-white uppercase tracking-widest group-hover/alert:translate-x-1 transition-transform">{incident.title}</span>
                                        <div className={cn("w-1.5 h-1.5", incident.severity === 'critical' ? 'bg-white shadow-[0_0_8px_white] animate-pulse' : 'bg-white/20')} />
                                    </div>
                                    <p className="text-[7px] text-text-steel font-bold uppercase tracking-widest mt-1">SVR_{incident.severity}</p>
                                </Link>
                            ))}
                            {incidents.length === 0 && (
                                <p className="text-[10px] text-text-steel font-bold uppercase tracking-[0.2em] italic text-center py-6">No active escalations detected.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
