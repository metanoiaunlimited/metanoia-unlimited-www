import type { Config } from 'tailwindcss';

const config: Config = {
    content: ['./src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                mu: {
                    dark: '#0a0e27',
                    darker: '#050816',
                    deepest: '#020410',
                    purple: '#6D28D9',
                    violet: '#7C3AED',
                    cyan: '#06B6D4',
                    green: '#22C55E',
                    gold: '#F59E0B',
                    amber: '#ffd700',
                },
            },
            fontFamily: {
                display: ['var(--font-display)', 'system-ui', 'sans-serif'],
                body: ['var(--font-body)', 'system-ui', 'sans-serif'],
            },
            animation: {
                'glow': 'glow 3s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'shimmer': 'shimmer 2s linear infinite',
                'fade-up': 'fadeUp 0.8s ease-out forwards',
            },
            keyframes: {
                glow: {
                    '0%, 100%': { textShadow: '0 0 20px rgba(255,215,0,0.8)' },
                    '50%': { textShadow: '0 0 40px rgba(255,215,0,1), 0 0 80px rgba(255,215,0,0.4)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
            backgroundImage: {
                'cosmic-gradient': 'linear-gradient(180deg, #020410 0%, #050816 8%, #080c20 20%, #0a0e27 35%, #0d1230 50%, #0a0e27 65%, #080c20 80%, #050816 92%, #020410 100%)',
            },
        },
    },
    plugins: [],
};

export default config;
