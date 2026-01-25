import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { ShieldAlert, Zap, Clock, TrendingUp, Activity, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function EngineerDashboard() {
    const { user } = useAuth();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [incidents, setIncidents] = useState<any[]>([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/incidents')
            .then(res => res.json())
            .then(data => setIncidents(data));
    }, []);

    const stats = [
        { label: 'ASSIGNED AUDITS', value: '04', trend: 'STABLE', icon: ShieldAlert },
        { label: 'SLA RISK LEVEL', value: 'High', trend: '12m AVG', icon: Clock },
        { label: 'AI SUCCESS RATE', value: '84%', trend: '+4%', icon: Zap },
        { label: 'TACTICAL EFFICIENCY', value: '98%', trend: 'OPTIMAL', icon: TrendingUp },
    ];

    return (
        <div className="p-8 space-y-10 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4">
            {/* Engineer HUD Header */}
            <header className="flex justify-between items-end mb-12 border-l-4 border-white pl-8">
                <div>
                    <h1 className="text-4xl font-display font-black text-white tracking-tighter uppercase italic">
                        Tactical <span className="opacity-20 text-text-steel not-italic">CONSOLE</span>
                    </h1>
                    <div className="flex items-center space-x-6 mt-3">
                        <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-display font-black text-text-steel tracking-[0.4em] uppercase">Operator:</span>
                            <span className="text-[10px] font-display font-black text-white tracking-[0.2em] uppercase">{user?.name}</span>
                        </div>
                        <div className="h-[1px] w-20 bg-white/10" />
                        <span className="text-[10px] font-display font-black text-text-steel tracking-[0.4em] uppercase">Team: {user?.team}</span>
                    </div>
                </div>
                <div className="flex items-center bg-white/5 border border-white/10 px-6 py-3 space-x-8">
                    <div className="text-right">
                        <div className="text-[8px] font-display font-black text-text-steel tracking-widest">THROUGHPUT</div>
                        <div className="text-white font-display text-sm font-black">1.2 TB/s</div>
                    </div>
                    <div className="w-[1px] h-8 bg-white/10" />
                    <div className="text-right">
                        <div className="text-[8px] font-display font-black text-text-steel tracking-widest">PULSE</div>
                        <div className="text-white font-display text-sm font-black">60 BPM</div>
                    </div>
                </div>
            </header>

            {/* Tactical Metric Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="hud-panel p-8 border border-white/10 group relative h-36 flex flex-col justify-between hover:border-white/30 transition-all cursor-crosshair">
                        <div className="border-beam opacity-0 group-hover:opacity-100" />
                        <div className="flex justify-between items-start">
                            <span className="text-[9px] font-display font-black text-text-steel tracking-widest uppercase">{stat.label}</span>
                            <stat.icon className="w-4 h-4 text-white opacity-40 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="flex items-baseline justify-between">
                            <span className="text-3xl font-display font-black text-white tracking-tighter">{stat.value}</span>
                            <span className="text-[8px] font-bold text-text-steel uppercase tracking-widest">{stat.trend}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* High-Density Incident Queue */}
                <div className="lg:col-span-2 hud-panel border border-white/10 group overflow-hidden">
                    <div className="scan-line" />
                    <div className="border-beam" />
                    <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                        <h2 className="text-[10px] font-display font-black text-white uppercase tracking-[0.3em] flex items-center">
                            <ShieldAlert className="w-4 h-4 mr-3" />
                            Active Ingress Queue
                        </h2>
                        <Link to="/incidents" className="text-[9px] font-display font-black text-text-steel hover:text-white uppercase tracking-widest transition-colors border-b border-transparent hover:border-white">FULL PERSISTENCE</Link>
                    </div>
                    <div className="divide-y divide-white/5">
                        {incidents.slice(0, 5).map(incident => (
                            <Link key={incident._id} to={`/incidents/${incident._id}`} className="block p-5 hover:bg-white/[0.02] transition-all group relative">
                                <div className="absolute left-0 inset-y-0 w-1 bg-white opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_10px_white]" />
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-8">
                                        <div className="text-[10px] font-mono text-text-steel group-hover:text-white transition-colors tracking-tighter">
                                            [{incident._id.slice(-6).toUpperCase()}]
                                        </div>
                                        <div>
                                            <h3 className="text-[11px] font-display font-black text-white uppercase tracking-widest group-hover:translate-x-1 transition-transform">{incident.title}</h3>
                                            <div className="flex items-center text-[8px] font-black text-text-steel mt-1 space-x-4 uppercase tracking-[0.2em]">
                                                <span className={cn(incident.severity === 'critical' ? 'text-white' : '')}>SVR: {incident.severity}</span>
                                                <span className="w-1 h-1 bg-white/20 rounded-full" />
                                                <span className="text-white opacity-40">SLA: 0h 12m</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <div className="h-6 w-32 bg-white/5 border border-white/5 overflow-hidden hidden sm:block relative">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.random() * 60 + 20}%` }}
                                                className="h-full bg-white opacity-10"
                                            />
                                        </div>
                                        <div className="border border-white/10 px-3 py-1.5 text-[8px] font-display font-black text-text-steel uppercase tracking-widest hover:border-white hover:text-white transition-all">
                                            {incident.service}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                    {incidents.length === 0 && (
                        <div className="p-20 text-center">
                            <span className="text-[10px] font-display font-black text-text-steel tracking-[0.5em] uppercase animate-pulse">Scanning for data...</span>
                        </div>
                    )}
                </div>

                <div className="space-y-8">
                    {/* AI Intelligence HUD */}
                    <div className="hud-panel p-8 border border-white/10 relative group">
                        <div className="border-beam opacity-40" />
                        <h2 className="text-[10px] font-display font-black text-white uppercase tracking-[0.3em] mb-8 flex items-center">
                            <Zap className="w-4 h-4 mr-3" />
                            AEGIS-INTEL
                        </h2>
                        <div className="space-y-6">
                            <div className="p-6 bg-white/[0.02] border border-white/5 relative overflow-hidden group/intel">
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-white opacity-20" />
                                <div className="flex justify-between items-center mb-4">
                                    <p className="text-[9px] text-text-steel font-display font-black uppercase tracking-widest">Pattern Anomaly</p>
                                    <Terminal className="w-3 h-3 text-white opacity-20" />
                                </div>
                                <p className="text-[10px] text-text-normal leading-relaxed uppercase font-bold tracking-tight">Correlation detected in subnet 192.168.1.x. High risk of recursive failure.</p>
                                <button className="w-full mt-6 py-3 bg-white text-black text-[9px] font-display font-black hover:bg-white/90 transition-all uppercase tracking-[0.3em] shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                                    DEPLOY RCA ENGINE
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Operational Status HUD */}
                    <div className="hud-panel p-8 border border-white/10 group relative">
                        <div className="border-beam opacity-20" />
                        <h2 className="text-[10px] font-display font-black text-white uppercase tracking-[0.3em] mb-6 flex items-center">
                            <Activity className="w-4 h-4 mr-3" />
                            Tactical Presence
                        </h2>
                        <div className="space-y-6">
                            {['Sarah Clark', 'Dave Chen', 'Tactical-Bot'].map((name, i) => (
                                <div key={i} className="flex items-center justify-between group/user">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-6 h-6 bg-black border border-white/10 flex items-center justify-center text-[10px] font-display font-black text-white">
                                            {name.charAt(0)}
                                        </div>
                                        <span className="text-[10px] font-display font-black text-text-steel uppercase tracking-widest group-hover/user:text-white transition-colors">{name}</span>
                                    </div>
                                    <div className="flex space-x-1">
                                        <div className="w-1 h-3 bg-white opacity-40" />
                                        <div className="w-1 h-3 bg-white opacity-20" />
                                        <div className="w-1 h-3 bg-white opacity-10" />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 pt-6 border-t border-white/5 text-center">
                            <p className="text-[8px] font-display font-black text-text-steel tracking-[0.4em] uppercase">Status: Ops Integrated</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
