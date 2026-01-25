import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface BackButtonProps {
    to?: string; // Optional custom path, defaults to -1 (history back)
    label?: string; // Optional custom label
    className?: string; // Optional extra classes
}

export function BackButton({ to, label = "RETURN", className = "" }: BackButtonProps) {
    const navigate = useNavigate();

    const handleNavigation = () => {
        if (to) {
            navigate(to);
        } else {
            navigate(-1);
        }
    };

    return (
        <motion.button
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNavigation}
            className={`flex items-center space-x-2 text-text-steel hover:text-white transition-colors group mb-6 ${className}`}
        >
            <div className="p-1 border border-white/10 group-hover:border-white/40 bg-black/40 transition-colors">
                <ChevronLeft className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">{label}</span>
        </motion.button>
    );
}
