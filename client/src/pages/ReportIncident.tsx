import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Upload, ShieldCheck, Send, Info, FileText, X } from 'lucide-react';
import { BackButton } from '@/components/ui/BackButton';
import { useToast } from '@/components/ui/ToastProvider';
import { motion, AnimatePresence } from 'framer-motion';

export function ReportIncident() {
    const { user, token } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const { showToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        service: 'application',
        severity: 'medium',
        urgency: 'routine'
    });

    const [attachments, setAttachments] = useState<{ name: string, size: string }[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const type = params.get('type');
        if (type) {
            let service = 'application';
            let title = '';

            switch (type) {
                case 'application': service = 'application'; title = 'Application Server Failure'; break;
                case 'latency': service = 'network'; title = 'Network Latency Anomaly'; break;
                case 'packet_loss': service = 'network'; title = 'Packet Loss / Drops Detected'; break;
                case 'security': service = 'security'; title = 'Security Threat Detected'; break;
            }

            setFormData(prev => ({ ...prev, service, title }));
        }
    }, [location]);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        // Simulate local processing
        setTimeout(() => {
            setAttachments(prev => [
                ...prev,
                { name: file.name.toUpperCase(), size: `${(file.size / 1024).toFixed(1)} KB` }
            ]);
            setIsUploading(false);
            showToast('ARTIFACT_STAGED', `${file.name} added to diagnostic payload.`, 'info');
        }, 1200);
    };

    const removeAttachment = (index: number) => {
        setAttachments(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const res = await fetch('http://localhost:5000/api/incidents', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...formData,
                    reportedBy: user?.name,
                    aiAnalysis: "Performing initial vector analysis...",
                    aiConfidence: 0,
                    // Note: In a real app we'd upload files to S3/Cloudinary and send URLs here
                    attachments: attachments.map(a => a.name)
                }),
            });

            if (!res.ok) throw new Error('Failed to submit incident');

            const result = await res.json();
            navigate(`/processing/${result._id}`);
        } catch (err) {
            console.error(err);
            showToast('TRANSMISSION_ERROR', 'Failed to synchronize incident with core.', 'critical');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 h-full flex flex-col">
            <header className="flex flex-col gap-4 shrink-0">
                <BackButton to="/report/select" label="BACK TO VECTOR SELECTION" />
                <div className="border-l-2 border-white pl-6">
                    <h1 className="text-3xl font-black text-white tracking-tighter uppercase font-display">Incident Ingress</h1>
                    <p className="text-text-steel text-[10px] font-black uppercase tracking-[0.4em] mt-1">Manual Audit Entry Phase 02</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-2 pb-8">
                <div className="lg:col-span-2 space-y-6">
                    <form onSubmit={handleSubmit} className="hud-panel p-10 space-y-8 bg-card/40 border-white/5 relative">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-text-steel uppercase tracking-[0.3em]">Subject / Fault Identifier</label>
                            <input
                                type="text"
                                required
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="e.g. Server Timeout in Subnet A"
                                className="w-full bg-black/40 border border-white/5 px-5 py-4 text-white placeholder-white/5 font-bold focus:outline-none focus:border-white/20 transition-all text-sm"
                            />
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-text-steel uppercase tracking-[0.3em]">Detailed Evidence Log</label>
                            <textarea
                                rows={8}
                                required
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Describe the symptoms, error codes, and impacted services..."
                                className="w-full bg-black/40 border border-white/5 px-5 py-4 text-white placeholder-white/5 font-medium transition-all resize-none text-sm focus:outline-none focus:border-white/20"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-text-steel uppercase tracking-[0.3em]">Target Vector</label>
                                <select
                                    value={formData.service}
                                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                    className="w-full bg-black/40 border border-white/5 px-5 py-4 text-white font-black uppercase tracking-widest focus:outline-none focus:border-white/20 appearance-none cursor-pointer text-[10px]"
                                >
                                    <option value="network">Network & Infrastructure</option>
                                    <option value="application">App Logic / Services</option>
                                    <option value="database">Data Persistence</option>
                                    <option value="auth">Access & Identity</option>
                                    <option value="security">Security & Threats</option>
                                </select>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-text-steel uppercase tracking-[0.3em]">Operational Priority</label>
                                <select
                                    value={formData.severity}
                                    onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                                    className="w-full bg-black/40 border border-white/5 px-5 py-4 text-white font-black uppercase tracking-widest focus:outline-none focus:border-white/20 appearance-none cursor-pointer text-[10px]"
                                >
                                    <option value="low">L0 - Routine Maintenance</option>
                                    <option value="medium">L1 - Active Investigation</option>
                                    <option value="high">L2 - High Priority Response</option>
                                    <option value="critical">L3 - Critical Mission Impact</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-white text-black font-black py-5 hover:bg-white/90 transition-all flex items-center justify-center space-x-3 disabled:opacity-50 uppercase tracking-widest text-[11px]"
                        >
                            {isLoading ? (
                                <div className="animate-spin h-4 w-4 border-2 border-black/20 border-t-black" />
                            ) : (
                                <>
                                    <Send className="w-4 h-4" />
                                    <span>Transmit Engagement Ticket</span>
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="space-y-6">
                    <div className="hud-panel p-8 space-y-6 bg-card/20 border-white/5">
                        <div className="flex items-center justify-between">
                            <h2 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center">
                                <Upload className="w-4 h-4 mr-3 opacity-40" />
                                Diagnostic Artifacts
                            </h2>
                            <span className="text-[8px] text-text-steel font-black uppercase tracking-widest">{attachments.length} Staged</span>
                        </div>

                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="h-40 border border-dashed border-white/10 flex flex-col items-center justify-center space-y-2 group hover:border-white/20 hover:bg-white/5 transition-all cursor-pointer relative overflow-hidden"
                        >
                            {isUploading && (
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: '100%' }}
                                    className="absolute bottom-0 left-0 h-0.5 bg-white shadow-[0_0_10px_white]"
                                />
                            )}
                            <Upload className={cn("w-5 h-5 text-text-steel group-hover:text-white transition-all", isUploading && "animate-bounce text-white")} />
                            <span className="text-[8px] font-black text-text-steel group-hover:text-white uppercase tracking-widest">
                                {isUploading ? 'SYNCHRONIZING...' : 'Attach Logs / Telemetry'}
                            </span>
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                onChange={handleFileUpload}
                            />
                        </div>

                        <div className="space-y-3">
                            <AnimatePresence>
                                {attachments.map((file, idx) => (
                                    <motion.div
                                        key={file.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="flex items-center justify-between p-3 bg-white/5 border border-white/10 group/item"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <FileText className="w-4 h-4 text-text-steel shrink-0" />
                                            <div className="min-w-0">
                                                <div className="text-[9px] font-black text-white uppercase truncate">{file.name}</div>
                                                <div className="text-[7px] text-text-steel uppercase font-bold tracking-widest">{file.size}</div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); removeAttachment(idx); }}
                                            className="p-1 hover:text-white transition-colors opacity-0 group-hover/item:opacity-100"
                                        >
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="hud-panel p-8 space-y-4 bg-white/[0.02] border-white/5">
                        <div className="flex items-center space-x-3 mb-2">
                            <ShieldCheck className="w-4 h-4 text-white opacity-40" />
                            <h2 className="text-[10px] font-black text-white uppercase tracking-widest">AI Pre-Processor</h2>
                        </div>
                        <p className="text-[10px] font-medium text-text-steel leading-relaxed uppercase tracking-tight">
                            Automated pattern matching and TShark correlation will initiate immediately upon transmission.
                        </p>
                        <div className="flex items-start gap-3 p-3 bg-black/40 border border-white/5">
                            <Info className="w-3 h-3 text-text-steel mt-0.5" />
                            <span className="text-[8px] text-text-steel uppercase font-bold leading-normal">
                                Ensure all sensitive PII is redacted according to Governance Policy v2.1.
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { cn } from '@/lib/utils';
