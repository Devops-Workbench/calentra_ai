/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0B0F1A',
                surface: '#111827',
                card: '#0F172A',
                glass: 'rgba(255, 255, 255, 0.03)',
                primary: {
                    DEFAULT: '#3B82F6',
                    foreground: '#FFFFFF',
                },
                secondary: '#111827', // Matching surface for now, logic might vary
                accent: {
                    cyan: '#22D3EE',
                    violet: '#8B5CF6',
                },
                success: '#22C55E',
                warning: '#F59E0B',
                critical: '#EF4444',
            },
            fontFamily: {
                sans: ['"Chakra Petch"', 'sans-serif'],
                display: ['Orbitron', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            },
            boxShadow: {
                'neon-blue': '0 0 10px rgba(59, 130, 246, 0.5)',
                'neon-cyan': '0 0 10px rgba(34, 211, 238, 0.5)',
            }
        },
    },
    plugins: [],
}
