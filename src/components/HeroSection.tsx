'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface HeroSectionProps {
    headline: string;
    subheadline: string;
    children?: ReactNode;
    backgroundImage?: string;
}

export function HeroSection({ headline, subheadline, children, backgroundImage }: HeroSectionProps) {
    return (
        <section className="relative min-h-screen flex items-center justify-center text-center px-4 sm:px-6 pt-20 overflow-hidden">
            {/* Background image overlay */}
            {backgroundImage && (
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${backgroundImage})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-mu-darker/80 via-mu-dark/70 to-mu-darker/90" />
                </div>
            )}

            {/* Gradient vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-mu-darker/60 pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="font-display text-4xl sm:text-5xl md:text-7xl font-black text-mu-amber tracking-tight leading-tight animate-glow"
                >
                    {headline}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                    className="mt-6 text-lg sm:text-xl md:text-2xl text-mu-cyan/90 max-w-2xl mx-auto leading-relaxed"
                >
                    {subheadline}
                </motion.p>

                {children && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                        className="mt-10 flex flex-wrap items-center justify-center gap-4"
                    >
                        {children}
                    </motion.div>
                )}
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 text-2xl"
            >
                ↓
            </motion.div>
        </section>
    );
}
