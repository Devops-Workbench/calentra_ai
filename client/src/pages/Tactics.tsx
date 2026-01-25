import { BackButton } from '@/components/ui/BackButton';
import { Shield, Zap, Target, Lock } from 'lucide-react';

export function Tactics() {
    return (
        <div className="min-h-screen p-8 pt-20 max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4">
            <BackButton to="/landing" label="RETURN TO COMMAND" />

            <header className="space-y-4">
                <div className="text-[10px] font-black text-text-steel uppercase tracking-[0.4em]">Operational Protocols</div>
                <h1 className="text-6xl font-black uppercase tracking-tighter text-white">
                    Defensiv<span className="text-text-steel">e Tactics</span>
                </h1>
                <p className="max-w-2xl text-xl text-gray-400 font-medium leading-relaxed">
                    Our autonomous sentinel units deploy adaptive kill-chains to neutralize threats before they breach the perimeter.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-panel p-8 border border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                        <Shield className="w-32 h-32" />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-4 uppercase">Automated Isolation</h3>
                    <p className="text-gray-400 mb-6">Units compromised by malware are instantly VLAN-isolated within 400ms.</p>
                    <ul className="space-y-2">
                        {["Zero-Trust Handshakes", "Port Locking", "Session Termination"].map((item, i) => (
                            <li key={i} className="flex items-center space-x-2 text-sm font-bold text-text-steel uppercase tracking-wider">
                                <span className="w-1 h-1 bg-white rounded-full" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="glass-panel p-8 border border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                        <Zap className="w-32 h-32" />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-4 uppercase">Active Countermeasures</h3>
                    <p className="text-gray-400 mb-6">Deploy decoys and honey-tokens to misdirect attacker reconnaissance.</p>
                    <ul className="space-y-2">
                        {["Honeypot Deployment", "Trace-Back Protocols", "Dynamic IP Shifting"].map((item, i) => (
                            <li key={i} className="flex items-center space-x-2 text-sm font-bold text-text-steel uppercase tracking-wider">
                                <span className="w-1 h-1 bg-white rounded-full" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="glass-panel p-8 border border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                        <Target className="w-32 h-32" />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-4 uppercase">Threat Hunting</h3>
                    <p className="text-gray-400 mb-6">AI-driven heuristics scan for lateral movement and privilege escalation.</p>
                </div>

                <div className="glass-panel p-8 border border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                        <Lock className="w-32 h-32" />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-4 uppercase">Immutable Logs</h3>
                    <p className="text-gray-400 mb-6">Forensic data is written to a WORM (Write Once, Read Many) ledger.</p>
                </div>
            </div>
        </div>
    );
}
