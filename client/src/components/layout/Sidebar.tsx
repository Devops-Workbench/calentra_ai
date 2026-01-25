import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    ShieldAlert,
    BarChart3,
    Settings,
    Database,
    Server,
    LogOut
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export function Sidebar() {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const fullMenu = [
        { icon: LayoutDashboard, label: 'DASHBOARD', path: '/', roles: ['admin', 'manager', 'engineer', 'employee'], load: 45 },
        { icon: ShieldAlert, label: 'INCIDENTS', path: '/incidents', roles: ['admin', 'manager', 'engineer'], load: 88 },
        { icon: Server, label: 'INFRASTRUCTURE', path: '/infrastructure', roles: ['admin', 'engineer'], load: 12 },
        { icon: BarChart3, label: 'ANALYTICS', path: '/analytics', roles: ['admin', 'manager'], load: 30 },
        { icon: Database, label: 'KNOWLEDGE BASE', path: '/kb', roles: ['admin', 'manager', 'engineer', 'employee'], load: 5 },
        { icon: Settings, label: 'SYSTEM CONFIG', path: '/settings', roles: ['admin'], load: 0 },
    ];

    const filteredMenu = fullMenu.filter(item => item.roles.includes(user?.role || 'employee'));

    return (
        <motion.div
            initial={false}
            animate={{ width: isCollapsed ? '80px' : '300px' }}
            className="flex flex-col h-full bg-sidebar border-r border-white/10 relative z-50 transition-all duration-300 ease-out hud-panel"
        >
            <div className="scan-line" />
            <div className="border-beam" />

            {/* Logo Section */}
            <div className="p-8 flex items-center mb-10">
                <div className="relative group shrink-0">
                    <div className="absolute inset-0 bg-white/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-12 h-12 bg-white flex items-center justify-center border border-white/20 relative z-10">
                        <ShieldAlert className="w-6 h-6 text-black" />
                    </div>
                </div>
                {!isCollapsed && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="ml-5"
                    >
                        <h1 className="font-display font-black text-xl tracking-tighter text-white">CALENTRA<span className="opacity-40">.AI</span></h1>
                        <p className="text-[8px] font-black text-text-steel tracking-[0.4em] mt-1 uppercase">Control Deck v4.0</p>
                    </motion.div>
                )}
            </div>

            {/* Tactical Navigation */}
            <nav className="flex-1 px-4 space-y-3">
                {filteredMenu.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.label}
                            to={item.path}
                            className={cn(
                                "flex items-center px-4 py-3 border border-transparent transition-all duration-300 group relative overflow-hidden",
                                isActive
                                    ? "bg-white/5 border-white/10 text-white"
                                    : "text-text-cool hover:text-white hover:bg-white/5 hover:border-white/5"
                            )}
                        >
                            <item.icon className={cn("w-5 h-5 transition-transform duration-500", isActive ? "scale-110" : "opacity-40 group-hover:opacity-100 group-hover:rotate-12")} />

                            {!isCollapsed && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="ml-5 flex-1 flex flex-col"
                                >
                                    <span className="font-display text-[10px] font-bold tracking-[0.1em]">
                                        {item.label}
                                    </span>
                                    {/* Energy Bar */}
                                    <div className="h-[2px] w-full bg-white/5 mt-2 overflow-hidden relative">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.load}%` }}
                                            className={cn(
                                                "h-full transition-all duration-1000",
                                                isActive ? "bg-white shadow-[0_0_8px_white]" : "bg-text-steel/40"
                                            )}
                                        />
                                    </div>
                                </motion.div>
                            )}

                            {isActive && (
                                <>
                                    <div className="absolute inset-0 bg-white/[0.02] pointer-events-none" />
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute left-0 w-1 h-full bg-white shadow-[0_0_15px_white]"
                                    />
                                </>
                            )}
                        </Link>
                    )
                })}
            </nav>

            {/* System Termination */}
            <div className="p-6 border-t border-white/5">
                <button
                    onClick={logout}
                    className="w-full flex items-center px-4 py-4 text-text-steel hover:text-white hover:bg-white/5 transition-all group border border-transparent hover:border-white/10"
                >
                    <LogOut className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-all group-hover:-translate-x-1" />
                    {!isCollapsed && (
                        <span className="ml-5 font-display text-[10px] font-bold tracking-[0.2em] uppercase">Terminate Access</span>
                    )}
                </button>
            </div>

            {/* HUD Toggle */}
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-4 top-24 w-8 h-8 bg-black border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all z-50 shadow-2xl group"
            >
                {isCollapsed ? <ChevronRight className="w-4 h-4 group-hover:scale-125 transition-transform" /> : <ChevronLeft className="w-4 h-4 group-hover:scale-125 transition-transform" />}
                <div className="absolute inset-[-4px] border border-white/5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
        </motion.div>
    );
}

import { ChevronLeft, ChevronRight } from 'lucide-react';

