import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/ToastProvider';
import { Shield, Clock, Zap, Plus, Trash2, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BackButton } from '@/components/ui/BackButton';
import { PageLoader } from '@/components/layout/PageLoader';

interface SLAPolicy {
    severity: 'critical' | 'high' | 'medium' | 'low';
    responseTime: number;
    resolutionTime: number;
}

interface AutoResolutionRule {
    category: string;
    enabled: boolean;
}

export function CompanySetup() {
    const { token } = useAuth();
    const { showToast } = useToast();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [companyName, setCompanyName] = useState('');
    const [departments, setDepartments] = useState<string[]>([]);
    const [newDept, setNewDept] = useState('');
    const [slaPolicies, setSlaPolicies] = useState<SLAPolicy[]>([]);
    const [autoResolutionRules, setAutoResolutionRules] = useState<AutoResolutionRule[]>([]);
    const [newCategory, setNewCategory] = useState('');

    useEffect(() => {
        fetch('http://localhost:5000/api/company', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => {
                setCompanyName(data.name || '');
                setDepartments(data.departments || []);
                setSlaPolicies(data.slaPolicies || [
                    { severity: 'critical', responseTime: 15, resolutionTime: 60 },
                    { severity: 'high', responseTime: 30, resolutionTime: 240 },
                    { severity: 'medium', responseTime: 60, resolutionTime: 480 },
                    { severity: 'low', responseTime: 120, resolutionTime: 1440 }
                ]);
                setAutoResolutionRules(data.autoResolutionRules || []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [token]);

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await fetch('http://localhost:5000/api/company', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: companyName,
                    departments,
                    slaPolicies,
                    autoResolutionRules
                })
            });
            if (res.ok) {
                showToast('SYSTEM_CONFIG_UPDATED', 'Global governance parameters have been synchronized.', 'success');
            }
        } catch (err) {
            console.error(err);
            showToast('SYNC_FAILURE', 'Failed to update system parameters.', 'critical');
        } finally {
            setSaving(false);
        }
    };

    const addDepartment = () => {
        if (newDept && !departments.includes(newDept)) {
            setDepartments([...departments, newDept]);
            setNewDept('');
        }
    };

    const removeDepartment = (dept: string) => {
        setDepartments(departments.filter(d => d !== dept));
    };

    const updateSLA = (index: number, field: keyof SLAPolicy, value: number) => {
        const updated = [...slaPolicies];
        updated[index] = { ...updated[index], [field]: value };
        setSlaPolicies(updated);
    };

    const addAutoRule = () => {
        if (newCategory && !autoResolutionRules.find(r => r.category === newCategory)) {
            setAutoResolutionRules([...autoResolutionRules, { category: newCategory, enabled: true }]);
            setNewCategory('');
        }
    };

    const toggleRule = (index: number) => {
        const updated = [...autoResolutionRules];
        updated[index].enabled = !updated[index].enabled;
        setAutoResolutionRules(updated);
    };

    if (loading) return <PageLoader />;

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
            <header className="flex flex-col gap-6">
                <BackButton label="BACK TO COMMAND" to="/dashboard/admin" />
                <div className="flex justify-between items-end border-l-4 border-white pl-8 py-2">
                    <div>
                        <h1 className="text-5xl font-display font-black text-white tracking-tighter uppercase italic">
                            System <span className="opacity-20 text-text-steel not-italic">GOVERNANCE</span>
                        </h1>
                        <p className="text-[10px] font-display font-black text-text-steel tracking-[0.4em] uppercase mt-2">Operational Parameters & SLA Framework</p>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="bg-white text-black px-10 py-4 font-display text-[10px] font-black tracking-[0.3em] hover:bg-white/90 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] uppercase flex items-center gap-3 disabled:opacity-50"
                    >
                        {saving ? <Zap className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        {saving ? 'SYNCHRONIZING...' : 'COMMIT CHANGES'}
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-8">
                    <div className="hud-panel p-8 border border-white/10 relative overflow-hidden group">
                        <div className="scan-line opacity-20" />
                        <h3 className="text-[11px] font-display font-black text-white uppercase tracking-[0.4em] mb-8 flex items-center">
                            <Shield className="w-5 h-5 mr-4 text-white opacity-40" />
                            Organization Identity
                        </h3>
                        <div className="space-y-6">
                            <div>
                                <label className="text-[9px] text-text-steel uppercase font-black tracking-[0.3em] block mb-3">Enterprise Designation</label>
                                <input
                                    type="text"
                                    value={companyName}
                                    onChange={(e) => setCompanyName(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 p-4 text-white font-display text-sm tracking-widest focus:border-white/40 outline-none transition-all"
                                    placeholder="Enter Company Name..."
                                />
                            </div>
                            <div>
                                <label className="text-[9px] text-text-steel uppercase font-black tracking-[0.3em] block mb-3">Operational Units (Departments)</label>
                                <div className="flex gap-2 mb-4">
                                    <input
                                        type="text"
                                        value={newDept}
                                        onChange={(e) => setNewDept(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && addDepartment()}
                                        className="flex-1 bg-white/5 border border-white/10 p-3 text-white font-display text-xs tracking-widest focus:border-white/40 outline-none transition-all"
                                        placeholder="Add Department..."
                                    />
                                    <button
                                        onClick={addDepartment}
                                        className="bg-white/10 hover:bg-white/20 text-white p-3 transition-all"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {departments.map(dept => (
                                        <div key={dept} className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 group/dept">
                                            <span className="text-[10px] font-display font-black text-white uppercase tracking-widest">{dept}</span>
                                            <button
                                                onClick={() => removeDepartment(dept)}
                                                className="opacity-0 group-hover/dept:opacity-100 text-white/40 hover:text-white transition-all"
                                            >
                                                <Trash2 className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="hud-panel p-8 border border-white/10 relative overflow-hidden group">
                        <div className="scan-line opacity-20" />
                        <h3 className="text-[11px] font-display font-black text-white uppercase tracking-[0.4em] mb-8 flex items-center">
                            <Zap className="w-5 h-5 mr-4 text-white opacity-40" />
                            Autonomous Auto-Resolution
                        </h3>
                        <p className="text-[9px] text-text-steel font-bold uppercase tracking-widest mb-6 italic opacity-60">
                            Define categories eligible for AI-driven automated remediation.
                        </p>
                        <div className="space-y-4">
                            <div className="flex gap-2 mb-6">
                                <input
                                    type="text"
                                    value={newCategory}
                                    onChange={(e) => setNewCategory(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && addAutoRule()}
                                    className="flex-1 bg-white/5 border border-white/10 p-3 text-white font-display text-xs tracking-widest focus:border-white/40 outline-none transition-all"
                                    placeholder="Incident Category (e.g. Password Reset)..."
                                />
                                <button
                                    onClick={addAutoRule}
                                    className="bg-white/10 hover:bg-white/20 text-white p-3 transition-all"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="grid grid-cols-1 gap-3">
                                {autoResolutionRules.map((rule, idx) => (
                                    <div key={idx} className="flex justify-between items-center p-4 bg-white/5 border border-white/5">
                                        <span className="text-[10px] font-display font-black text-white uppercase tracking-[0.2em]">{rule.category}</span>
                                        <button
                                            onClick={() => toggleRule(idx)}
                                            className={cn(
                                                "px-4 py-1 text-[8px] font-black uppercase tracking-widest border transition-all",
                                                rule.enabled ? "bg-white text-black border-white" : "text-white/40 border-white/10 hover:text-white"
                                            )}
                                        >
                                            {rule.enabled ? 'ACTIVE' : 'DISABLED'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hud-panel p-8 border border-white/10 relative overflow-hidden group">
                    <div className="scan-line opacity-20" />
                    <h3 className="text-[11px] font-display font-black text-white uppercase tracking-[0.4em] mb-10 flex items-center">
                        <Clock className="w-5 h-5 mr-4 text-white opacity-40" />
                        SLA Enforcement Matrix
                    </h3>
                    <div className="space-y-12">
                        {slaPolicies.map((policy, idx) => (
                            <div key={policy.severity} className="space-y-6 pb-10 border-b border-white/10 last:border-0 last:pb-0">
                                <div className="flex justify-between items-center">
                                    <span className={cn(
                                        "px-3 py-1 text-[9px] font-black uppercase tracking-[0.3em] border",
                                        policy.severity === 'critical' ? "bg-white text-black border-white" : "text-white border-white/20"
                                    )}>
                                        {policy.severity} THREAT
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-[9px] text-text-steel uppercase font-black tracking-[0.3em] block">Target Response (m)</label>
                                        <input
                                            type="number"
                                            value={policy.responseTime}
                                            onChange={(e) => updateSLA(idx, 'responseTime', parseInt(e.target.value))}
                                            className="w-full bg-white/5 border border-white/10 p-3 text-white font-mono text-xl focus:border-white/40"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[9px] text-text-steel uppercase font-black tracking-[0.3em] block">Target Resolution (m)</label>
                                        <input
                                            type="number"
                                            value={policy.resolutionTime}
                                            onChange={(e) => updateSLA(idx, 'resolutionTime', parseInt(e.target.value))}
                                            className="w-full bg-white/5 border border-white/10 p-3 text-white font-mono text-xl focus:border-white/40"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
