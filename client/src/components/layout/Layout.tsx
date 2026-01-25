import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { LiveBackground } from './LiveBackground';

export function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-screen w-screen flex bg-background text-text-normal font-sans selection:bg-white/20 overflow-hidden relative">
            <LiveBackground />
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.015] to-transparent pointer-events-none fixed z-0" />

            {/* Sidebar Sticky Wrapper */}
            <div className="h-full shrink-0 z-50">
                <Sidebar />
            </div>

            <div className="flex-1 flex flex-col relative z-10 min-w-0 h-full overflow-hidden">
                <Topbar />
                <main className="flex-1 p-6 relative overflow-y-auto custom-scrollbar">
                    <div className="max-w-[1600px] mx-auto h-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
