import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Cpu, Database, Network, ShieldCheck, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ProcessingIncursion() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [step, setStep] = useState(0);

    const steps = [
        { id: 'INGRESS', label: 'PACKET_INGRESS_DETECTED', icon: Network },
        { id: 'AI_SCAN', label: 'COGNITIVE_PATTERN_MATCHING', icon: Zap },
        { id: 'RCA', label: 'ROOT_CAUSE_ISOLATION', icon: Cpu },
        { id: 'TELEMETRY', label: 'TELEMETRY_SYNC_COMPLETE', icon: Database },
        { id: 'AEGIS', label: 'GOVERNANCE_PROTOCOL_ESTABLISHED', icon: ShieldCheck }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setStep((prev) => {
                if (prev >= steps.length - 1) {
                    clearInterval(timer);
                    setTimeout(() => {
                        navigate(`/incidents/${id}`);
                    }, 800);
                    return prev;
                }
                return prev + 1;
            });
        }, 800);

        return () => clearInterval(timer);
    }, [id, navigate, steps.length]);

    return (
        <div className="fixed inset-0 bg-background z-[100] flex flex-col items-center justify-center p-8 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />

            <div className="max-w-xl w-full space-y-12 relative">
                {/* Enterprise Header */}
                <div className="text-center space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center justify-center gap-4"
                    >
                        <div className="w-12 h-12 border border-white flex items-center justify-center bg-white/5">
                            <Shield className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-black text-white tracking-tight uppercase font-display">
                            Processing <span className="opacity-20">Audit Entry</span>
                        </h1>
                    </motion.div>
                    <p className="text-[9px] font-black text-text-steel tracking-[0.4em] uppercase">
                        Vector Identification: #{id?.slice(-8).toUpperCase()}
                    </p>
                </div>

                {/* Progress Card */}
                <div className="hud-panel p-10 bg-card/40 border-white/5">
                    <div className="space-y-8">
                        {steps.map((s, i) => (
                            <div key={s.id} className="relative">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-5">
                                        <div className={cn(
                                            "w-8 h-8 border flex items-center justify-center transition-all duration-500",
                                            step >= i ? "border-white bg-white/10" : "border-white/5 opacity-20"
                                        )}>
                                            <s.icon className={cn(
                                                "w-4 h-4 transition-all duration-500",
                                                step >= i ? "text-white" : "text-white/20"
                                            )} />
                                        </div>
                                        <div className="space-y-0.5">
                                            <span className={cn(
                                                "text-[7px] font-black tracking-widest uppercase block transition-all duration-500",
                                                step >= i ? "text-text-steel" : "text-white/5"
                                            )}>
                                                Sub_Process_0{i + 1}
                                            </span>
                                            <span className={cn(
                                                "text-[10px] font-black uppercase tracking-widest transition-all duration-500",
                                                step >= i ? "text-white" : "text-white/5"
                                            )}>
                                                {s.label}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        {step === i && (
                                            <div className="w-1 h-1 bg-white animate-pulse" />
                                        )}
                                        <span className={cn(
                                            "text-[9px] font-mono font-bold tracking-tight transition-all duration-500",
                                            step > i ? "text-white/40" : i === step ? "text-white" : "text-white/5"
                                        )}>
                                            {step > i ? 'DONE' : i === step ? 'RUNNING' : 'WAIT'}
                                        </span>
                                    </div>
                                </div>

                                {i < steps.length - 1 && (
                                    <div className="absolute left-4 top-10 w-[1px] h-6 bg-white/5" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Status Bar */}
                <div className="flex justify-between items-center px-4 font-black">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <Activity className="w-3 h-3 text-text-steel" />
                            <span className="text-[8px] text-text-steel uppercase tracking-widest">Latency: 0.1ms</span>
                        </div>
                        <span className="text-[8px] text-text-steel uppercase tracking-widest">Encrypted: Yes</span>
                    </div>
                    <div className="text-[8px] text-white/40 uppercase tracking-widest">
                        Handshake 100% Verified
                    </div>
                </div>
            </div>
        </div>
    );
}
