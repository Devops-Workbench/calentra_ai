import { BackButton } from '@/components/ui/BackButton';
import { FileText, Code, Book } from 'lucide-react';

export function Documentation() {
    return (
        <div className="min-h-screen p-8 pt-20 max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4">
            <BackButton to="/landing" label="RETURN TO COMMAND" />

            <header className="space-y-4">
                <div className="text-[10px] font-black text-text-steel uppercase tracking-[0.4em]">Knowledge Base</div>
                <h1 className="text-6xl font-black uppercase tracking-tighter text-white">
                    System <span className="text-text-steel">Docs</span>
                </h1>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { title: "Quick Start Guide", icon: FileText, desc: "Deploy Calentra agents in 5 minutes." },
                    { title: "API Reference", icon: Code, desc: "Full Swagger documentation for the REST API." },
                    { title: "Architecture", icon: Book, desc: "Whitepaper on our distributed mesh." },
                ].map((item, i) => (
                    <div key={i} className="glass-panel p-8 border border-white/10 hover:bg-white/5 transition-colors cursor-pointer group">
                        <item.icon className="w-10 h-10 text-white mb-6 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-black text-white mb-2 uppercase">{item.title}</h3>
                        <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
