import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, User, Building, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { BackButton } from '@/components/ui/BackButton';

export function Register() {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', companyId: '', role: 'employee', team: 'general'
    });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const res = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            login(data.token, data.user);
            navigate('/');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-screen w-screen flex flex-col items-center justify-start md:justify-center bg-background relative font-sans overflow-hidden py-10 px-4 overflow-y-auto custom-scrollbar">
            <div className="fixed top-8 left-8 z-50">
                <BackButton label="BACK TO WELCOME" to="/landing" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-xl p-8 md:p-10 hud-panel border-white/5 relative z-10"
            >
                <div className="flex flex-col items-center mb-6">
                    <div className="w-10 h-10 border border-white flex items-center justify-center bg-white/5 mb-4">
                        <Shield className="w-5 h-5 text-white" />
                    </div>
                    <h1 className="text-xl font-black text-white tracking-tight uppercase">Platform Onboarding</h1>
                    <p className="text-[8px] text-text-steel font-black uppercase tracking-[0.4em] mt-1">Personnel Enrollment Protocol</p>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-[9px] font-black uppercase tracking-widest text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[8px] uppercase text-text-steel font-black tracking-widest mb-2">Full Name</label>
                            <div className="relative flex items-center bg-black/40 border border-white/5 focus-within:border-white/20 transition-all">
                                <User className="absolute left-4 w-3.5 h-3.5 text-text-steel" />
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-transparent py-3 pl-12 pr-4 text-white placeholder-white/10 focus:outline-none text-xs font-medium uppercase"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[8px] uppercase text-text-steel font-black tracking-widest mb-2">Work Email</label>
                            <div className="relative flex items-center bg-black/40 border border-white/5 focus-within:border-white/20 transition-all">
                                <Mail className="absolute left-4 w-3.5 h-3.5 text-text-steel" />
                                <input
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-transparent py-3 pl-12 pr-4 text-white placeholder-white/10 focus:outline-none text-xs font-medium"
                                    placeholder="name@company.com"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-[8px] uppercase text-text-steel font-black tracking-widest mb-2">Company Identifier</label>
                        <div className="relative flex items-center bg-black/40 border border-white/5 focus-within:border-white/20 transition-all">
                            <Building className="absolute left-4 w-3.5 h-3.5 text-text-steel" />
                            <input
                                name="companyId"
                                value={formData.companyId}
                                onChange={handleChange}
                                className="w-full bg-transparent py-3 pl-12 pr-4 text-white placeholder-white/10 focus:outline-none text-xs font-medium uppercase"
                                placeholder="Global_Systems_01"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[8px] uppercase text-text-steel font-black tracking-widest mb-2">Assigned Role</label>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleSelectChange}
                                className="w-full bg-black/40 border border-white/5 py-3 px-4 text-white focus:outline-none focus:border-white/20 text-[9px] font-black uppercase tracking-widest appearance-none transition-all"
                            >
                                <option value="employee">Employee</option>
                                <option value="engineer">IT Engineer</option>
                                <option value="manager">Operations Manager</option>
                                <option value="admin">System Admin</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[8px] uppercase text-text-steel font-black tracking-widest mb-2">Department</label>
                            <select
                                name="team"
                                value={formData.team}
                                onChange={handleSelectChange}
                                className="w-full bg-black/40 border border-white/5 py-3 px-4 text-white focus:outline-none focus:border-white/20 text-[9px] font-black uppercase tracking-widest appearance-none transition-all"
                            >
                                <option value="general">General Ops</option>
                                <option value="network">Network & Infra</option>
                                <option value="app">App Reliability</option>
                                <option value="security">Cyber Defense</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-[8px] uppercase text-text-steel font-black tracking-widest mb-2">Choose Password</label>
                        <div className="relative flex items-center bg-black/40 border border-white/5 focus-within:border-white/20 transition-all">
                            <Lock className="absolute left-4 w-3.5 h-3.5 text-text-steel" />
                            <input
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full bg-transparent py-3 pl-12 pr-4 text-white placeholder-white/10 focus:outline-none text-xs font-medium"
                                placeholder="••••••••"
                                required
                                minLength={6}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3.5 bg-white text-black font-black uppercase text-[10px] tracking-widest hover:bg-white/90 disabled:opacity-50 transition-all mt-2"
                    >
                        {isLoading ? 'Creating Record...' : 'Complete Registration'}
                    </button>
                </form>

                <div className="mt-6 text-center text-[9px] font-black uppercase tracking-widest text-text-steel">
                    Already Profiled? <Link to="/login" className="text-white hover:border-b border-white transition-all ml-2">Authorize Session</Link>
                </div>
            </motion.div>
        </div>
    );
}
