import { useParams } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { BrainCircuit, Activity, AlertTriangle, ShieldCheck, Database, ChevronDown, ChevronUp, Terminal, Wifi, Upload, FileText, X } from 'lucide-react';
import { useToast } from '@/components/ui/ToastProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { BackButton } from '@/components/ui/BackButton';
import { PageLoader } from '@/components/layout/PageLoader';

export function IncidentDetail() {
    const { id } = useParams();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [incident, setIncident] = useState<any>(null);
    const [timeLeft, setTimeLeft] = useState<string>('00:00:00');
    const [loading, setLoading] = useState(true);
    const [isResolving, setIsResolving] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [expandedAI, setExpandedAI] = useState(false);
    const [tsharkLogs, setTsharkLogs] = useState<string[]>([]);
    const [artifacts, setArtifacts] = useState<{ name: string, size: string, date: string }[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { token, user } = useAuth();
    const { showToast } = useToast();

    useEffect(() => {
        fetch(`http://localhost:5000/api/incidents/${id}`)
            .then(res => res.json())
            .then(data => {
                setIncident(data);
                setLoading(false);
                // Mock artifacts
                setArtifacts([
                    { name: 'NETWORK_DUMP.PCAP', size: '2.4 MB', date: '2024-03-20' },
                    { name: 'SYS_LOG_ENTRY.TXT', size: '45 KB', date: '2024-03-21' }
                ]);
                if (data.severity === 'critical' && data.status !== 'resolved' && data.status !== 'closed') {
                    showToast('CRITICAL_THREAT_DETECTED', 'High-priority incident requires immediate tactical intervention.', 'critical');
                }
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    useEffect(() => {
        if (!incident?.slaDeadline || incident.status === 'resolved' || incident.status === 'closed') return;

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const deadline = new Date(incident.slaDeadline).getTime();
            const diff = deadline - now;

            if (diff <= 0) {
                setTimeLeft('BREACHED');
                clearInterval(timer);
                return;
            }

            const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((diff % (1000 * 60)) / 1000);

            setTimeLeft(
                `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
            );
        }, 1000);

        return () => clearInterval(timer);
    }, [incident]);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        // Simulate upload
        setTimeout(() => {
            const newArtifact = {
                name: file.name.toUpperCase(),
                size: `${(file.size / 1024).toFixed(1)} KB`,
                date: new Date().toISOString().split('T')[0]
            };
            setArtifacts(prev => [newArtifact, ...prev]);
            setIsUploading(false);
            showToast('ARTIFACT_UPLOADED', `File ${file.name} integrated into audit cache.`, 'success');
        }, 1500);
    };

    const removeArtifact = (index: number) => {
        setArtifacts(prev => prev.filter((_, i) => i !== index));
        showToast('ARTIFACT_REMOVED', 'File purged from encrypted cache.', 'info');
    };

    const handleResolve = async () => {
        setIsResolving(true);
        try {
            const res = await fetch(`http://localhost:5000/api/incidents/${id}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: 'pending_verification' })
            });
            if (res.ok) {
                const updated = await res.json();
                setIncident(updated);
                showToast('SYSTEM_UPDATE: RESOLUTION_PENDING', 'Incident fix applied. Awaiting AI system validation.', 'info');
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsResolving(false);
        }
    };

    const handleVerify = async () => {
        setIsVerifying(true);
        try {
            const res = await fetch(`http://localhost:5000/api/incidents/${id}/verify`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            if (res.ok) {
                const updated = await res.json();
                setIncident(updated);
                if (updated.verificationStatus === 'verified') {
                    showToast('VERIFICATION_COMPLETE', 'AI validation successful. System state: NOMINAL.', 'success');
                } else {
                    showToast('VERIFICATION_FAILED', 'AI probe failed to reach service. Manual review required.', 'critical');
                }
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsVerifying(false);
        }
    };

    const handleClose = async () => {
        setIsClosing(true);
        try {
            const res = await fetch(`http://localhost:5000/api/incidents/${id}/close`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            if (res.ok) {
                const updated = await res.json();
                setIncident(updated);
                showToast('AUDIT_SEALED', 'Manager review complete. Incident archived.', 'success');
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsClosing(false);
        }
    };

    const handleAnalyze = async () => {
        setIsAnalyzing(true);
        setTsharkLogs(['INIT_PROBE: Spawning Tshark process...', 'FILTER_TARGET: TCP retransmissions & RTT spikes']);
        try {
            const res = await fetch(`http://localhost:5000/api/incidents/${id}/analyze-network`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            if (res.ok) {
                const data = await res.json();
                setTsharkLogs(data.results);
                setIncident(data.incident);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsAnalyzing(false);
        }
    };

    if (loading) return <PageLoader />;
    if (!incident) return <div className="text-center py-20 text-text-steel text-xl font-black uppercase tracking-widest">Incident not found.</div>;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 overflow-hidden h-full flex flex-col">
            {/* Professional Header */}
            <header className="flex flex-col gap-4 shrink-0">
                <BackButton label="BACK TO INCIDENT QUEUE" to="/incidents" />
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-l-2 border-white pl-6 py-1">
                    <div>
                        <div className="flex items-center gap-4 mb-1">
                            <h1 className="text-3xl font-black text-white tracking-tighter uppercase font-display">
                                Incident <span className="opacity-20">Audit</span>
                            </h1>
                            <div className={cn(
                                "px-2 py-0.5 text-[8px] font-black uppercase border tracking-widest",
                                incident.severity === 'critical' ? "bg-white text-black border-white" : "text-white border-white/20 bg-white/5"
                            )}>
                                {incident.severity}
                            </div>
                        </div>
                        <div className="flex items-center space-x-4 opacity-60">
                            <span className="text-[10px] font-mono font-bold text-text-steel tracking-widest uppercase">#{incident._id.slice(-8).toUpperCase()}</span>
                            <div className="h-0.5 w-0.5 bg-white/40 rounded-full" />
                            <span className="text-[10px] font-bold text-white uppercase tracking-wider">{incident.title}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-8">
                        <div className="flex flex-col items-end">
                            <span className="text-[8px] text-text-steel uppercase font-black tracking-widest mb-1">
                                {incident.status === 'closed' || incident.status === 'resolved' ? 'COMPLETED_ON' : 'SLA_REMAINING'}
                            </span>
                            <span className={cn(
                                "text-2xl font-black tracking-tighter",
                                timeLeft === 'BREACHED' ? "text-red-500" : "text-white"
                            )}>
                                {incident.status === 'closed' || incident.status === 'resolved' ? 'SUCCESS' : timeLeft}
                            </span>
                        </div>

                        {(user?.role === 'engineer' || user?.role === 'admin') && incident.status !== 'resolved' && incident.status !== 'closed' && (
                            <button
                                onClick={incident.status === 'pending_verification' ? handleVerify : handleResolve}
                                disabled={isResolving || isVerifying}
                                className="bg-white text-black px-8 py-3 font-black text-[9px] tracking-widest hover:bg-white/90 transition-all uppercase disabled:opacity-50"
                            >
                                {isResolving || isVerifying ? 'PROCESSING...' :
                                    incident.status === 'pending_verification' ? 'RUN AI VERIFICATION' : 'MARK RESOLVED'}
                            </button>
                        )}

                        {(user?.role === 'manager' || user?.role === 'admin') && incident.status === 'resolved' && (
                            <button
                                onClick={handleClose}
                                disabled={isClosing}
                                className="bg-white text-black px-8 py-3 font-black text-[9px] tracking-widest hover:bg-white/90 transition-all uppercase disabled:opacity-50"
                            >
                                {isClosing ? 'SEALING...' : 'CLOSE AUDIT'}
                            </button>
                        )}
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-2 pb-8">
                {/* Main Insight & Actions */}
                <div className="lg:col-span-2 space-y-6">

                    {/* AI Intelligence Panel */}
                    <div className="hud-panel p-8 space-y-8 bg-card/40">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-white/5 border border-white/10">
                                    <BrainCircuit className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">AEGIS Intelligence Response</h3>
                                    <p className="text-[8px] text-text-steel uppercase tracking-widest font-bold">Autonomous RCA v4.0</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="text-[8px] text-text-steel font-black uppercase tracking-widest block mb-1">AI CONFIDENCE</span>
                                <span className="text-xl font-black text-white">{incident.aiConfidence}%</span>
                            </div>
                        </div>

                        <div>
                            <p className="text-lg font-bold text-white leading-tight">
                                "{incident.aiAnalysis}"
                            </p>
                        </div>

                        {/* Expandable AI Reasoning */}
                        <div className="border border-white/5 bg-black/20">
                            <button
                                onClick={() => setExpandedAI(!expandedAI)}
                                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                            >
                                <span className="text-[9px] font-black text-text-steel uppercase tracking-widest">AI Reasoning Traces</span>
                                {expandedAI ? <ChevronUp className="w-4 h-4 text-text-steel" /> : <ChevronDown className="w-4 h-4 text-text-steel" />}
                            </button>

                            <AnimatePresence>
                                {expandedAI && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-4 pt-0 space-y-4 border-t border-white/5 text-[10px] font-medium text-text-normal">
                                            <div className="ai-panel">
                                                <span className="text-text-steel uppercase text-[8px] block mb-1">Keyword Extraction</span>
                                                "server", "unresponsive", "timeout", "latency"
                                            </div>
                                            <div className="ai-panel">
                                                <span className="text-text-steel uppercase text-[8px] block mb-1">Vector Classification</span>
                                                System identified high correlation with {incident.service?.toUpperCase()} stack patterns.
                                            </div>
                                            <div className="ai-panel">
                                                <span className="text-text-steel uppercase text-[8px] block mb-1">Severity Prediction</span>
                                                {incident.severity?.toUpperCase()} - Based on service impact and user volume.
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="bg-white/[0.03] border border-white/10 p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <Activity className="w-4 h-4 text-white opacity-40" />
                                <h4 className="text-[9px] font-black text-white uppercase tracking-widest">Prescribed Resolution</h4>
                            </div>
                            <div className="bg-black/40 border-l-2 border-white p-4 font-mono text-[11px] text-text-normal leading-relaxed mb-6">
                                {incident.suggestedFix}
                            </div>
                            <div className="flex gap-4">
                                <button
                                    onClick={handleResolve}
                                    disabled={isResolving || incident.status !== 'open'}
                                    className="bg-white text-black px-6 py-2.5 font-black text-[9px] uppercase tracking-widest disabled:opacity-30"
                                >
                                    {isResolving ? 'PROCESSING...' : 'APPLY FIX'}
                                </button>
                                <button className="border border-white/10 text-white px-6 py-2.5 font-black text-[9px] uppercase tracking-widest hover:bg-white/5 transition-all">
                                    VIEW KNOWLEDGE BASE
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Network Diagnostics Section */}
                    {(incident.service === 'network' || incident.severity === 'critical') && (
                        <div className="hud-panel p-8 space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-[10px] font-black text-white flex items-center uppercase tracking-widest">
                                    <Wifi className="w-4 h-4 mr-3 opacity-40" />
                                    Network Ingress Diagnostics
                                </h3>
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-white animate-pulse" />
                                    <span className="text-[8px] text-white font-black uppercase tracking-widest">Live Trace Active</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    {[
                                        { label: 'Packet Fragmentation', value: '12.4%', status: 'WARN' },
                                        { label: 'TCP Handshake Result', value: 'SYN-ACK_FAIL', status: 'ERR' },
                                        { label: 'Packet Loss %', value: '0.04%', status: 'NOMINAL' }
                                    ].map((metric, i) => (
                                        <div key={i} className="flex justify-between items-center bg-black/20 p-3 border border-white/5">
                                            <span className="text-[9px] font-bold text-text-steel uppercase tracking-tight">{metric.label}</span>
                                            <span className={cn(
                                                "text-[9px] font-black uppercase tracking-widest",
                                                metric.status === 'ERR' ? 'text-red-500' :
                                                    metric.status === 'WARN' ? 'text-amber-500' : 'text-white'
                                            )}>{metric.value}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-black/60 p-4 border border-white/5 relative overflow-hidden group">
                                    <div className="flex items-center gap-2 mb-3 opacity-40">
                                        <Terminal className="w-3 h-3 text-white" />
                                        <span className="text-[8px] font-black uppercase tracking-widest">TShark CLI Summary</span>
                                    </div>
                                    <div className="space-y-2 h-24 overflow-y-auto custom-scrollbar font-mono text-[9px] text-text-steel">
                                        {tsharkLogs.length > 0 ? tsharkLogs.map((log, i) => (
                                            <div key={i} className="flex gap-2">
                                                <span className="text-white/20">[{new Date().toLocaleTimeString()}]</span>
                                                <span className={cn(log.includes('fail') || log.includes('drop') ? 'text-white' : '')}>{log}</span>
                                            </div>
                                        )) : (
                                            <>
                                                <div className="flex gap-2 opacity-50"><span className="text-white/20">[09:42:12]</span> [TRACE] Interface eth0 active</div>
                                                <div className="flex gap-2"><span className="text-white/20">[09:42:15]</span> <span className="text-white animate-pulse">INIT_PROBE: MONITORING...</span></div>
                                            </>
                                        )}
                                    </div>
                                    <button
                                        onClick={handleAnalyze}
                                        disabled={isAnalyzing}
                                        className="w-full mt-4 py-2 border border-white/10 text-[8px] font-black uppercase tracking-widest hover:bg-white/5 transition-all disabled:opacity-30"
                                    >
                                        {isAnalyzing ? 'PROBING...' : 'TRIGGER DIAGNOSTIC PROBE'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <div className="hud-panel p-6 space-y-6">
                        <h3 className="text-[9px] font-black text-text-steel uppercase tracking-widest border-b border-white/5 pb-4">Incident Architecture</h3>

                        <div className="space-y-6">
                            <div>
                                <label className="text-[8px] text-text-steel uppercase font-black tracking-widest block mb-2">Affected Service</label>
                                <div className="text-sm font-black text-white uppercase tracking-tight flex items-center gap-2">
                                    <Database className="w-4 h-4 opacity-40" />
                                    {incident.service || 'Operational Core'}
                                </div>
                            </div>
                            <div>
                                <label className="text-[8px] text-text-steel uppercase font-black tracking-widest block mb-1">Status Lifecycle</label>
                                <div className="flex items-center gap-2 mt-2">
                                    {['new', 'assigned', 'resolved', 'closed'].map((step, i) => (
                                        <div key={step} className="flex-1 flex flex-col items-center gap-2">
                                            <div className={cn(
                                                "h-1 w-full",
                                                incident.status === step || (i < 2 && incident.status !== 'new') ? "bg-white" : "bg-white/10"
                                            )} />
                                            <span className="text-[6px] font-black uppercase tracking-tighter opacity-40">{step}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="hud-panel p-6 bg-white/[0.02] border border-dashed border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <FileText className="w-4 h-4 text-white opacity-40" />
                                <h4 className="text-[9px] font-black text-white uppercase tracking-widest">Evidence Artifacts</h4>
                            </div>
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isUploading}
                                className="text-[7px] font-black text-white px-2 py-1 border border-white/20 hover:bg-white/10 transition-all uppercase"
                            >
                                {isUploading ? '...' : '+'}
                            </button>
                            <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
                        </div>
                        <div className="space-y-3 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                            {artifacts.map((file, idx) => (
                                <div key={idx} className="flex items-center justify-between p-2 bg-black/40 border border-white/5 group/file">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <FileText className="w-3 h-3 text-text-steel shrink-0" />
                                        <span className="text-[8px] font-black text-white uppercase truncate">{file.name}</span>
                                    </div>
                                    <button onClick={() => removeArtifact(idx)} className="opacity-0 group-hover/file:opacity-100"><X className="w-2.5 h-2.5 text-text-steel hover:text-white" /></button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hud-panel p-6 bg-white/[0.02] border border-dashed border-white/10">
                        <div className="flex items-center gap-3 mb-4">
                            <ShieldCheck className="w-4 h-4 text-white opacity-40" />
                            <h4 className="text-[9px] font-black text-white uppercase tracking-widest">Audit Ownership</h4>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-black text-xs">
                                {incident.assignedTo?.charAt(0) || 'U'}
                            </div>
                            <div>
                                <div className="text-[10px] font-black text-white uppercase tracking-widest">{incident.assignedTo || 'Unassigned'}</div>
                                <div className="text-[8px] text-text-steel uppercase font-bold tracking-widest mt-1">Primary Audit Lead</div>
                            </div>
                        </div>
                    </div>

                    <div className="hud-panel p-6 border-amber-500/20 bg-amber-500/[0.02]">
                        <div className="flex items-center gap-3 mb-4">
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                            <h4 className="text-[9px] font-black text-amber-500 uppercase tracking-widest">Anomaly Insight</h4>
                        </div>
                        <p className="text-[9px] font-medium text-text-steel leading-relaxed uppercase">
                            Pattern matches 88% correlation with <span className="text-white font-bold">AUDIT_#X8102</span> reported 3 days ago. Recommended root cause analysis on subnet 10.0.x.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
