import { BackButton } from '@/components/ui/BackButton';
import { Database, Network, Globe, Server } from 'lucide-react';

export function Intel() {
    return (
        <div className="min-h-screen p-8 pt-20 max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4">
            <BackButton to="/landing" label="RETURN TO COMMAND" />

            <header className="space-y-4">
                <div className="text-[10px] font-black text-text-steel uppercase tracking-[0.4em]">Global Telegraphy</div>
                <h1 className="text-6xl font-black uppercase tracking-tighter text-white">
                    Signal <span className="text-text-steel">Intelligence</span>
                </h1>
                <p className="max-w-2xl text-xl text-gray-400 font-medium leading-relaxed">
                    We aggregate telemetry from over 40 million sensor nodes to provide real-time threat landscape visibility.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "Packets Sniffed", val: "10TB+", icon: Database },
                    { label: "Threats Neutralized", val: "849K", icon: Network },
                    { label: "Uptime Global", val: "99.999%", icon: Globe },
                    { label: "Core Latency", val: "<12ms", icon: Server }
                ].map((stat, i) => (
                    <div key={i} className="p-8 border border-white/10 bg-black/40 backdrop-blur-sm relative group overflow-hidden">
                        <stat.icon className="w-8 h-8 text-text-steel mb-4 group-hover:text-white transition-colors" />
                        <div className="text-3xl font-black text-white mb-2">{stat.val}</div>
                        <div className="text-[9px] font-black text-text-steel uppercase tracking-widest">{stat.label}</div>
                        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                    </div>
                ))}
            </div>

            <div className="border border-white/10 p-12 bg-white/[0.02]">
                <h2 className="text-3xl font-black text-white mb-6 uppercase">The Calentra Mesh</h2>
                <div className="aspect-[21/9] bg-black border border-white/5 relative overflow-hidden flex items-center justify-center">
                    <p className="text-text-steel text-sm font-mono animate-pulse">ESTABLISHING SECURE UPLINK TO VISUALIZER...</p>
                    {/* Placeholder for map or complex visual */}
                </div>
            </div>
        </div>
    );
}
