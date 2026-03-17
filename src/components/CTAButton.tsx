'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

interface CTAButtonProps {
    href: string;
    label: string;
    variant?: 'primary' | 'secondary' | 'gold';
    external?: boolean;
    className?: string;
}

export function CTAButton({ href, label, variant = 'primary', external, className = '' }: CTAButtonProps) {
    const base = 'inline-flex items-center justify-center px-8 py-4 rounded-xl font-display text-sm font-bold tracking-wider transition-all duration-300 cursor-pointer';

    const variants = {
        primary: `${base} bg-gradient-to-r from-mu-cyan to-mu-purple text-white border-2 border-mu-amber/30 hover:shadow-[0_0_35px_rgba(6,182,212,0.4)] hover:scale-105`,
        secondary: `${base} bg-mu-amber/10 text-mu-amber border-2 border-mu-amber hover:bg-mu-amber/20 hover:shadow-[0_0_25px_rgba(255,215,0,0.3)] hover:scale-105`,
        gold: `${base} bg-gradient-to-r from-yellow-600 to-amber-500 text-black border-2 border-mu-amber hover:shadow-[0_0_40px_rgba(255,215,0,0.5)] hover:scale-105`,
    };

    const inner = (
        <motion.span
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className={`${variants[variant]} ${className}`}
        >
            {label}
        </motion.span>
    );

    if (external) {
        return <a href={href} target="_blank" rel="noopener noreferrer">{inner}</a>;
    }
    return <Link href={href}>{inner}</Link>;
}
