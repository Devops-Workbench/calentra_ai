import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, CheckCircle2, Zap, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type ToastType = 'success' | 'critical' | 'info' | 'warning';

interface Toast {
    id: string;
    title: string;
    message: string;
    type: ToastType;
}

interface ToastContextType {
    showToast: (title: string, message: string, type: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = useCallback((title: string, message: string, type: ToastType) => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts((prev) => [...prev, { id, title, message, type }]);
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 5000);
    }, []);

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="fixed top-8 right-8 z-[200] space-y-4 w-96 pointer-events-none">
                <AnimatePresence>
                    {toasts.map((toast) => (
                        <motion.div
                            key={toast.id}
                            initial={{ opacity: 0, x: 50, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 20, scale: 0.95 }}
                            className="pointer-events-auto"
                        >
                            <div className={cn(
                                "hud-panel p-6 border-l-4 relative overflow-hidden bg-black/80 backdrop-blur-xl",
                                toast.type === 'critical' ? "border-l-white border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.1)]" :
                                    toast.type === 'success' ? "border-l-emerald-500 border-white/10" :
                                        "border-l-white/40 border-white/10"
                            )}>
                                <div className="scan-line opacity-20" />
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start space-x-4">
                                        <div className={cn(
                                            "w-10 h-10 border flex items-center justify-center",
                                            toast.type === 'critical' ? "border-white bg-white/10" : "border-white/10 bg-white/5"
                                        )}>
                                            {toast.type === 'critical' ? <ShieldAlert className="w-5 h-5 text-white animate-pulse" /> :
                                                toast.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> :
                                                    toast.type === 'warning' ? <Zap className="w-5 h-5 text-amber-400" /> :
                                                        <Info className="w-5 h-5 text-white/60" />}
                                        </div>
                                        <div className="space-y-1">
                                            <h4 className="text-[10px] font-display font-black text-white uppercase tracking-[0.2em]">
                                                {toast.title}
                                            </h4>
                                            <p className="text-[11px] font-bold text-text-steel uppercase tracking-tight leading-relaxed">
                                                {toast.message}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => removeToast(toast.id)}
                                        className="text-text-steel hover:text-white transition-colors p-1"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="absolute top-0 right-0 p-1">
                                    <div className="text-[6px] font-mono text-white/10 uppercase tracking-widest">TR_ID_{toast.id.toUpperCase()}</div>
                                </div>
                                {toast.type === 'critical' && (
                                    <div className="absolute bottom-0 left-0 h-[1px] bg-white animate-progress" style={{ width: '100%' }} />
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
}
