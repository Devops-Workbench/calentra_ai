import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { BackButton } from '@/components/ui/BackButton';

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const res = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            login(data.token, data.user);
            navigate('/');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-background relative font-sans overflow-hidden py-4 px-4">
            <div className="absolute top-8 left-8 z-50">
                <BackButton label="BACK TO WELCOME" to="/landing" />
            </div>
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-lg p-10 md:p-12 hud-panel border-white/5"
            >
                <div className="flex flex-col items-center mb-10">
                    <div className="w-12 h-12 border border-white flex items-center justify-center bg-white/5 mb-6">
                        <Shield className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-2xl font-black text-white tracking-tight uppercase">Calentra Access</h1>
                    <p className="text-[10px] text-text-steel font-black uppercase tracking-[0.4em] mt-2">Enterprise Governance Portal</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-black uppercase tracking-widest text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-[9px] uppercase text-text-steel font-black tracking-widest mb-3">Work Email</label>
                        <div className="relative flex items-center bg-black/40 border border-white/5 focus-within:border-white/20 transition-all">
                            <Mail className="absolute left-4 w-4 h-4 text-text-steel" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-transparent py-4 pl-12 pr-4 text-white placeholder-white/10 focus:outline-none text-sm font-medium"
                                placeholder="name@company.com"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-[9px] uppercase text-text-steel font-black tracking-widest mb-3">Password</label>
                        <div className="relative flex items-center bg-black/40 border border-white/5 focus-within:border-white/20 transition-all">
                            <Lock className="absolute left-4 w-4 h-4 text-text-steel" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-transparent py-4 pl-12 pr-4 text-white placeholder-white/10 focus:outline-none text-sm font-medium"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 bg-white text-black font-black uppercase text-[10px] tracking-widest hover:bg-white/90 disabled:opacity-50 transition-all"
                    >
                        {isLoading ? 'Authenticating...' : 'Authorize Login'}
                    </button>
                </form>

                <div className="mt-8 text-center text-[10px] font-black uppercase tracking-widest text-text-steel">
                    New Operator? <Link to="/register" className="text-white hover:border-b border-white transition-all ml-2">Register Core ID</Link>
                </div>
            </motion.div>

            <div className="fixed bottom-8 text-[8px] font-black text-text-steel uppercase tracking-[0.5em] opacity-10">SECURE_TUNNEL_ESTABLISHED</div>
        </div>
    );
}
