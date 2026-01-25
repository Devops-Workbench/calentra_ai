import { useState } from 'react';
import { Shield, Activity, BarChart3, Lock, Cpu, Network } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LiveBackground } from '@/components/layout/LiveBackground';

export function Landing() {
    const [activeTab, setActiveTab] = useState('HERO');

    const features = [
        { icon: Network, title: 'Network Intelligence', desc: 'Real-time packet analysis and deep anomaly detection powered by TShark.' },
        { icon: Cpu, title: 'Predictive Root Cause', desc: 'AI-driven causality assessment to resolve infrastructure faults rapidly.' },
        { icon: Lock, title: 'Enterprise Security', desc: 'Role-based governance with hardened audit trails for compliance.' },
        { icon: BarChart3, title: 'Incident Analytics', desc: 'Comprehensive SLA monitoring and operational efficiency reporting.' },
    ];

    return (
        <div className="h-screen w-screen bg-background text-white selection:bg-white/30 overflow-hidden font-sans relative">
            {/* Live Background Theme */}
            <LiveBackground />

            {/* Background Ambience */}
            <div className="fixed inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none z-0" />

            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 border border-white flex items-center justify-center bg-white/5">
                            <Shield className="w-4 h-4" />
                        </div>
                        <span className="font-display font-black text-lg tracking-tight uppercase">Calentra<span className="text-text-steel">.AI</span></span>
                    </div>

                    <div className="flex items-center space-x-6">
                        <Link to="/login" className="text-[10px] font-black uppercase tracking-widest hover:text-white text-text-steel transition-colors">Login</Link>
                        <Link to="/register" className="bg-white hover:bg-white/90 text-black px-8 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Content Area - Single Frame */}
            <main className="h-full pt-20 flex flex-col items-center justify-center p-8 relative z-10">
                <AnimatePresence mode="wait">
                    {activeTab === 'HERO' ? (
                        <motion.div
                            key="hero"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.02 }}
                            className="max-w-5xl w-full text-center space-y-12"
                        >
                            <div className="space-y-4">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 text-[9px] font-black text-text-steel uppercase tracking-widest"
                                >
                                    <Activity className="w-3 h-3 text-white" />
                                    <span>Enterprise Infrastructure Protocol Active</span>
                                </motion.div>
                                <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
                                    Unified Incident <br />
                                    <span className="opacity-20">Management.</span>
                                </h1>
                                <p className="text-lg text-text-steel max-w-2xl mx-auto leading-relaxed font-bold uppercase tracking-tight">
                                    Next-generation AI governance. Real-time packet telemetry. <br /> Automated Root Cause Intelligence.
                                </p>
                            </div>

                            <div className="flex items-center justify-center gap-6">
                                <Link to="/register" className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-[11px] hover:bg-white/90 transition-all">
                                    Initiate Deployment
                                </Link>
                                <button
                                    onClick={() => setActiveTab('MODULES')}
                                    className="px-10 py-5 border border-white/10 hover:border-white/30 text-white font-black uppercase tracking-widest text-[11px] transition-all hover:bg-white/5"
                                >
                                    System Overview
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="modules"
                            initial={{ opacity: 0, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="max-w-6xl w-full"
                        >
                            <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-6">
                                <h2 className="text-2xl font-black uppercase tracking-tight">System Capabilities</h2>
                                <button
                                    onClick={() => setActiveTab('HERO')}
                                    className="text-[10px] font-black uppercase tracking-widest text-text-steel hover:text-white transition-colors"
                                >
                                    Back to Entry
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {features.map((f, i) => (
                                    <div key={i} className="hud-panel p-8 relative group border border-white/5 hover:border-white/20 transition-all flex flex-col justify-between h-64 bg-card/20 backdrop-blur-xl">
                                        <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                                            <f.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xs font-black uppercase tracking-widest mb-2">{f.title}</h3>
                                            <p className="text-[10px] text-text-steel font-bold leading-relaxed uppercase tracking-tight">{f.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            {/* Subtle Corner Accents */}
            <div className="fixed top-24 left-8 text-[8px] font-black text-text-steel uppercase tracking-[0.5em] vertical-text opacity-20">SYSTEM_NOMINAL_2026</div>
        </div>
    );
}
