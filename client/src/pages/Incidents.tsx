import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { BackButton } from '@/components/ui/BackButton';

export function Incidents() {
    const [incidents, setIncidents] = useState<any[]>([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/incidents')
            .then(res => res.json())
            .then(data => setIncidents(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="h-full flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 overflow-hidden">
            {/* Tactical Header */}
            <div className="flex items-end justify-between border-b border-white/10 pb-6 shrink-0">
                <div>
                    <BackButton label="BACK TO DASHBOARD" to="/" className="mb-4" />
                    <h1 className="text-4xl font-display font-black tracking-tighter text-white uppercase italic">
                        Incident <span className="opacity-20 not-italic text-text-steel">QUEUE</span>
                    </h1>
                    <div className="flex items-center space-x-4 mt-2">
                        <div className="h-1 w-1 bg-white rounded-full animate-ping" />
                        <p className="text-[9px] font-black text-text-steel uppercase tracking-[0.3em]">Live Feed / Zone: Global-West</p>
                    </div>
                </div>
                <div className="flex space-x-4">
                    <div className="bg-black/40 border border-white/10 flex items-center px-4 py-2 group focus-within:border-white/40 transition-colors">
                        <Search className="w-3.5 h-3.5 text-text-steel group-focus-within:text-white transition-colors" />
                        <input
                            type="text"
                            placeholder="SEARCHLOGS_V2"
                            className="bg-transparent border-none text-[9px] uppercase font-bold tracking-widest text-white placeholder-text-steel/30 focus:outline-none focus:ring-0 w-32 ml-2"
                        />
                    </div>
                    <button className="flex items-center space-x-2 px-6 py-2 border border-white/10 hover:bg-white text-text-steel hover:text-black transition-all font-black text-[9px] uppercase tracking-[0.2em] group">
                        <Filter className="w-3 h-3 group-hover:scale-110 transition-transform" />
                        <span>Filter</span>
                    </button>
                    <button
                        onClick={() => {
                            fetch('http://localhost:5000/api/incidents/seed', { method: 'POST' })
                                .then(() => window.location.reload());
                        }}
                        className="bg-white hover:bg-white/90 text-black px-6 py-2 font-display font-black shadow-neon-white transition-all text-[9px] uppercase tracking-[0.2em]"
                    >
                        + Seed_Scenario
                    </button>
                </div>
            </div>

            {/* HUD Data Grid */}
            <div className="hud-panel flex-1 min-h-0 relative group border border-white/10 flex flex-col">
                <div className="scan-line" />
                <div className="border-beam" />

                <div className="flex-1 overflow-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-white/[0.03] text-[8px] uppercase text-text-steel font-display font-black tracking-[0.25em] sticky top-0 z-20 backdrop-blur-md">
                            <tr>
                                <th className="px-6 py-4 opacity-60">Audit ID</th>
                                <th className="px-6 py-4 opacity-60">Severity</th>
                                <th className="px-6 py-4 opacity-60">Subject</th>
                                <th className="px-6 py-4 opacity-60">Vector</th>
                                <th className="px-6 py-4 opacity-60">Assignee</th>
                                <th className="px-6 py-4 opacity-60 text-right">SLA Projection</th>
                                <th className="px-6 py-4 opacity-60">Status</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {incidents.map((incident, index) => (
                                <motion.tr
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    key={incident._id}
                                    className={cn(
                                        "group hover:bg-white/[0.04] transition-colors cursor-crosshair relative",
                                        incident.status === 'resolved' ? "opacity-40 grayscale-[0.5]" : ""
                                    )}
                                >
                                    <td className="px-6 py-4 font-mono text-[10px] text-text-steel font-bold group-hover:text-white transition-colors">
                                        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white transform scale-y-0 group-hover:scale-y-100 transition-transform origin-center" />
                                        <Link to={`/incidents/${incident._id}`} className="block w-full">
                                            #{incident._id.slice(-6).toUpperCase()}
                                        </Link>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={cn(
                                            "inline-flex px-2 py-0.5 text-[8px] font-black uppercase border tracking-widest",
                                            incident.severity === 'critical' ? "bg-white text-black border-white shadow-[0_0_10px_white]" :
                                                incident.severity === 'high' ? "text-white border-white/40 bg-white/5" :
                                                    "text-text-steel border-white/10"
                                        )}>
                                            {incident.severity}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-white max-w-xs truncate text-[10px] uppercase tracking-tight group-hover:tracking-wide transition-all">
                                        {incident.title}
                                    </td>
                                    <td className="px-6 py-4 text-text-steel text-[9px] font-black uppercase tracking-widest group-hover:text-white/80 transition-colors">
                                        <div className="flex items-center gap-2">
                                            <div className="w-0.5 h-3 bg-white/20 group-hover:bg-white transition-colors" />
                                            {incident.service}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-text-normal text-[9px] font-black uppercase tracking-widest">
                                        <div className="flex items-center gap-2">
                                            <div className="w-5 h-5 bg-white/5 border border-white/10 flex items-center justify-center text-[8px] group-hover:border-white transition-colors">
                                                {incident.assignedTo?.charAt(0) || 'U'}
                                            </div>
                                            <span>{incident.assignedTo}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold text-white tracking-tighter">
                                            <span className={cn(
                                                "w-1.5 h-1.5 rounded-full",
                                                incident.severity === 'critical' ? "bg-red-500 animate-pulse" : "bg-emerald-500"
                                            )} />
                                            {incident.slaBreachIn || '02:15:00'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={cn(
                                            "inline-flex px-2 py-0.5 text-[7px] font-black uppercase border tracking-widest",
                                            incident.status === 'resolved' ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40" :
                                                incident.status === 'investigating' ? "bg-amber-500/20 text-amber-400 border-amber-500/40" :
                                                    "bg-white/5 text-white/40 border-white/10"
                                        )}>
                                            {incident.status === 'resolved' ? (
                                                <span className="flex items-center gap-1">
                                                    <div className="w-1 h-1 bg-emerald-400 rounded-full" />
                                                    RESOLVED
                                                </span>
                                            ) : incident.status}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Link to={`/incidents/${incident._id}`} className="text-[8px] font-black uppercase tracking-widest text-white border-b border-white hover:border-b-2 transition-all">
                                            Inspect
                                        </Link>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination / Footer */}
            <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest text-text-steel shrink-0 pb-4">
                <div>Index: 1-{incidents.length} of {incidents.length * 10}</div>
                <div className="flex gap-4">
                    <button className="hover:text-white transition-colors">Prev_Block</button>
                    <button className="text-white">1</button>
                    <button className="hover:text-white transition-colors">2</button>
                    <button className="hover:text-white transition-colors">3</button>
                    <span>...</span>
                    <button className="hover:text-white transition-colors">Next_Block</button>
                </div>
            </div>
        </div>
    );
}
