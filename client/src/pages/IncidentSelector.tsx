import { useNavigate } from 'react-router-dom';
import { Server, Wifi, Database, ShieldAlert, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { BackButton } from '@/components/ui/BackButton';

const INCIDENT_TYPES = [
    {
        id: 'application',
        title: 'Application Server Down',
        description: 'Critical service interruption or server unresponsiveness.',
        icon: Server,
        category: 'App Logic'
    },
    {
        id: 'latency',
        title: 'Network Latency',
        description: 'High RTT detected across global or regional nodes.',
        icon: Wifi,
        category: 'Network'
    },
    {
        id: 'packet_loss',
        title: 'Packet Loss / Drops',
        description: 'Segment fragmentation and ingress/egress failure.',
        icon: Database,
        category: 'Infra'
    },
    {
        id: 'security',
        title: 'Security Anomaly',
        description: 'Unauthorized access attempts or suspicious traffic patterns.',
        icon: ShieldAlert,
        category: 'Security'
    }
];

export function IncidentSelector() {
    const navigate = useNavigate();

    return (
        <div className="h-full flex flex-col space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <header className="space-y-4">
                <BackButton label="BACK TO PERSONNEL HUB" to="/" />
                <div className="border-l-2 border-white pl-6">
                    <h1 className="text-3xl font-black text-white tracking-tighter uppercase font-display">
                        Select <span className="opacity-20">Incident Vector</span>
                    </h1>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-text-steel mt-1 font-bold">Manual Audit Entry Phase 01</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-h-0 py-4">
                {INCIDENT_TYPES.map((type, idx) => (
                    <motion.div
                        key={type.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        onClick={() => navigate(`/report?type=${type.id}`)}
                        className="hud-panel p-8 group cursor-pointer hover:bg-white/[0.03] transition-all flex flex-col justify-between border-white/5 hover:border-white/20"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-white/5 border border-white/10 group-hover:border-white/40 transition-colors">
                                    <type.icon className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-[8px] font-black uppercase tracking-[0.3em] text-text-steel border border-white/10 px-2 py-1">
                                    {type.category}
                                </span>
                            </div>
                            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2 group-hover:translate-x-1 transition-transform">
                                {type.title}
                            </h3>
                            <p className="text-xs text-text-steel font-medium leading-relaxed max-w-xs">
                                {type.description}
                            </p>
                        </div>
                        <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5 opacity-40 group-hover:opacity-100 transition-opacity">
                            <span className="text-[9px] font-black uppercase tracking-widest text-white">Initiate Audit Entry</span>
                            <ChevronRight className="w-4 h-4 text-white" />
                        </div>
                    </motion.div>
                ))}
            </div>

            <footer className="text-[9px] font-black text-text-steel uppercase tracking-[0.4em] opacity-40">
                System: Hardened Operational Environment v2.4
            </footer>
        </div>
    );
}
